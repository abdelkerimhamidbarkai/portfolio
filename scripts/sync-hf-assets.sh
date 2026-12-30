#!/usr/bin/env bash
# Copie les dépendances locales (GSAP, polices, CSS de base) dans chaque
# composition HyperFrames afin que chaque dossier soit autonome et hors-ligne.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
HF="$ROOT/media-src/hyperframes"
SHARED="$HF/_shared"

count=0
while IFS= read -r -d '' dir; do
  mkdir -p "$dir/assets"
  cp "$SHARED/gsap.min.js" "$dir/assets/gsap.min.js"
  cp "$SHARED/space-grotesk.woff2" "$dir/assets/space-grotesk.woff2"
  cp "$SHARED/plus-jakarta.woff2" "$dir/assets/plus-jakarta.woff2"
  cp "$SHARED/base.css" "$dir/assets/base.css"
  if [ -f "$dir/scene.css" ]; then
    cp "$dir/scene.css" "$dir/assets/scene.css"
  fi
  count=$((count + 1))
done < <(find "$HF" -mindepth 2 -maxdepth 4 -name index.html -print0 | xargs -0 -n1 dirname -z | sort -zu)

echo "Assets synchronisés dans $count compositions HyperFrames."
