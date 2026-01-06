import asyncio
import websockets
import json

async def test_websocket():
    uri = "ws://localhost:8000/ws/live-feed"
    print(f"Connecting to {uri}...")
    try:
        async with websockets.connect(uri) as websocket:
            print("Connected! Waiting for message...")
            message = await asyncio.wait_for(websocket.recv(), timeout=5.0)
            data = json.loads(message)
            print("Received data:")
            print(f"- Timestamp: {data.get('timestamp')}")
            print(f"- Objects Count: {data.get('scene', {}).get('object_count')}")
            print("WebSocket verification SUCCESS.")
    except Exception as e:
        print(f"WebSocket verification FAILED: {e}")
        exit(1)

if __name__ == "__main__":
    asyncio.run(test_websocket())
