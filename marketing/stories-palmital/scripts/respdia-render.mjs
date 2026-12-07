// Renderiza os vídeos de resposta do diário do grupo com um bundle só (scripts/respdia.py tem os dados).
// Uso: node scripts/respdia-render.mjs [n ...]   →  out/resposta-do-dia/<aaaa-mm-dd>-resposta.mp4
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const dados = JSON.parse(readFileSync('src/respdia/dados.json', 'utf8'));
const pedidos = process.argv.slice(2).map(Number);
const lista = pedidos.length ? pedidos.map((n) => dados[n]) : dados;
mkdirSync('out/resposta-do-dia', { recursive: true });
const serveUrl = await bundle({ entryPoint: resolve('src/index.ts') });
for (const d of lista) {
  const [dia, mes] = d.data.split('/');
  const saida = `out/resposta-do-dia/${mes === '12' ? 2026 : 2027}-${mes}-${dia}-resposta.mp4`; // em ordem de data no celular
  if (!pedidos.length && existsSync(saida)) continue; // retoma de onde parou
  const inputProps = { n: d.n };
  const composition = await selectComposition({ serveUrl, id: 'respdia', inputProps });
  const t0 = Date.now();
  await renderMedia({ composition, serveUrl, codec: 'h264', crf: 20, outputLocation: saida, inputProps });
  console.log(saida, `${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
