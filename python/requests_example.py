"""Send selected requests through a static-IP proxy with requests.

    pip install -r requirements.txt
    PROXY_URL='https://USER:PASS@203.0.113.42:443' python requests_example.py
"""
import os

import requests

PROXY_URL = os.environ["PROXY_URL"]
PROXIES = {"http": PROXY_URL, "https": PROXY_URL}

# A session that always uses the proxy. Use it only for the allowlisted API.
allowlisted = requests.Session()
allowlisted.proxies.update(PROXIES)
allowlisted.trust_env = False  # ignore HTTPS_PROXY / NO_PROXY from the environment for this session


def exit_ip() -> str:
    return allowlisted.get("https://ifconfig.me/ip", timeout=15).text.strip()


def call_api() -> int:
    # Replace with the allowlisted API you are allowed to call.
    r = allowlisted.get("https://api.github.com/zen", timeout=15)
    r.raise_for_status()
    return r.status_code


if __name__ == "__main__":
    print("exit IP:", exit_ip())
    print("API status:", call_api())
