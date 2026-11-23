# Docker and docker compose

```sh
export PROXY_URL='https://USER:PASS@203.0.113.42:443'
docker compose run --rm check-ip
```

The container gets `HTTPS_PROXY`, so curl and most HTTP libraries route through the static IP. Put service
names (`db`, `redis`) and `localhost` in `NO_PROXY` so internal traffic stays inside the compose network.

Two things this does **not** change:
- `docker pull` and `docker build` downloads go through the Docker daemon, which has its own proxy settings.
- Native database drivers (Postgres, MySQL, MongoDB) ignore `HTTPS_PROXY`. Use a driver that supports SOCKS5,
  or a VPN tunnel such as WireGuard, for those connections.
