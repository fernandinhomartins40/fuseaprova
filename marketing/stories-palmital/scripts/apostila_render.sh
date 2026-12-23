#!/bin/bash
# Renderiza e masteriza os vídeos da Apostila Certa, um por vez.
# Uso: bash scripts/apostila_render.sh a1 a2 a3
cd "$(dirname "$0")/.." || exit 1
export PYTHONUTF8=1
mkdir -p out
for v in "$@"; do
  npx remotion render ${BUNDLE:-src/apostila/videos.tsx} "$v" "out/apostila-$v.mp4" --public-dir=public-apostila \
    --codec=h264 --crf=18 --gl=angle --log=error || { echo "FALHOU $v"; exit 1; }
  python scripts/master.py "out/apostila-$v.mp4" || { echo "FALHOU master $v"; exit 1; }
done
