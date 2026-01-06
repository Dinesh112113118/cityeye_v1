import os
import socket
import psycopg2
from dotenv import load_dotenv
from urllib.parse import urlparse
import sys

# Load .env explicitly
env_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path=env_path)

DATABASE_URL = os.getenv("DATABASE_URL")

print("--- Supabase Diagnostic Tool ---")

if not DATABASE_URL:
    print("❌ ERROR: DATABASE_URL not found in .env")
    sys.exit(1)

# Mask password for logging
safe_url = DATABASE_URL
if ":" in safe_url and "@" in safe_url:
    part1, part2 = safe_url.split("@", 1)
    prefix, password = part1.split(":", 2)[0:2] # URI scheme
    # Simplistic masking
    safe_url = f"{prefix}:****@{part2}"

print(f"Target URL: {safe_url}")

# Parse URL
try:
    result = urlparse(DATABASE_URL)
    hostname = result.hostname
    port = result.port or 5432
    username = result.username
    database = result.path.lstrip("/")
except Exception as e:
    print(f"❌ ERROR: Could not parse DATABASE_URL: {e}")
    sys.exit(1)

# 1. DNS Resolution (Dual Stack)
print(f"\n[1] Testing DNS Resolution for {hostname}...")
ips = []
try:
    # getaddrinfo returns list of (family, type, proto, canonname, sockaddr)
    responses = socket.getaddrinfo(hostname, None)
    for res in responses:
        ip = res[4][0]
        if ip not in ips:
            ips.append(ip)
    print(f"✅ DNS Success. Resolved to: {ips}")
except Exception as e:
    print(f"❌ DNS Failed: {e}")
    # Fallback/Check
    if not ips:
        print("   -> No IP addresses found. Check Hostname.")
        sys.exit(1)

# 2. TCP Connectivity
ports_to_check = [port, 6543, 80, 443]
print(f"\n[2] Testing TCP Connectivity...")

for p in ports_to_check:
    print(f"   Probing port {p}...", end=" ")
    connected = False
    for ip in ips:
        try:
            # Determine address family
            af = socket.AF_INET6 if ":" in ip else socket.AF_INET
            sock = socket.socket(af, socket.SOCK_STREAM)
            sock.settimeout(3) # 3 second timeout
            result = sock.connect_ex((ip, p))
            sock.close()
            if result == 0:
                print(f"✅ Open (via {ip})")
                connected = True
                break
        except Exception:
            continue
    
    if not connected:
        print(f"❌ Closed/Blocked")

# Suggest fix if 5432 closed but 6543 open
print("\n[3] Testing Database Authentication (on configured port)...")
try:
    conn = psycopg2.connect(DATABASE_URL, connect_timeout=10)
    print("✅ Auth Success. Connected to PostgreSQL.")
    
    # 4. Ping Test
    cursor = conn.cursor()
    cursor.execute("SELECT 1;")
    res = cursor.fetchone()
    print(f"✅ Ping Result: {res[0]}")
    
    # 5. Insert Test Data
    print("\n[5] Attempting Test Data Insertion...")
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS connection_test (
            id SERIAL PRIMARY KEY,
            status TEXT,
            source TEXT,
            timestamp TIMESTAMP DEFAULT NOW()
        );
    """)
    conn.commit()
    
    cursor.execute("""
        INSERT INTO connection_test (status, source) 
        VALUES ('test_success', 'antigravity') 
        RETURNING id, timestamp;
    """)
    inserted_row = cursor.fetchone()
    conn.commit()
    print(f"✅ Insert Success. ID: {inserted_row[0]}, Time: {inserted_row[1]}")
    
    cursor.close()
    conn.close()
    
except psycopg2.OperationalError as e:
    print(f"❌ Database Connection Failed: {e}")
    print("   -> If TCP succeeded but this failed, check your PASSWORD or SSL settings.")
    print("   -> Supabase requires SSL mode 'require'.")
except Exception as e:
    print(f"❌ Unexpected Error: {e}")
