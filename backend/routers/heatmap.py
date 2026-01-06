from fastapi import APIRouter
from ..heatmap_engine import HeatmapEngine
import random

router = APIRouter()

# 100x100 area divided into a 20x20 grid
heatmap_engine = HeatmapEngine(map_width=100, map_depth=100, grid_resolution=20)

@router.get("/heatmap")
async def get_heatmap_data():
    # 1. Simulate YOLO detections (Replace with real data)
    # Generating 50 random people scattered in the area
    simulated_objects = [
        {'x': random.uniform(0, 100), 'z': random.uniform(0, 100)} 
        for _ in range(50)
    ]
    
    # 2. Create Grid
    density_grid = heatmap_engine.generate_heatmap(simulated_objects)
    
    return {
        "grid_resolution": 20,
        "max_density": 1.0, 
        "data": density_grid
    }