#!/usr/bin/env node
/**
 * D20/D77: o app nativo nunca vende. Procura no build do app (dist-app) textos das telas de
 * compra e da vitrine; achou um, sai com erro. Roda no fim do build:app (e no CI das lojas).
 * Com --site confere o contrário no dist do site (prova de que os textos procurados existem).
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Só ASCII: o esbuild pode escapar os acentos no bundle.
export const PROIBIDOS = [
  'PAGAR COM PIX',
  'PAGAR NO CART',
  'Conferi: ',
  'ESTUDAR PARA ESTE CONCURSO',
  // A vitrine (/concursos). "ESTUDAR PARA ESTE CARGO" e "Concursos abertos" também estão no
  // Descubra seu cargo de Palmital, que o app tem (D44) e não vende.
  'Nenhum concurso aberto agora',
  'deste concurso abre em breve',
  'Transferir para outro concurso',
];

const site = process.argv.includes('--site');
const raiz = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  site ? '../dist' : '../dist-app',
);

async function arquivos(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    // shortcut: lp/ e email/ vêm de public/ e o app não abre nenhum dos dois (a casa do app é a
    // BoasVindas); se um dia o app linkar para lá, tirar public/lp do build:app.
    if (e.isDirectory()) {
      if (dir === raiz && ['lp', 'email'].includes(e.name)) continue;
      out.push(...(await arquivos(p)));
    } else if (/\.(js|html)$/.test(e.name)) out.push(p);
  }
  return out;
}

const achados = new Map();
for (const f of await arquivos(raiz)) {
  const texto = await readFile(f, 'utf8');
  for (const t of PROIBIDOS) if (texto.includes(t)) achados.set(t, path.relative(raiz, f));
}

if (site) {
  const faltam = PROIBIDOS.filter((t) => !achados.has(t));
  if (faltam.length) {
    console.error(
      `Textos não achados no site (a conferência do app ficaria cega): ${faltam.join(', ')}`,
    );
    process.exit(1);
  }
  console.info('Site: todos os textos de venda estão no bundle.');
} else if (achados.size) {
  console.error('O build do app nativo tem telas de venda (D20/D77):');
  for (const [t, f] of achados) console.error(`- "${t}" em ${f}`);
  process.exit(1);
} else {
  console.info('App nativo: nenhuma tela de venda, preço ou vitrine no bundle.');
}
