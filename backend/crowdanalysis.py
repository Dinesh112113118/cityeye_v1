import os
import cv2
import numpy as np
import argparse
import glob
from pathlib import Path
from ultralytics import YOLO
from collections import OrderedDict, deque
import torch
import torch.nn as nn
import torchvision.transforms as transforms
import requests
from datetime import datetime
import time

# ---------------- CONFIG ----------------
MODEL_PATH = "yolov8n.pt"
PROCESS_FPS = 8
CONF_THRES = 0.15       # lower for dense crowds
YOLO_COUNT_THRESHOLD = 20  # switch to density if detected people < threshold

# ---------------- API CONFIG ----------------
# USE YOUR LOCAL FASTAPI URL
API_URL = "http://localhost:8000/analytics"

# ---------------- API FUNCTIONS ----------------
def send_frame_to_api(
    video_name,
    frame_no,
    mode,
    count,
    density,
    speed,
    risk,
    api_url=API_URL
):
    """Send frame analysis data to FastAPI endpoint"""
    payload = {
        "video_filename": video_name,
        "frame_number": int(frame_no),
        "timestamp": datetime.utcnow().isoformat(),
        "processing_mode": mode,          # "Detection" | "Density"
        "estimated_count": int(count),
        "density": float(density),
        "average_movement_speed": float(speed),
        "risk_level": risk                # "LOW" | "MEDIUM" | "HIGH"
    }

    try:
        r = requests.post(
            f"{api_url}/frame-analysis",
            json=payload,
            timeout=5
        )
        r.raise_for_status()
        return True
    except Exception as e:
        print(f"[WARN] Frame send failed: {e}")
        return False

# ---------------- TRACKER ----------------
class CentroidTracker:
    def __init__(self, max_disappeared=40, max_distance=80):
        self.next_id = 0
        self.objects = OrderedDict()
        self.boxes = OrderedDict()
        self.tracks = OrderedDict()
        self.disappeared = OrderedDict()
        self.max_disappeared = max_disappeared
        self.max_distance = max_distance

    def register(self, centroid, bbox):
        self.objects[self.next_id] = centroid
        self.boxes[self.next_id] = bbox
        self.tracks[self.next_id] = deque(maxlen=10)
        self.tracks[self.next_id].append(centroid)
        self.disappeared[self.next_id] = 0
        self.next_id += 1

    def deregister(self, oid):
        del self.objects[oid]
        del self.boxes[oid]
        del self.tracks[oid]
        del self.disappeared[oid]

    def update(self, rects):
        if len(rects) == 0:
            for oid in list(self.disappeared.keys()):
                self.disappeared[oid] += 1
                if self.disappeared[oid] > self.max_disappeared:
                    self.deregister(oid)
            return self.boxes.copy(), self.tracks

        centroids = [(int((x1+x2)/2), int((y1+y2)/2)) for x1,y1,x2,y2 in rects]

        if len(self.objects) == 0:
            for i in range(len(rects)):
                self.register(centroids[i], rects[i])
            return self.boxes.copy(), self.tracks

        obj_ids = list(self.objects.keys())
        obj_centroids = list(self.objects.values())

        D = np.linalg.norm(np.array(obj_centroids)[:,None] - np.array(centroids), axis=2)
        rows = D.min(axis=1).argsort()
        cols = D.argmin(axis=1)[rows]

        used_r, used_c = set(), set()

        for r,c in zip(rows,cols):
            if r in used_r or c in used_c:
                continue
            if D[r,c] > self.max_distance:
                continue
            oid = obj_ids[r]
            self.objects[oid] = centroids[c]
            self.boxes[oid] = rects[c]
            self.tracks[oid].append(centroids[c])
            self.disappeared[oid] = 0
            used_r.add(r)
            used_c.add(c)

        for c in range(len(rects)):
            if c not in used_c:
                self.register(centroids[c], rects[c])

        for r in range(len(obj_centroids)):
            if r not in used_r:
                oid = obj_ids[r]
                self.disappeared[oid] += 1
                if self.disappeared[oid] > self.max_disappeared:
                    self.deregister(oid)

        return self.boxes.copy(), self.tracks

