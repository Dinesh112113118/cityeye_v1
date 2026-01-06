import os
import psycopg2
from dotenv import load_dotenv
import sys
import datetime

# Load Environment
env_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path=env_path)
DATABASE_URL = os.getenv("DATABASE_URL")

print("--- Antigravity Supabase Verifier ---")
print(f"Timestamp: {datetime.datetime.now()}")

def log(step, status, message):
    print(f"[{step}] {status}: {message}")

if not DATABASE_URL:
    log("Init", "FAILED", "DATABASE_URL missing in .env")
    sys.exit(1)

conn = None
try:
    # Phase 1: Connection & Ping
    log("Phase 1", "ATTEMPT", "Connecting to Database...")
    conn = psycopg2.connect(DATABASE_URL, connect_timeout=10)
    cursor = conn.cursor()
    
    log("Phase 1", "ATTEMPT", "Pinging Database (SELECT 1)...")
    cursor.execute("SELECT 1;")
    ping_result = cursor.fetchone()
    log("Phase 1", "SUCCESS", f"Ping returned: {ping_result[0]}")
    
    # Phase 2: Send Test Data
    log("Phase 2", "ATTEMPT", "Checking/Creating table 'connection_test'...")
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS connection_test (
            id SERIAL PRIMARY KEY,
            status TEXT,
            source TEXT,
            timestamp TIMESTAMP DEFAULT NOW()
        );
    """)
    conn.commit()
    log("Phase 2", "SUCCESS", "Table verified.")
    
    log("Phase 2", "ATTEMPT", "Inserting Test Data...")
    test_data = ("test_success", "antigravity")
    cursor.execute("""
        INSERT INTO connection_test (status, source) 
        VALUES (%s, %s) 
        RETURNING id, status, source, timestamp;
    """, test_data)
    inserted_row = cursor.fetchone()
    conn.commit()
    log("Phase 2", "SUCCESS", f"Inserted Row: ID={inserted_row[0]}")
    
    log("Phase 2", "ATTEMPT", "Reading back data...")
    cursor.execute("SELECT * FROM connection_test WHERE id = %s", (inserted_row[0],))
    read_back = cursor.fetchone()
    
    if read_back:
        log("Phase 2", "SUCCESS", f"Retrieved Row: {read_back}")
        print("\n--- FINAL SUMMARY ---")
        print("✅ Successful Supabase ping")
        print("✅ Successful test data insertion")
        print("✅ Successful retrieval of the test data")
        print("Configuration: Valid & Operational")
    else:
        log("Phase 2", "FAIL", "Could not read back the inserted row.")

    cursor.close()
    conn.close()

except psycopg2.Error as e:
    log("Error", "FAILED", f"PostgreSQL Error: {e.pgcode} - {e.pgerror}")
    print("\n--- DIAGNOSIS REQUIRED ---")
    if "password authentication failed" in str(e):
        print("Cause: Invalid Password")
        print("Fix: Check credentials in .env")
    elif "timeout" in str(e):
        print("Cause: Network Timeout / Clogged Port")
        print("Fix: Try switching ports (5432 <-> 6543) or checking Firewall.")
    else:
        print(f"Cause: {e}")
except Exception as e:
    log("Error", "FAILED", f"Unexpected: {e}")
