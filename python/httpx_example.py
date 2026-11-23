"""Send selected requests through a static-IP proxy with httpx.

    pip install -r requirements.txt
    PROXY_URL='https://USER:PASS@203.0.113.42:443' python httpx_example.py
"""
import os

import httpx

PROXY_URL = os.environ["PROXY_URL"]

# One client for the allowlisted API; other clients in your app keep their normal network path.
with httpx.Client(proxy=PROXY_URL, timeout=15, trust_env=False) as allowlisted:
    print("exit IP:", allowlisted.get("https://ifconfig.me/ip").text.strip())
    # Replace with the allowlisted API you are allowed to call.
    r = allowlisted.get("https://api.github.com/zen")
    r.raise_for_status()
    print("API status:", r.status_code)