# ---------------- DENSITY ESTIMATION MODEL (CSRNet) ----------------
class CSRNet(nn.Module):
    def __init__(self, load_weights=True):
        super(CSRNet, self).__init__()
        from torchvision.models import vgg16
        self.seen = 0
        self.frontend_feat = [64, 64, 'M', 128, 128, 'M', 256, 256, 256, 'M', 512, 512, 512]
        self.backend_feat  = [512,512,512,256,128,64]
        self.frontend = self._make_layers(self.frontend_feat)
        self.backend = self._make_layers(self.backend_feat, in_channels=512, dilation=True)
        self.output_layer = nn.Conv2d(64,1,1)
        if load_weights:
            mod = vgg16(pretrained=True)
            self._initialize_weights(mod)

    def forward(self,x):
        x = self.frontend(x)
        x = self.backend(x)
        x = self.output_layer(x)
        return x

    def _make_layers(self, cfg, in_channels=3, batch_norm=False, dilation=False):
        layers = []
        d_rate = 2 if dilation else 1
        for v in cfg:
            if v=='M':
                layers += [nn.MaxPool2d(kernel_size=2,stride=2)]
            else:
                conv2d = nn.Conv2d(in_channels,v,kernel_size=3,padding=d_rate,dilation=d_rate)
                if batch_norm:
                    layers += [conv2d, nn.BatchNorm2d(v), nn.ReLU(inplace=True)]
                else:
                    layers += [conv2d, nn.ReLU(inplace=True)]
                in_channels = v
        return nn.Sequential(*layers)

    def _initialize_weights(self, mod):
        for i in range(len(self.frontend.state_dict().items())):
            self.frontend.state_dict()[list(self.frontend.state_dict().keys())[i]] = \
                list(mod.state_dict().values())[i]

# ---------------- INPUT SOURCE DETECTION ----------------
def detect_source_type(source):
    """Detect the type of input source"""
    # Check if it's a webcam (integer or string digit)
    try:
        int(source)
        return "webcam"
    except ValueError:
        pass
    
    # Check if it's an RTSP stream
    if source.lower().startswith(('rtsp://', 'http://', 'https://')):
        return "stream"
    
    # Check if it's a file or directory
    path = Path(source)
    if path.is_file():
        # Check if it's a video file
        video_extensions = {'.mp4', '.avi', '.mov', '.mkv', '.flv', '.wmv', '.m4v', '.webm'}
        if path.suffix.lower() in video_extensions:
            return "video_file"
        else:
            raise ValueError(f"Unsupported file format: {path.suffix}")
    elif path.is_dir():
        return "directory"
    else:
        raise ValueError(f"Invalid source path: {source}")

def get_video_sources(source):
    """Get list of video sources based on input type"""
    source_type = detect_source_type(source)
    
    if source_type == "webcam":
        return [int(source)], source_type
    elif source_type == "stream":
        return [source], source_type
    elif source_type == "video_file":
        return [source], source_type
    elif source_type == "directory":
        # Find all video files in directory
        video_extensions = ['*.mp4', '*.avi', '*.mov', '*.mkv', '*.flv', '*.wmv', '*.m4v', '*.webm']
        video_files = []
        for ext in video_extensions:
            video_files.extend(glob.glob(os.path.join(source, ext)))
            video_files.extend(glob.glob(os.path.join(source, ext.upper())))
        
        if not video_files:
            raise ValueError(f"No video files found in directory: {source}")
        
        return sorted(video_files), source_type
    
    return [], source_type

def setup_video_capture(source, source_type):
    """Setup video capture based on source type"""
    if source_type == "webcam":
        cap = cv2.VideoCapture(source)
        cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
        cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
        cap.set(cv2.CAP_PROP_FPS, 30)
    else:
        cap = cv2.VideoCapture(source)
    
    if not cap.isOpened():
        raise ValueError(f"Failed to open source: {source}")
    
    return cap

