#!/usr/bin/env bash
# Génère l'image Open Graph (public/og/og-default.jpg, 1200×630) et
# l'icône Apple (public/apple-touch-icon.png, 180×180) à partir des gabarits
# HTML de media-src/ (Chrome headless + serveur local pour charger polices et photo).
#
# Usage : scripts/render-og.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CHROME="${CHROME:-/usr/bin/google-chrome}"
PORT="${STATIC_PORT:-8137}"
TMP="$(mktemp -d)"
SERVER=""

cleanup() {
  [ -n "$SERVER" ] && kill "$SERVER" 2>/dev/null || true
  rm -rf "$TMP"
}
trap cleanup EXIT

python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT" >/dev/null 2>&1 &
SERVER=$!
for _ in $(seq 1 50); do
  curl -fsS "http://127.0.0.1:$PORT/media-src/og/og.html" -o /dev/null 2>/dev/null && break
  sleep 0.15
done

mkdir -p "$ROOT/public/og"

echo "→ OG image 1200×630"
"$CHROME" --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
  --window-size=1200,630 --force-device-scale-factor=1 \
  --virtual-time-budget=4000 \
  --screenshot="$TMP/og.png" \
  "http://127.0.0.1:$PORT/media-src/og/og.html" >/dev/null 2>&1
ffmpeg -y -loglevel error -i "$TMP/og.png" -vf "scale=1200:630:flags=lanczos,format=yuvj420p" -q:v 2 "$ROOT/public/og/og-default.jpg"

echo "→ Apple touch icon 180×180"
"$CHROME" --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
  --window-size=180,180 --force-device-scale-factor=1 \
  --virtual-time-budget=3000 \
  --screenshot="$TMP/apple.png" \
  "http://127.0.0.1:$PORT/media-src/favicon/apple.html" >/dev/null 2>&1
ffmpeg -y -loglevel error -i "$TMP/apple.png" -vf "scale=180:180:flags=lanczos,format=rgb24" "$ROOT/public/apple-touch-icon.png"

echo "OK :"
ls -la "$ROOT/public/og/og-default.jpg" "$ROOT/public/apple-touch-icon.png"
