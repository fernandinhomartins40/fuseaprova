#!/bin/bash
# Renderiza e masteriza os vídeos do estilo gigante. Uso: BUNDLE=tmp/gig/bundle bash scripts/gigante_render.sh n1
cd "$(dirname "$0")/.." || exit 1
export PYTHONUTF8=1
for v in "$@"; do
  npx remotion render ${BUNDLE:-src/fuse-gigante/videos.tsx} "$v" "out/gigante-$v.mp4" --public-dir=public-fuse3d --codec=h264 --crf=17 --concurrency=${CONC:-3} --log=error || { echo "FALHOU $v"; exit 1; }
  python scripts/master.py "out/gigante-$v.mp4" || { echo "FALHOU master $v"; exit 1; }
done
