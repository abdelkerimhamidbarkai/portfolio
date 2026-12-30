#!/usr/bin/env bash
# Génère les CV PDF FR / EN à partir des gabarits HTML de media-src/cv/.
# Prérequis : Google Chrome (ou CHROME=...), python3 (serveur local éphémère).
#
# Usage : scripts/render-cv.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CHROME="${CHROME:-/usr/bin/google-chrome}"
PORT="${STATIC_PORT:-8138}"
OUT="$ROOT/public/cv"
SERVER=""

cleanup() {
  [ -n "$SERVER" ] && kill "$SERVER" 2>/dev/null || true
}
trap cleanup EXIT

mkdir -p "$OUT"
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT" >/dev/null 2>&1 &
SERVER=$!
for _ in $(seq 1 50); do
  curl -fsS "http://127.0.0.1:$PORT/media-src/cv/cv-fr.html" -o /dev/null 2>/dev/null && break
  sleep 0.15
done

for lang in fr en; do
  out="$OUT/cv-abdelkerim-hamid-barkai-$lang.pdf"
  echo "→ CV $lang : $out"
  "$CHROME" --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
    --no-pdf-header-footer --virtual-time-budget=4000 \
    --print-to-pdf="$out" \
    "http://127.0.0.1:$PORT/media-src/cv/cv-$lang.html" >/dev/null 2>&1
  if command -v pdfinfo >/dev/null 2>&1; then
    pdfinfo "$out" | grep -E "^(Pages|Page size|File size)" | sed 's/^/    /'
  fi
done
