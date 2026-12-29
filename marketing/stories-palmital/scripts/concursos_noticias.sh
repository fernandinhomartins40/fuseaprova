#!/bin/bash
# Fuse Concursos: empacota, tira quadros de conferência e renderiza. Uso: concursos_noticias.sh quadros|render
cd "$(dirname "$0")/.."; B=$PWD/tmp/fc/bundle
if [ "$1" = quadros ]; then
  npx remotion bundle src/fuse-concursos/videos.tsx --public-dir=public-fuseconcursos --out-dir=tmp/fc/bundle --log=error >/dev/null || exit 1
  node scripts/concursos_noticias_quadros.mjs m1-prefeituras 0,8,60,76,130,260,330,400,440,500,590 0.3 $B
  node scripts/concursos_noticias_quadros.mjs m2-guardas 0,8,60,86,150,240,330,410 0.3 $B
  node scripts/concursos_noticias_quadros.mjs m3-banco-central 0,8,55,74,120,180,250,330,420 0.3 $B
else
  for v in m1-prefeituras m2-guardas m3-banco-central; do npx remotion render $B $v out/fuseconcursos-$v.mp4 --codec=h264 --crf=17 --concurrency=3 --log=error || exit 1; echo "ok $v"; done
fi
