# n8n

## One node: HTTP Request → Proxy

In the HTTP Request node, choose **Add option → Proxy** and enter your proxy URL. Only this node uses the static
IP; the rest of the workflow is unchanged.

```text
https://USER:PASS@203.0.113.42:443
```

Current n8n (2.x; checked in the 2.48 source, November 2026) opens a CONNECT tunnel through this URL with
`https-proxy-agent`, so the connection to the proxy, password included, is encrypted. On an older n8n where the
`https://` URL fails, the HTTP endpoint (`http://USER:PASS@203.0.113.42:3128`) works but is not encrypted to the
proxy.

Test it with a node that calls `https://ifconfig.me/ip`: the response should be your static IP.

## Self-hosted: a default for the whole instance

Set proxy environment variables on the n8n container, and exclude internal hosts:

```sh
HTTP_PROXY=https://USER:PASS@203.0.113.42:443
HTTPS_PROXY=https://USER:PASS@203.0.113.42:443
NO_PROXY=localhost,127.0.0.1,postgres,redis
```

Requests that honor these variables use the proxy. A node's own Proxy option takes precedence.

Tips:
- Store the proxy URL in a credential or environment variable, not typed into many nodes.
- If the password leaks, create a new one with your proxy provider and update the variable.

Step-by-step guide: <https://mazevpn.com/guides/n8n-static-ip/>
