from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    type = Column(String, index=True)  # e.g., "collision", "temperature"
    severity = Column(String)  # "low", "medium", "high", "critical"
    message = Column(String)
    timestamp = Column(DateTime, default=datetime.utcnow)
    object_id = Column(String, index=True) # Linked to the 3D object ID

class ObjectMetadata(Base):
    __tablename__ = "object_metadata"

    id = Column(Integer, primary_key=True, index=True)
    object_id = Column(String, unique=True, index=True)
    name = Column(String)
    status = Column(String) # "active", "maintenance", "offline"
    last_maintenance = Column(DateTime, nullable=True)
    owner = Column(String, nullable=True)
    
class SystemStats(Base):
    __tablename__ = "system_stats"
    
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    active_objects_count = Column(Integer)
    system_load = Column(Float)

class CrowdAnalysisLog(Base):
    __tablename__ = "crowd_analysis_logs"

    id = Column(Integer, primary_key=True, index=True)
    video_filename = Column(String, index=True)
    frame_number = Column(Integer)
    timestamp = Column(DateTime, default=datetime.utcnow)
    processing_mode = Column(String)  # "Detection" | "Density"
    estimated_count = Column(Integer)
    density = Column(Float)
    average_movement_speed = Column(Float)
    risk_level = Column(String)
