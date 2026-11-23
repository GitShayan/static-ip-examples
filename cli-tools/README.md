# git and pip through the proxy

## git

Only for one remote host (recommended):

```sh
git config --global http.https://git.example.com/.proxy "$PROXY_URL"
git config --global http.https://git.example.com/.proxyAuthMethod basic
```

For one command:

```sh
git -c http.proxy="$PROXY_URL" -c http.proxyAuthMethod=basic clone https://git.example.com/team/repo.git
```

git uses libcurl, so `https://` proxy URLs work. `proxyAuthMethod basic` makes git send the proxy password
right away; with the default (`anyauth`) git first tries without it, and proxies that close the connection
after answering 407 then fail with "Proxy CONNECT aborted". SSH remotes (`git@...`) don't use `http.proxy`.

## pip

```sh
pip install --proxy "$PROXY_URL" -r requirements.txt
```

or `HTTPS_PROXY="$PROXY_URL" pip install ...`. Useful when a private package index only accepts allowlisted IPs.

## Anything that reads environment variables

```sh
export HTTPS_PROXY="$PROXY_URL" HTTP_PROXY="$PROXY_URL" NO_PROXY=localhost,127.0.0.1
```

Many CLIs honor these. Check the tool's docs if it needs its own setting.
