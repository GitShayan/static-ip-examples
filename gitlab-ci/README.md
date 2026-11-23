# GitLab CI/CD

1. Add a CI/CD variable `PROXY_URL` (Settings → CI/CD → Variables). Mark it **Masked**, and **Protected** if
   only protected branches should use it.
2. Copy the job from [`.gitlab-ci.yml`](.gitlab-ci.yml) into your pipeline and replace the example API.

For tools that read environment variables, set `HTTPS_PROXY: $PROXY_URL` in the job's `variables:` instead of
passing `--proxy`. Add `NO_PROXY` for internal hosts.
