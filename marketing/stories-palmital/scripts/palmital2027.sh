#!/bin/bash
# Vídeos de Palmital de 2027: bash scripts/palmital2027.sh bundle | render <id> (public enxuto com hard links em tmp/public-2027)
cd "$(dirname "$0")/.." || exit 1; export PYTHONUTF8=1; P=tmp/public-2027; B=${B:-tmp/bundle-2027}
case "$1" in
bundle)
  rm -rf $P $B; mkdir -p $P/audio $P/img $P/telas
  cp -al public/fonts $P/fonts; for d in app marca3d pecas3d celular domingos palmital27; do [ -d public/img/$d ] && cp -al public/img/$d $P/img/$d; done
  cp -l public/img/*.webp $P/img/; cp -l public-fuse3d/telas/jan-*.png $P/telas/; cp -l public-fuse3d/telas/trilha.png $P/telas/; cp -l public/audio/sfx-*.wav $P/audio/; T=(87 83 84 86 88 95 92 93)
  for i in $(seq 1 17); do j=$(printf j%02d $i); cp -al public-fuse3d/audio/$j $P/audio/$j; cp -l public/audio/v${T[$((i%8))]}/trilha.wav $P/audio/trilha-$j.wav; done
  npx remotion bundle src/palmital-2027/index.tsx --public-dir=$P --out-dir=$B --log=error ;;
render)
  mkdir -p out/palmital-2027; npx remotion render $B "$2" "out/palmital-2027/$2.mp4" --codec=h264 --crf=17 --concurrency=${CONC:-4} --gl=angle --log=error && python scripts/master.py "out/palmital-2027/$2.mp4" && rm "out/palmital-2027/$2.mp4" ;;
esac
