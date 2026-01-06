from fastapi import APIRouter, Depends
from typing import List
from .. import schemas
# In routers/analytics.py
from fastapi import APIRouter
from ..analytics_engine import PredictiveRiskEngine
import random # For simulation

router = APIRouter()

# Initialize engine globally
risk_engine = PredictiveRiskEngine(window_size=20, prediction_horizon=5)

@router.get("/predictive-risk")
async def get_risk_analysis():
    # 1. Simulate getting live data (Replace this with your real DB or YOLO output)
    current_crowd_count = random.randint(40, 60) 
    
    # 2. Feed the engine
    risk_engine.add_data_point(current_crowd_count)
    
    # 3. Get prediction
    analysis = risk_engine.predict()
    
    if not analysis:
        return {"status": "Gathering data..."}
        
    return {
        "current_metric": current_crowd_count,
        "prediction": analysis
    }
router = APIRouter(
    prefix="/analytics",
    tags=["analytics"]
)

@router.get("/summary", response_model=schemas.SystemSummary)
def get_system_summary():
    # In a real app, you would query the database here.
    # For now, return mock data.
    return {
        "total_objects": 15,
        "active_alerts": 3,
        "system_status": "operational"
    }

from datetime import datetime
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db

@router.post("/frame-analysis", response_model=schemas.CrowdAnalysisLog)
def log_crowd_analysis(data: schemas.CrowdAnalysisLogCreate, db: Session = Depends(get_db)):
    db_log = models.CrowdAnalysisLog(**data.dict())
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    
    # Also feed the real-time risk engine if applicable
    risk_engine.add_data_point(data.estimated_count)
    
    return db_log

@router.get("/events", response_model=List[schemas.Alert])
def get_recent_events():
    # Mock events
    from datetime import datetime
    return [
        {
            "id": 101,
            "type": "proximity",
            "severity": "medium",
            "message": "Object drone-01 near boundary",
            "object_id": "drone-01",
            "timestamp": datetime.utcnow()
        },
        {
            "id": 102,
            "type": "battery",
            "severity": "low",
            "message": "Battery low on agv-transport-05",
            "object_id": "agv-transport-05",
            "timestamp": datetime.utcnow()
        }
    ]
