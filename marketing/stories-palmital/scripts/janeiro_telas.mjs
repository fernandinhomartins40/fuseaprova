// Telas reais do app atual (API simulada, nenhuma conta de aluno) para os vídeos de janeiro/fevereiro de 2027.
// 1) em apps/web: VITRINE_QUESTAO=<tmp/q-vitrine.json> npx vite --mode mock --port 5180   2) node scripts/janeiro_telas.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const aqui = import.meta.dirname;
const { chromium } = createRequire(path.resolve(aqui, '../../../apps/web/package.json'))('playwright');
const BASE = 'http://localhost:5180'; const saida = path.resolve(aqui, '../public-fuse3d/telas'); const Q = path.resolve(aqui, '../tmp/q-vitrine.json');
const nav = await chromium.launch();
let comChance = false; // o selo do app simulado é fictício: só entra na tela que explica as três faixas
const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: 'reduce', locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' });
await ctx.route('**/api/**', async (r) => {
  if (r.request().url().includes('__mock')) return r.continue();
  const x = await r.fetch(); let t = await x.text(); if (!comChance) t = t.replace(/"chance":\{[^}]*\}/g, '"chance":null');
  await r.fulfill({ response: x, body: t.replaceAll('Cidade Exemplo', 'Palmital').replaceAll('Banca Exemplo', 'FAU').replaceAll('EXE · PR', 'PAL · PR').replaceAll('"Agente Administrativo"', '"Auxiliar Administrativo"') });
});
const p = await ctx.newPage(); p.setDefaultTimeout(9000);
const cen = (n) => p.goto(`${BASE}/api/__mock/cenario?nome=${n}`);
const ir = async (u) => { await p.goto(BASE + u); await p.waitForLoadState('networkidle'); await p.waitForTimeout(700); };
const foto = async (n) => { await p.waitForTimeout(400); await p.screenshot({ path: path.join(saida, `jan-${n}.png`) }); console.log(n); };
const tenta = async (n, f) => { try { await f(); } catch (e) { console.log('FALHOU', n, String(e).slice(0, 300)); await foto('erro-' + n); } };
await cen('aluno'); await ir('/aprender'); await foto('inicio');
const licao = async (suf) => {
  await cen('aluno'); await ir('/aprender'); await p.getByRole('button', { name: /Começar treino|Continuar treino/ }).click(); await p.waitForTimeout(1800);
  const v = p.getByRole('button', { name: /ENTENDI, VAMOS LÁ/ }); if (await v.count()) await v.click();
  await foto('questao' + suf);
  if (comChance) { await p.getByRole('button', { name: /Entenda esta probabilidade/ }).click(); await foto('chance'); return; }
  if (!suf) { await p.getByText('Entenda o tema').click(); await foto('tema'); await p.keyboard.press('Escape'); await p.waitForTimeout(500); }
  await p.keyboard.press('4'); await foto('marcada' + suf); await p.getByRole('button', { name: 'VERIFICAR' }).click(); await p.getByRole('button', { name: 'CONTINUAR' }).waitFor(); await foto('acerto' + suf);
};
await tenta('licao', () => licao(''));
comChance = true; await tenta('chance', () => licao('-selo')); comChance = false;
const antes = fs.readFileSync(Q); fs.copyFileSync(path.resolve(aqui, '../tmp/q-sequencia.json'), Q);
await tenta('licao-seq', () => licao('-seq')); fs.writeFileSync(Q, antes);
await p.setViewportSize({ width: 390, height: 1500 });
for (const [c, r, n] of [['intensivoNormal', '/intensivao', 'intensivao'], ['aluno', '/revisar', 'revisao'], ['aluno', '/simulado', 'simulado']]) await tenta(n, async () => { await cen(c); await ir(r); await p.addStyleTag({ content: 'nav{display:none!important}' }); await foto(n); });
await nav.close();
