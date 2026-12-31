#!/usr/bin/env bash
# Génère les images fixes (1280×720) des trois projets à partir des gabarits HTML
# de media-src/projects/ (Chrome headless + serveur local pour les polices).
# Pour chaque projet : public/media/projects/<slug>.jpg (couverture) et
# <slug>-1.jpg, -2.jpg, -3.jpg (galerie).
#
# Usage : scripts/render-projects.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CHROME="${CHROME:-/usr/bin/google-chrome}"
PORT="${STATIC_PORT:-8139}"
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
  curl -fsS "http://127.0.0.1:$PORT/media-src/projects/snake.html" -o /dev/null 2>/dev/null && break
  sleep 0.15
done

mkdir -p "$ROOT/public/media/projects"

shoot() {
  local page="$1" variant="$2" lang="$3" out="$4"
  "$CHROME" --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
    --window-size=1280,720 --force-device-scale-factor=1 \
    --virtual-time-budget=3000 \
    --screenshot="$TMP/shot.png" \
    "http://127.0.0.1:$PORT/media-src/projects/${page}.html?v=${variant}&lang=${lang}" >/dev/null 2>&1
  ffmpeg -y -loglevel error -i "$TMP/shot.png" \
    -vf "scale=1280:720:flags=lanczos,format=yuvj420p" -q:v 2 "$out"
}

render_project() {
  local page="$1" slug="$2" cover_variant="$3"
  for lang in fr en; do
    local suffix=""
    [ "$lang" = "en" ] && suffix="-en"
    echo "→ $slug [$lang] (couverture = variante $cover_variant)"
    for v in 1 2 3; do
      shoot "$page" "$v" "$lang" "$ROOT/public/media/projects/${slug}${suffix}-${v}.jpg"
    done
    cp "$ROOT/public/media/projects/${slug}${suffix}-${cover_variant}.jpg" "$ROOT/public/media/projects/${slug}${suffix}.jpg"
  done
}

render_project snake "jeu-snake-sdl2" 2
render_project ascenseur "ascenseur-cpp" 2
render_project trafic "analyse-trafic-routier" 2

# Couvertures vidéo de l'article Snake : léger zoom avant depuis l'image fixe.
make_blog_clip() {
  local jpg="$1" key="$2"
  echo "→ article $key"
  ffmpeg -y -loglevel error -i "$jpg" \
    -vf "zoompan=z='min(zoom+0.00035,1.055)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=150:s=1280x720:fps=25,format=yuv420p" \
    -frames:v 150 -c:v libx264 -preset medium -crf 21 -movflags +faststart -an \
    "$ROOT/public/media/blog/${key}.mp4"
  ffmpeg -y -loglevel error -i "$ROOT/public/media/blog/${key}.mp4" \
    -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -cpu-used 4 -an \
    "$ROOT/public/media/blog/${key}.webm"
  cp "$jpg" "$ROOT/public/media/blog/${key}-poster.jpg"
}
mkdir -p "$ROOT/public/media/blog"
make_blog_clip "$ROOT/public/media/projects/jeu-snake-sdl2-2.jpg" "jeu-snake-c-sdl2"
make_blog_clip "$ROOT/public/media/projects/jeu-snake-sdl2-en-2.jpg" "jeu-snake-c-sdl2-en"
make_blog_clip "$ROOT/public/media/projects/analyse-trafic-routier-2.jpg" "analyse-trafic-routier"
make_blog_clip "$ROOT/public/media/projects/analyse-trafic-routier-en-2.jpg" "analyse-trafic-routier-en"

echo "Images projets et couvertures d'article générées."
