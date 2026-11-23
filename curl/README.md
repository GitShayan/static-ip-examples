# curl

```sh
export PROXY_URL='https://USER:PASS@203.0.113.42:443'
sh check-ip.sh
```

One-off request through the proxy:

```sh
curl --proxy "$PROXY_URL" https://api.example.com/v1/health
```

Or let curl pick the proxy up from the environment (curl reads `https_proxy` / `HTTPS_PROXY` for https URLs):

```sh
HTTPS_PROXY="$PROXY_URL" curl https://api.example.com/v1/health
```

HTTPS proxy URLs need curl 7.52 or later. If your password contains special characters, URL-encode them in
`PROXY_URL` (for example `@` becomes `%40`).
