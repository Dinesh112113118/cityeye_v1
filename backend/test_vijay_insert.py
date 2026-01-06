import os
import psycopg2
from dotenv import load_dotenv
from datetime import datetime

# Load Environment
env_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path=env_path)
DATABASE_URL = os.getenv("DATABASE_URL")

print("--- Supabase Test: Insert with Source='Vijay thopu' ---\n")

try:
    # Connect to Supabase
    print("Connecting to Supabase...")
    conn = psycopg2.connect(DATABASE_URL, connect_timeout=10)
    cursor = conn.cursor()
    print("✅ Connected successfully!\n")
    
    # Ensure table exists
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS connection_test (
            id SERIAL PRIMARY KEY,
            status TEXT,
            source TEXT,
            timestamp TIMESTAMP DEFAULT NOW()
        );
    """)
    conn.commit()
    print("✅ Table 'connection_test' ready\n")
    
    # Insert test data with source='Vijay thopu'
    print("Inserting test data with source='Vijay thopu'...")
    cursor.execute("""
        INSERT INTO connection_test (status, source) 
        VALUES (%s, %s) 
        RETURNING id, status, source, timestamp;
    """, ("test_success", "Vijay thopu"))
    
    inserted_row = cursor.fetchone()
    conn.commit()
    
    print(f"✅ Data inserted successfully!")
    print(f"\n📊 Inserted Record:")
    print(f"   ID: {inserted_row[0]}")
    print(f"   Status: {inserted_row[1]}")
    print(f"   Source: {inserted_row[2]}")
    print(f"   Timestamp: {inserted_row[3]}")
    
    # Verify by reading back
    print("\n🔍 Verifying insertion...")
    cursor.execute("SELECT * FROM connection_test WHERE source = 'Vijay thopu' ORDER BY id DESC LIMIT 1;")
    verified_row = cursor.fetchone()
    
    if verified_row:
        print(f"✅ Verification successful!")
        print(f"   Retrieved: {verified_row}")
    else:
        print("❌ Verification failed - data not found")
    
    # Show all records from Vijay thopu
    cursor.execute("SELECT COUNT(*) FROM connection_test WHERE source = 'Vijay thopu';")
    count = cursor.fetchone()[0]
    print(f"\n📈 Total records with source='Vijay thopu': {count}")
    
    cursor.close()
    conn.close()
    print("\n✅ Test completed successfully!")
    
except Exception as e:
    print(f"❌ Error: {e}")
