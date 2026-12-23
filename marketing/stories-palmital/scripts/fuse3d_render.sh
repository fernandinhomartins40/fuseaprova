#!/bin/bash
# Renderiza e masteriza os vídeos 3D do Fuse Aprova, um por vez.
# Uso: bash scripts/fuse3d_render.sh f1 f2 f3
cd "$(dirname "$0")/.." || exit 1
export PYTHONUTF8=1
mkdir -p out
for v in "$@"; do
  npx remotion render ${BUNDLE:-src/fuse3d/videos.tsx} "$v" "out/fuse3d-$v.mp4" --public-dir=public-fuse3d \
    --codec=h264 --crf=18 --gl=angle --log=error || { echo "FALHOU $v"; exit 1; }
  python scripts/master.py "out/fuse3d-$v.mp4" || { echo "FALHOU master $v"; exit 1; }
done
