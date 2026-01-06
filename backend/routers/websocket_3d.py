from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio
import random
import json
import time

router = APIRouter()

# Simulate a few objects
OBJECT_IDS = ["drone-01", "drone-02", "robot-arm-A", "agv-transport-05"]

@router.websocket("/ws/live-feed")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Generate dummy position updates for all objects
            updates = []
            timestamp = time.time()
            
            for obj_id in OBJECT_IDS:
                # Simulate movement in a 3D space (approx -50 to 50 range)
                update = {
                    "object_id": obj_id,
                    "x": random.uniform(-50, 50),
                    "y": random.uniform(0, 30), # Height usually positive
                    "z": random.uniform(-50, 50),
                    "status": random.choice(["active", "idle", "moving"]),
                    "timestamp": timestamp
                }
                updates.append(update)
            
            # Send the batch of updates
            await websocket.send_json(updates)
            
            # Broadcast every 1 second (15ms for smooth 60fps ideally, but 1s requested for test)
            # note: user asked for 1 second updates.
            await asyncio.sleep(1) 
            
    except WebSocketDisconnect:
        print("Client disconnected")
    except Exception as e:
        print(f"Error: {e}")
        await websocket.close()
