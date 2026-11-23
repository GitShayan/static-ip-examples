# Python

```sh
python -m venv .venv && . .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
export PROXY_URL='https://USER:PASS@203.0.113.42:443'
python requests_example.py
python httpx_example.py
```

- `requests_example.py`: a `requests.Session` that always uses the proxy. Use it only for the allowlisted API.
- `httpx_example.py`: an `httpx.Client(proxy=...)`, same idea.

Both set `trust_env=False` so the session ignores `HTTPS_PROXY` / `NO_PROXY` from the environment and only uses
the proxy you pass. If you would rather configure the whole process with environment variables, drop that line
and set `HTTPS_PROXY="$PROXY_URL"`.

HTTPS proxy URLs (`https://...`) work with requests 2.32 (urllib3 2) and httpx 0.28. Python's built-in `urllib`
does not encrypt the connection to the proxy, so prefer requests or httpx.
