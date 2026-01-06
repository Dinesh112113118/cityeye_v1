import asyncio
import json
import random
import time
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List

# Import our custom efficient engines
# (Assumes you saved the previous codes as analytics_engine.py and heatmap_engine.py)
from analytics_engine import PredictiveRiskEngine
from heatmap_engine import HeatmapEngine

router = APIRouter()

# --- 1. Connection Manager ---
# Keeps track of who is listening (e.g., your Admin Dashboard)
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        # Convert dict to JSON string once for efficiency
        json_msg = json.dumps(message)
        for connection in self.active_connections:
            await connection.send_text(json_msg)

manager = ConnectionManager()

# --- 2. Initialize Engines ---
# Heatmap: 100x100m area, 20x20 grid resolution
heatmap_gen = HeatmapEngine(map_width=100, map_depth=100, grid_resolution=20)
# Risk: Look at last 30 frames, predict 10 frames ahead
risk_gen = PredictiveRiskEngine(window_size=30, prediction_horizon=10)

# --- 3. Simulation Helper (Replace this with Real YOLO later) ---
def generate_dummy_yolo_data(num_people=50):
    """
    Simulates a YOLOv8 JSON output.
    Returns list of dicts: [{'id': 1, 'x': 10.5, 'z': 30.2, 'class': 'person'}, ...]
    """
    objects = []
    current_time = time.time()
    
    # Simulate people moving in a sine wave pattern for visual effect
    for i in range(num_people):
        # Movement logic: x moves constantly, z oscillates
        x = (i * 2 + (current_time * 5)) % 100
        z = 50 + 30 * random.sin(current_time + i)
        
        objects.append({
            "id": i,
            "class": "person",
            "x": round(x, 2),
            "y": 0, # Floor level
            "z": round(z, 2),
            "confidence": 0.95
        })
    return objects

# --- 4. The WebSocket Endpoint ---
@router.websocket("/ws/live-feed")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # A. Get Data (Simulation or Real DB Query)
            # In production, you would fetch the latest frame data from your YOLO processing pipeline here
            live_objects = generate_dummy_yolo_data(num_people=random.randint(40, 60))
            
            # B. Process Analytics
            # 1. Update Heatmap
            grid_data = heatmap_gen.generate_heatmap(live_objects)
            
            # 2. Update Predictive Model
            crowd_count = len(live_objects)
            risk_gen.add_data_point(crowd_count)
            risk_analysis = risk_gen.predict()

            # C. Construct the Mega-Payload
            # This is the single JSON packet the frontend receives
            payload = {
                "timestamp": time.time(),
                "scene": {
                    "object_count": crowd_count,
                    "objects": live_objects  # For 3D rendering
                },
                "analytics": {
                    "prediction": risk_analysis, # For Line Charts/Risk Meters
                    "heatmap": grid_data         # For Floor Overlay
                }
            }

            # D. Broadcast
            await manager.broadcast(payload)
            
            # Throttle to 10 FPS (0.1s) or 5 FPS (0.2s) to save bandwidth
            await asyncio.sleep(0.1) 
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        print("Client disconnected")