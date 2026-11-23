# GitHub Actions

GitHub-hosted runners use shared, changing IP ranges. Keep the hosted runners and send only the steps that need
the allowlisted IP through the proxy.

1. Add a repository secret `PROXY_URL` (Settings → Secrets and variables → Actions).
2. Copy [`static-ip.yml`](static-ip.yml) to `.github/workflows/` and replace the example API and script.

Notes:
- Secrets are not passed to workflows triggered from forks, so those runs will not use the proxy.
- In public repositories, workflow logs are public. Don't print the exit IP or response bodies there.
- Use a separate proxy user per repository, so you can rotate one without touching the others.
- Avoid `set -x` in steps that use the secret.