def process_single_source(source, source_type, yolo_model, density_model, transform, device, args):
    """Process a single video source (file, webcam, or stream)"""
    print(f"\n▶ Processing: {source} (Type: {source_type})")
    
    cap = setup_video_capture(source, source_type)
    
    W = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    H = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    area = W * H
    
    tracker = CentroidTracker()
    ema_count = 0.0
    ema_alpha = 0.4
    frame_count = 0
    peak_count = 0
    
    # For live streams, we don't know the total frames
    is_live = source_type in ["webcam", "stream"]
    
    # API configuration
    api_enabled = args.api_url is not None
    api_send_interval = args.api_interval  # Send every N frames
    last_api_send_time = time.time()
    api_success_count = 0
    api_fail_count = 0
    
    # Extract video name for API
    if source_type == "webcam":
        video_name = f"webcam_{source}"
    elif source_type == "stream":
        video_name = f"stream_{source.split('/')[-1]}"
    else:
        video_name = Path(source).name
    
    try:
        while True:
            ret, frame = cap.read()
            if not ret:
                if is_live:
                    print("Lost connection to live source, attempting to reconnect...")
                    cap.release()
                    cap = setup_video_capture(source, source_type)
                    continue
                else:
                    break
            
            # --------- YOLO DETECTION ---------
            results = yolo_model(frame, imgsz=1280, conf=CONF_THRES, verbose=False)[0]
            boxes = []
            for b in results.boxes:
                if int(b.cls[0]) == 0 and float(b.conf[0]) > CONF_THRES:
                    boxes.append(tuple(map(int, b.xyxy[0])))
            
            # --------- DECIDE MODE ---------
            if len(boxes) < YOLO_COUNT_THRESHOLD:
                # DENSITY ESTIMATION
                img_input = cv2.resize(frame, (640, 480))
                img_input = transform(img_input).unsqueeze(0).to(device)
                with torch.no_grad():
                    density_map = density_model(img_input)
                count = density_map.sum().item()
                mode = "Density"
            else:
                # YOLO + TRACKING
                tracked, tracks = tracker.update(boxes)
                count = len(tracked)
                mode = "Detection"
            
            # EMA smoothing
            ema_count = ema_alpha * count + (1 - ema_alpha) * ema_count
            peak_count = max(peak_count, count)
            
            # DENSITY & RISK
            density = ema_count / area
            if density < 0.00001:
                risk = "LOW"
                color = (0, 255, 0)
            elif density < 0.00003:
                risk = "MEDIUM"
                color = (0, 255, 255)
            else:
                risk = "HIGH"
                color = (0, 0, 255)
            
            # MOVEMENT SPEED
            speeds = []
            if mode == "Detection":
                for oid, pts in tracks.items():
                    if len(pts) > 1:
                        p1 = np.array(pts[-2])
                        p2 = np.array(pts[-1])
                        speeds.append(np.linalg.norm(p2 - p1))
                avg_speed = np.mean(speeds) if speeds else 0
            else:
                avg_speed = 0
            
            # DRAW BOXES
            if mode == "Detection":
                for x1, y1, x2, y2 in tracked.values():
                    cv2.rectangle(frame, (x1, y1), (x2, y2), (255, 150, 0), 2)
            
            # TEXT OVERLAY
            api_status = ""
            if api_enabled:
                api_status = f" | API: {api_success_count}✓/{api_fail_count}✗"
            txt = f"Mode:{mode} | Count:{int(ema_count)} | Density:{density:.5f} | Speed:{avg_speed:.1f} | Risk:{risk}{api_status}"
            cv2.putText(frame, txt, (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2)
            
            # Send data to API (if enabled and interval met)
            current_time = time.time()
            if api_enabled and (frame_count % api_send_interval == 0 or 
                              current_time - last_api_send_time >= 1.0):  # At least every second
                success = send_frame_to_api(
                    video_name=video_name,
                    frame_no=frame_count,
                    mode=mode,
                    count=ema_count,
                    density=density,
                    speed=avg_speed,
                    risk=risk,
                    api_url=args.api_url
                )
                
                if success:
                    api_success_count += 1
                else:
                    api_fail_count += 1
                
                last_api_send_time = current_time
            
            # Display frame
            if not args.no_display:
                cv2.imshow(f'Crowd Analysis - {source}', frame)
                
                # Handle keyboard input
                key = cv2.waitKey(1) & 0xFF
                if key == ord('q'):
                    break
                elif key == ord('s') and not is_live:
                    # Save current frame for non-live sources
                    cv2.imwrite(f'frame_{frame_count}.jpg', frame)
                    print(f"Frame {frame_count} saved")
            
            frame_count += 1
            
            # For live streams, add a small delay to control processing rate
            if is_live:
                cv2.waitKey(int(1000 / PROCESS_FPS))
    
    except KeyboardInterrupt:
        print("\nStopping processing...")
    except Exception as e:
        print(f"Error processing source {source}: {e}")
    finally:
        cap.release()
        if not args.no_display:
            cv2.destroyAllWindows()
    
    # Print summary with API stats
    summary = f"✔ Summary for {source}: Avg Count:{int(ema_count)}, Peak:{peak_count}, Frames:{frame_count}"
    if api_enabled:
        summary += f", API Success:{api_success_count}, API Fails:{api_fail_count}"
    print(summary)

def parse_arguments():
    """Parse command line arguments"""
    parser = argparse.ArgumentParser(
        description="Real-time Crowd Detection and Analysis System",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  %(prog)s --source 0                                    # Webcam
  %(prog)s --source /path/to/video.mp4                   # Single video
  %(prog)s --source /path/to/videos/                     # Directory of videos
  %(prog)s --source rtsp://user:pass@192.168.1.100/stream1  # RTSP stream
        """
    )
    
    parser.add_argument(
        '--source', '-s',
        type=str,
        default='0',
        help='Input source: webcam (0), video file, directory, or RTSP/HTTP stream'
    )
    
    parser.add_argument(
        '--model', '-m',
        type=str,
        default=MODEL_PATH,
        help='Path to YOLO model file (default: %(default)s)'
    )
    
    parser.add_argument(
        '--conf-threshold',
        type=float,
        default=CONF_THRES,
        help='YOLO confidence threshold (default: %(default)s)'
    )
    
    parser.add_argument(
        '--fps',
        type=int,
        default=PROCESS_FPS,
        help='Processing FPS for live streams (default: %(default)s)'
    )
    
    parser.add_argument(
        '--no-display',
        action='store_true',
        help='Run without displaying video output (useful for headless systems)'
    )
    
    parser.add_argument(
        '--yolo-threshold',
        type=int,
        default=YOLO_COUNT_THRESHOLD,
        help='Switch to density estimation if detected people < threshold (default: %(default)s)'
    )
    
    parser.add_argument(
        '--api-url',
        type=str,
        default=None,
        help='FastAPI endpoint URL for sending frame analysis data (e.g., https://your-ngrok-url.ngrok-free.dev)'
    )
    
    parser.add_argument(
        '--api-interval',
        type=int,
        default=10,
        help='Send data to API every N frames (default: %(default)s)'
    )
    
    return parser.parse_args()

# ---------------- MAIN EXECUTION ----------------
def main():
    """Main execution function"""
    args = parse_arguments()
    
    # Update global config with command line arguments
    global CONF_THRES, PROCESS_FPS, YOLO_COUNT_THRESHOLD, MODEL_PATH
    CONF_THRES = args.conf_threshold
    PROCESS_FPS = args.fps
    YOLO_COUNT_THRESHOLD = args.yolo_threshold
    MODEL_PATH = args.model
    
    print("🚀 Starting Crowd Detection System...")
    print(f"Source: {args.source}")
    print(f"Model: {MODEL_PATH}")
    print(f"Confidence Threshold: {CONF_THRES}")
    
    if args.api_url:
        print(f"API Endpoint: {args.api_url}")
        print(f"API Send Interval: Every {args.api_interval} frames")
    else:
        print("API Integration: Disabled")
    
    try:
        # Get video sources based on input
        sources, source_type = get_video_sources(args.source)
        print(f"Detected source type: {source_type}")
        print(f"Found {len(sources)} source(s) to process")
        
        # Load models
        print("Loading YOLO model...")
        yolo_model = YOLO(MODEL_PATH)
        
        print("Loading density estimation model...")
        device = "cuda" if torch.cuda.is_available() else "cpu"
        print(f"Using device: {device}")
        
        density_model = CSRNet().to(device)
        density_model.eval()
        
        transform = transforms.Compose([
            transforms.ToTensor(),
            transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
        ])
        
        # Process each source
        for source in sources:
            process_single_source(source, source_type, yolo_model, density_model, transform, device, args)
            
            # For multiple files, ask if user wants to continue
            if len(sources) > 1 and source != sources[-1]:
                if not args.no_display:
                    response = input("\nContinue to next video? (y/n): ")
                    if response.lower() != 'y':
                        break
        
        print("\n✅ All sources processed successfully!")
        
    except KeyboardInterrupt:
        print("\n⚠️ Processing interrupted by user")
    except Exception as e:
        print(f"❌ Error: {e}")
        return 1
    
    return 0

if __name__ == "__main__":
    exit(main())