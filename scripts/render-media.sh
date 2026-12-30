#!/usr/bin/env bash
# Rendu des médias du portfolio :
#   1. compositions HyperFrames (skills, projets, blog, 404) → cache puis
#      public/media/<clé>.mp4 + .webm + -poster.jpg (+ stills -1/-2/-3.jpg pour
#      les projets) ;
#   2. boucle hero Remotion : réutilise /tmp/hfmedia/hero.mp4 si présent, sinon
#      la rend (nécessite Remotion dans le projet parent).
#
# Usage :
#   scripts/render-media.sh                 # tout (réutilise le cache)
#   scripts/render-media.sh skills/web 404  # seulement certaines clés
#   FORCE=1 scripts/render-media.sh         # ignore le cache et re-rend
#
# Variables :
#   MEDIA_CACHE  dossier de cache des rendus bruts (défaut : /tmp/hfmedia)
#   HYPERFRAMES_BROWSER_PATH  navigateur headless (défaut : /usr/bin/google-chrome)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PARENT="$(cd "$ROOT/.." && pwd)"
HF="$ROOT/media-src/hyperframes"
OUT="$ROOT/public/media"
CACHE="${MEDIA_CACHE:-/tmp/hfmedia}"
FORCE="${FORCE:-0}"
export HYPERFRAMES_BROWSER_PATH="${HYPERFRAMES_BROWSER_PATH:-/usr/bin/google-chrome}"

mkdir -p "$CACHE" "$OUT"

# Chaque composition HyperFrames est autonome : on (re)copie GSAP, polices et base.css.
"$ROOT/scripts/sync-hf-assets.sh" >/dev/null

CLIPS=(
  skills/web
  skills/programming
  skills/security
  projects/jeu-video-3d-sdl2
  projects/ascenseur-cpp
  projects/analyse-trafic-routier
  blog/wireshark-trafic-reseau
  blog/poo-cpp-ascenseur
  blog/jeu-3d-c-sdl2
  404
)
STILL_KEYS=(
  projects/jeu-video-3d-sdl2
  projects/ascenseur-cpp
  projects/analyse-trafic-routier
)
STILL_TIMES=(1.5 3.0 4.6)

slug() { echo "${1//\//-}"; }

encode() {
  local key="$1" raw="$2"
  local mp4="$OUT/$key.mp4" webm="$OUT/$key.webm" poster="$OUT/$key-poster.jpg"
  mkdir -p "$(dirname "$mp4")"
  echo "  ↳ encodage $key (mp4 + webm + poster)"
  ffmpeg -y -loglevel error -i "$raw" \
    -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -profile:v high -movflags +faststart -an "$mp4"
  ffmpeg -y -loglevel error -i "$raw" \
    -c:v libvpx-vp9 -crf 36 -b:v 0 -deadline good -cpu-used 2 -row-mt 1 -pix_fmt yuv420p -an "$webm"
  ffmpeg -y -loglevel error -ss 2.5 -i "$raw" -frames:v 1 -q:v 2 "$poster"
}

render_clip() {
  local key="$1"
  local raw="$CACHE/$(slug "$key").mp4"
  local log="$CACHE/render-$(slug "$key").log"
  if [ "$FORCE" = "1" ] || [ ! -s "$raw" ]; then
    echo "→ rendu HyperFrames : $key"
    (cd "$PARENT" && npx hyperframes render "portfolio/media-src/hyperframes/$key" -o "$raw" -w 2 --quiet > "$log" 2>&1) || {
      echo "Échec du rendu de $key (voir $log)" >&2
      tail -20 "$log" >&2
      return 1
    }
  else
    echo "• cache : $key"
  fi
  encode "$key" "$raw"
  if [[ " ${STILL_KEYS[*]} " == *" $key "* ]]; then
    for i in 0 1 2; do
      ffmpeg -y -loglevel error -ss "${STILL_TIMES[$i]}" -i "$raw" -frames:v 1 -q:v 2 "$OUT/$key-$((i + 1)).jpg"
    done
  fi
}

render_hero() {
  local key="hero"
  local raw="$CACHE/hero.mp4"
  if [ "$FORCE" = "1" ] || [ ! -s "$raw" ]; then
    echo "→ rendu Remotion : hero"
    (cd "$PARENT" && npx remotion render portfolio/media-src/remotion/index.ts HeroBg "$raw" \
      --codec=h264 --crf=21 --pixel-format=yuv420p --concurrency=2 > "$CACHE/render-hero.log" 2>&1) || {
      echo "Échec du rendu Remotion (voir $CACHE/render-hero.log)" >&2
      return 1
    }
  else
    echo "• cache : hero"
  fi
  encode "$key" "$raw"
  # Poster dédié au hero (frame d'accroche)
  ffmpeg -y -loglevel error -ss 2.0 -i "$raw" -frames:v 1 -q:v 2 "$OUT/hero-poster.jpg"
}

if [ "$#" -gt 0 ]; then
  for key in "$@"; do
    case "$key" in
      hero) render_hero ;;
      *) render_clip "$key" ;;
    esac
  done
else
  render_hero
  for key in "${CLIPS[@]}"; do
    render_clip "$key"
  done
fi

echo "Terminé. Médias dans $OUT :"
du -sh "$OUT"/* 2>/dev/null | sort -k2
