#!/bin/bash
# Renderiza e masteriza os vídeos de janeiro (bundle de janeiro_quadros.mjs novo). Uso: bash scripts/janeiro_render.sh j01 j02
cd "$(dirname "$0")/.." || exit 1; export PYTHONUTF8=1; mkdir -p out/janeiro
for v in "$@"; do
  npx remotion render tmp/jan/bundle "$v" "out/janeiro/$v.mp4" --codec=h264 --crf=18 --concurrency=${CONC:-3} --log=error || { echo "FALHOU $v"; exit 1; }
  python scripts/master.py "out/janeiro/$v.mp4" && rm "out/janeiro/$v.mp4" || { echo "FALHOU master $v"; exit 1; }
done
