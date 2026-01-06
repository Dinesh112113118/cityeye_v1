from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# --- Object Models ---
class ObjectMetadataBase(BaseModel):
    object_id: str
    name: str
    status: str
    owner: Optional[str] = None

class ObjectMetadataCreate(ObjectMetadataBase):
    pass

class ObjectMetadata(ObjectMetadataBase):
    id: int
    last_maintenance: Optional[datetime] = None

    class Config:
        from_attributes = True

# --- Alert Models ---
class AlertBase(BaseModel):
    type: str
    severity: str
    message: str
    object_id: str

class AlertCreate(AlertBase):
    pass

class Alert(AlertBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True

# --- Analytics Models ---
class SystemSummary(BaseModel):
    total_objects: int
    active_alerts: int
    system_status: str

# --- WebSocket Models ---
class PositionUpdate(BaseModel):
    object_id: str
    x: float
    y: float
    z: float
    timestamp: float

# --- Crowd Analysis Models ---
class CrowdAnalysisLogBase(BaseModel):
    video_filename: str
    frame_number: int
    timestamp: datetime
    processing_mode: str
    estimated_count: int
    density: float
    average_movement_speed: float
    risk_level: str

class CrowdAnalysisLogCreate(CrowdAnalysisLogBase):
    pass

class CrowdAnalysisLog(CrowdAnalysisLogBase):
    id: int

    class Config:
        from_attributes = True
