#!/bin/bash
# Vídeos de Palmital de 2027: bash scripts/palmital2027.sh bundle | render <id> (public enxuto com hard links em tmp/public-2027)
cd "$(dirname "$0")/.." || exit 1; export PYTHONUTF8=1; P=tmp/public-2027; B=tmp/bundle-2027
case "$1" in
bundle)
  rm -rf $P $B; mkdir -p $P/audio $P/img $P/telas
  cp -al public/fonts $P/fonts; for d in app marca3d pecas3d celular domingos; do [ -d public/img/$d ] && cp -al public/img/$d $P/img/$d; done
  cp -l public/img/*.webp $P/img/; cp -l public-fuse3d/telas/jan-*.png $P/telas/; cp -l public/audio/sfx-*.wav $P/audio/; cp -l public/audio/v87/trilha.wav $P/audio/trilha.wav
  cp -al public-fuse3d/audio/j02 $P/audio/j02
  npx remotion bundle src/palmital-2027/index.tsx --public-dir=$P --out-dir=$B --log=error ;;
render)
  mkdir -p out/palmital-2027; npx remotion render $B "$2" "out/palmital-2027/$2.mp4" --codec=h264 --crf=17 --concurrency=${CONC:-4} --gl=angle --log=error && python scripts/master.py "out/palmital-2027/$2.mp4" && rm "out/palmital-2027/$2.mp4" ;;
esac
