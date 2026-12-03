# static-ip-examples

Small, copy-paste examples for sending requests from apps, CI jobs and containers through a **proxy with a
fixed IP address**, so you can put one IP on a database firewall, a cloud security group or a partner API's
allowlist.

They work with any authenticated forward proxy (HTTPS, HTTP or SOCKS5) that has a static IP: a VPS you run
yourself, a proxy add-on, or a dedicated static IP service. Maintained by [MazeVPN](https://mazevpn.com/), which
sells dedicated static IPs; nothing here requires it.

## The one variable everything uses

```sh
export PROXY_URL='https://USER:PASS@203.0.113.42:443'
```

- `https://` means the connection to the proxy itself is encrypted with TLS, password included. Prefer it.
  Use `http://` only if your tool cannot talk to an HTTPS proxy, and know that the proxy password then travels
  unencrypted to the proxy.
- Keep `PROXY_URL` in a secret store (CI secrets, a Kubernetes Secret, your platform's environment variables),
  never in code or in the frontend.
- `203.0.113.42` is a documentation address. Replace it, `USER` and `PASS` with your own values.

Check which IP the world sees:

```sh
curl --fail --silent --show-error --proxy "$PROXY_URL" https://ifconfig.me/ip
```

## Examples

| Folder | What it shows |
|---|---|
| [curl](curl/) | Check the exit IP, call an API through the proxy |
| [python](python/) | `requests` and `httpx` |
| [node](node/) | `fetch` with an undici `ProxyAgent`, only for chosen requests |
| [github-actions](github-actions/) | Use the proxy only in the steps that need the allowlisted IP, or use the ready-made action [GitShayan/static-ip-proxy-action](https://github.com/GitShayan/static-ip-proxy-action) |
| [gitlab-ci](gitlab-ci/) | Same for GitLab CI/CD |
| [docker](docker/) | Proxy environment variables in docker compose |
| [kubernetes](kubernetes/) | A Secret plus a Job that uses the proxy |
| [n8n](n8n/) | HTTP Request node proxy and self-hosted environment variables |
| [cli-tools](cli-tools/) | git and pip through the proxy |

## Good habits

- Route only the requests that need the allowlisted IP. Everything else can go direct.
- Give each app or pipeline its own proxy user, so you can rotate one password without touching the others.
- Allowlist the single IP (`/32`), not a range, and keep the destination's normal authentication on.
- Set `NO_PROXY` for internal hosts when you use environment variables.
- Only send traffic to services you are allowed to access.

Longer explanations for specific platforms (Vercel, Netlify, Render, Railway, Fly.io, Heroku, GitHub Actions,
MongoDB Atlas, AWS) are in the [guides on mazevpn.com](https://mazevpn.com/guides/).

## Tested

In November 2026 the curl, Python, Node.js, git and pip examples were run through a local HTTPS proxy addressed
by IP, with Basic authentication and CONNECT, the same setup as a typical static-IP HTTPS proxy: curl 8,
Python 3.14 (`requests` 2.32, `httpx` 0.28), Node.js 26 (undici 7.10, 7.30 and 8.13), git 2 and pip. The CI,
compose and Kubernetes files were checked for valid YAML. Found a problem? Open an issue.

## License

MIT, see [LICENSE](LICENSE).
