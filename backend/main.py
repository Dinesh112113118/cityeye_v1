import asyncio
import json
import random
import time
import numpy as np
from collections import deque
from datetime import datetime, timedelta
from typing import List

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# ==========================================
# PART 1: ANALYTICS ENGINES (The "Brains")
# ==========================================

from .routers import analytics, websocket_3d, heatmap # heatmap router was not mentioned but adding placeholder just in case or keep existing imports if any
# Actually, the user's `main.py` didn't use separate router files for websocket_3d yet, it defined it inline. 
# But I am importing `routers.analytics`.

from .database import engine, Base
# Ensure tables are created
if engine:
    Base.metadata.create_all(bind=engine)



from .analytics_engine import PredictiveRiskEngine
from .heatmap_engine import HeatmapEngine

# ==========================================
# PART 2: SERVER SETUP & WEBSOCKETS
# ==========================================

app = FastAPI()
app.include_router(analytics.router)

# Enable CORS for your Vue Frontend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, # Your Vite Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        json_msg = json.dumps(message)
        for connection in self.active_connections:
            await connection.send_text(json_msg)

manager = ConnectionManager()

# Initialize Global Engines
heatmap_gen = HeatmapEngine(map_width=100, map_depth=100, grid_resolution=20)
risk_gen = PredictiveRiskEngine(window_size=30, prediction_horizon=10)

def generate_dummy_yolo_data(num_people=50):
    """Simulates YOLOv8 output for testing"""
    objects = []
    current_time = time.time()
    
    for i in range(num_people):
        # Create sine wave movement
        x = (i * 2 + (current_time * 5)) % 100
        z = 50 + 30 * random.sin(current_time + (i * 0.2))
        
        objects.append({
            "id": i,
            "class": "person",
            "x": round(x, 2),
            "y": 0,
            "z": round(z, 2),
            "confidence": 0.95
        })
    return objects

@app.websocket("/ws/live-feed")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    print(f"Client connected. Active connections: {len(manager.active_connections)}")
    try:
        while True:
            # 1. Get Data (Simulated)
            live_objects = generate_dummy_yolo_data(num_people=random.randint(40, 60))
            
            # 2. Process Heatmap
            grid_data = heatmap_gen.generate_heatmap(live_objects)
            
            # 3. Process Risk Prediction
            crowd_count = len(live_objects)
            risk_gen.add_data_point(crowd_count)
            risk_analysis = risk_gen.predict()

            # 4. Create Payload
            payload = {
                "timestamp": time.time(),
                "scene": {
                    "object_count": crowd_count,
                    "objects": live_objects
                },
                "analytics": {
                    "prediction": risk_analysis,
                    "heatmap": grid_data
                }
            }

            # 5. Send Data
            await manager.broadcast(payload)
            
            # Control Frame Rate (0.1s = 10 FPS)
            await asyncio.sleep(0.1) 
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        print("Client disconnected")
    except Exception as e:
        print(f"Error: {e}")
        manager.disconnect(websocket)

@app.get("/")
def read_root():
    return {"status": "System Operational", "service": "3D-Dashboard-Backend"}

if __name__ == "__main__":
    # Run the server
    uvicorn.run(app, host="0.0.0.0", port=8000)