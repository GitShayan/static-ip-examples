# Node.js

```sh
npm install
export PROXY_URL='https://USER:PASS@203.0.113.42:443'
node fetch-undici.mjs
```

`fetch-undici.mjs` creates one `ProxyAgent` and passes it as `dispatcher` only to the requests that must come
from the allowlisted IP. Create the agent once (module scope) and reuse it, also in serverless functions.

**HTTPS proxy addressed by IP?** Plain `new ProxyAgent('https://USER:PASS@203.0.113.42:443')` fails with
"Setting the TLS ServerName to an IP address is not permitted" (undici 7 and 8, also Node's built-in
`NODE_USE_ENV_PROXY`). Copy the `proxyAgent()` helper from `fetch-undici.mjs`: it keeps full certificate
verification against the IP and only changes the name sent in the TLS handshake. Proxies with a hostname
don't need it. The `https-proxy-agent` package (for `node:https`, axios and similar) handles IP addresses itself.

Keep `PROXY_URL` server-side. Never put it in a variable that is bundled into browser code
(`NEXT_PUBLIC_*`, `VITE_*` and similar).
