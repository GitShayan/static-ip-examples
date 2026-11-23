#!/bin/sh
# Print the public IP that destinations see when you go through the proxy, then call an API through it.
#   PROXY_URL='https://USER:PASS@203.0.113.42:443' sh check-ip.sh
set -eu
: "${PROXY_URL:?Set PROXY_URL, for example https://USER:PASS@203.0.113.42:443}"

echo "Exit IP through the proxy:"
curl --fail --silent --show-error --max-time 15 --proxy "$PROXY_URL" https://ifconfig.me/ip
echo

# Replace with the allowlisted API you are allowed to call.
curl --fail --silent --show-error --max-time 15 --proxy "$PROXY_URL" \
  -o /dev/null -w "API status: %{http_code}\n" https://api.github.com/zen
