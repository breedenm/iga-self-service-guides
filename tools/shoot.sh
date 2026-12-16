#!/usr/bin/env bash
# Take one screenshot of the running app as a demo persona.
#   tools/shoot.sh <userId> <path> <static/img/... .png without .png> [extra driver steps...]
# Example: tools/shoot.sh u05 /catalog static/img/user/catalog
# Demo-only parts of the screen are hidden; DEMO=1 keeps them.
# APP_URL defaults to http://localhost:5199. TOUR=1 leaves the getting-started tour open.
set -euo pipefail
APP_URL="${APP_URL:-http://localhost:5199}"
user="$1"; path="$2"; out="$3"; shift 3
mkdir -p "$(dirname "$out")"
tmp="$(mktemp -d)"
hide=("js:$(cat "$(dirname "$0")/hide-demo.js")"); [ "${DEMO:-}" = 1 ] && hide=()
# ct(selector, text[, n]): click the nth element matching selector whose text is exactly text.
# card(text): the card (or table row) containing text, for scoping a click.
CT='js:window.ct=(sel,t,n=0)=>{const m=[...document.querySelectorAll(sel)].filter(e=>e.textContent.trim()===t);if(!m[n])throw new Error("no "+t);m[n].click();return true};window.card=(t)=>[...document.querySelectorAll(".mantine-Card-root, tr")].find(c=>[...c.querySelectorAll("p,span,a,div")].some(e=>e.textContent.trim()===t))'
seen='[]'; [ "${TOUR:-}" = 1 ] || seen="[\"$user\"]"
node "$(dirname "$0")/screenshot-driver.mjs" "$APP_URL/" "$tmp/s" \
  "js:localStorage.setItem('iga-demo-session', JSON.stringify({state:{userId:'$user',method:'demo',signedInAt:Date.now(),lastActivityAt:Date.now()},version:0})); localStorage.setItem('iga-getting-started-seen', JSON.stringify($seen)); localStorage.setItem('mantine-color-scheme-value', '${SCHEME:-light}'); location.href='$APP_URL$path'" \
  'wait:2500' "$CT" "$@" ${hide[@]+"${hide[@]}"} 'shot:x'
mv "$tmp/s-x.png" "$out.png"
rmdir "$tmp"
echo "saved $out.png"
