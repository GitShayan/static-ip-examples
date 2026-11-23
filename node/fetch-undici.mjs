// Send selected requests through a static-IP proxy with undici's ProxyAgent.
//   npm install
//   PROXY_URL='https://USER:PASS@203.0.113.42:443' node fetch-undici.mjs
import net from 'node:net';
import tls from 'node:tls';
import { fetch, ProxyAgent } from 'undici';

// undici (7.x and 8.x, Nov 2026) passes the proxy host as the TLS server name. When the HTTPS proxy is
// addressed by IP (common for static-IP proxies with an IP certificate), Node rejects that. For those
// proxies, send a placeholder name and still verify the proxy's certificate against its IP address.
export function proxyAgent(proxyUrl) {
  const url = new URL(proxyUrl);
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (url.protocol !== 'https:' || !net.isIP(host)) return new ProxyAgent(proxyUrl);
  return new ProxyAgent({
    uri: proxyUrl,
    proxyTls: {
      servername: 'proxy.invalid',
      checkServerIdentity: (_name, cert) => tls.checkServerIdentity(host, cert),
    },
  });
}

if (!process.env.PROXY_URL) throw new Error('Set PROXY_URL, for example https://USER:PASS@203.0.113.42:443');

// Only requests that get this dispatcher use the proxy; the rest of your app is unchanged.
const allowlisted = proxyAgent(process.env.PROXY_URL);

const ip = await fetch('https://ifconfig.me/ip', { dispatcher: allowlisted, signal: AbortSignal.timeout(15_000) });
console.log('exit IP:', (await ip.text()).trim());

// Replace with the allowlisted API you are allowed to call.
const res = await fetch('https://api.github.com/zen', {
  dispatcher: allowlisted,
  headers: { 'user-agent': 'static-ip-examples' },
  signal: AbortSignal.timeout(15_000),
});
if (!res.ok) throw new Error('API returned ' + res.status);
console.log('API status:', res.status);
