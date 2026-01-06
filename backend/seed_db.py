from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import Base, Alert, ObjectMetadata
import os
from dotenv import load_dotenv
from datetime import datetime
import random

# Load environment variables
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    print("Error: DATABASE_URL not set in .env")
    exit(1)

# Fix connection string for SQLAlchemy
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

print(f"Connecting to: {DATABASE_URL}")

try:
    engine = create_engine(DATABASE_URL)
    SessionLocal = sessionmaker(bind=engine)
    session = SessionLocal()

    # Ensure tables exist
    Base.metadata.create_all(bind=engine)

    # ALWAYS insert a test verification alert to prove write access
    print("Inserting connectivity verification alert...")
    test_alert = Alert(
        type="system_test",
        severity="info",
        message=f"Manual Test Run at {datetime.utcnow()}",
        object_id="sys-admin",
        timestamp=datetime.utcnow()
    )
    session.add(test_alert)
    session.commit()
    print("✅ Test Alert Inserted Successfully.")

    # Check if data exists
    existing_objects = session.query(ObjectMetadata).count()
    if existing_objects > 0:
        print(f"Database already has {existing_objects} objects. Skipping seed.")
    else:
        print("Seeding database with dummy data...")
        
        # Create dummy objects
        objects = []
        for i in range(1, 6):
            obj = ObjectMetadata(
                object_id=f"drone-{i:02d}",
                name=f"Survey Drone {i}",
                status=random.choice(["active", "maintenance", "charging"]),
                owner=f"Operator-{random.randint(1,3)}",
                last_maintenance=datetime.utcnow()
            )
            objects.append(obj)
        session.add_all(objects)
        
        # Create dummy alerts
        alerts = []
        for i in range(3):
            alert = Alert(
                type="battery_low" if i % 2 == 0 else "proximity",
                severity="medium",
                message="Simulated alert for testing DB integration",
                object_id=f"drone-0{i+1}",
                timestamp=datetime.utcnow()
            )
            alerts.append(alert)
        session.add_all(alerts)
        
        session.commit()
        print("Successfully inserted 5 objects and 3 alerts!")

    session.close()

except Exception as e:
    print(f"Database Error: {e}")
