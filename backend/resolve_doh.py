import requests
import sys

def resolve_doh(hostname):
    print(f"Resolving {hostname} via Google DoH...")
    url = f"https://dns.google/resolve?name={hostname}"
    try:
        r = requests.get(url, timeout=5)
        data = r.json()
        found = False
        if 'Answer' in data:
            for answer in data['Answer']:
                print(f"Record: {answer}")
                if answer['type'] == 1:
                    print(f"Match (A): {answer['data']}")
                    found = True
        else:
             print(f"No Answer section. Data: {data}")
        return found
    except Exception as e:
        print(f"DoH Request Failed: {e}")
        return False

if __name__ == "__main__":
    # Target Host (Regional Pooler for AP-SOUTH-1 Mumbai)
    hostname = "aws-0-ap-south-1.pooler.supabase.com"
    print(f"--- RESOLVING {hostname} ---")
    resolve_doh(hostname)
