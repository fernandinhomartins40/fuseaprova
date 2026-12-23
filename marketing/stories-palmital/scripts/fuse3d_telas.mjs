// Telas REAIS do app do Fuse Aprova (API simulada, nenhuma conta de aluno) para os vídeos 3D de Palmital.
// 1) VITRINE_QUESTAO=<questao.json> npx vite --mode mock --port 5180   (em apps/web)
// 2) node scripts/fuse3d_telas.mjs
// A questão é real: FAU, Pref. de Pinhalão, Motorista, 2025, nº 5 (no app, o selo é "Prova anterior · 2025").
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const aqui = import.meta.dirname;
const { chromium } = createRequire(path.resolve(aqui, '../../../apps/web/package.json'))('playwright');
const BASE = 'http://localhost:5180'; const saida = path.resolve(aqui, '../public-fuse3d/telas');
const nav = await chromium.launch();
const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: 'reduce', locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' });
await ctx.route('**/api/**', async (r) => {
  if (r.request().url().includes('__mock')) return r.continue();
  const x = await r.fetch(); const t = await x.text();
  await r.fulfill({ response: x, body: t.replaceAll('Cidade Exemplo', 'Palmital').replaceAll('Banca Exemplo', 'FAU').replaceAll('EXE · PR', 'PAL · PR').replaceAll('"Agente Administrativo"', '"Auxiliar Administrativo"') });
});
const p = await ctx.newPage(); p.setDefaultTimeout(9000);
const cen = (n) => p.goto(`${BASE}/api/__mock/cenario?nome=${n}`);
const ir = async (u) => { await p.goto(BASE + u); await p.waitForLoadState('networkidle'); await p.waitForTimeout(500); };
const foto = async (n, full) => { await p.waitForTimeout(350); await p.screenshot({ path: path.join(saida, `${n}.png`), fullPage: !!full }); console.log(n); };
const caixas = {};
const mede = async (n, sel) => { caixas[n] = await p.$$eval(sel, (l) => l.map((e) => { const b = e.getBoundingClientRect(); return { t: e.textContent.slice(0, 50), x: b.x, y: b.y + scrollY, w: b.width, h: b.height }; })); };
await cen('aluno'); await ir('/aprender'); await foto('inicio');
await p.evaluate(() => { for (const e of document.querySelectorAll('nav,header')) if (getComputedStyle(e).position === 'fixed') e.style.display = 'none'; }); await foto('trilha', true);
await ir('/aprender');
await p.getByRole('button', { name: /Começar treino|Continuar treino/ }).click();
const v = p.getByRole('button', { name: /ENTENDI, VAMOS LÁ/ }); await p.waitForTimeout(2500); await foto('dica'); console.log((await p.$$eval('button', (l) => l.map((b) => b.textContent))).join('|')); if (await v.count()) await v.click();
await p.waitForTimeout(500); await foto('questao'); await mede('questao', 'button,[role=radio]');
await p.getByText('Não lembra do assunto?').click(); await p.waitForTimeout(700); await foto('tema'); await p.keyboard.press('Escape'); await p.waitForTimeout(500);
await p.keyboard.press('4'); await foto('marcada'); await p.getByRole('button', { name: 'VERIFICAR' }).click(); await p.getByRole('button', { name: 'CONTINUAR' }).waitFor(); await p.waitForTimeout(500); await foto('acerto'); await mede('acerto', 'button,[role=radio],[role=dialog] *');
if (!process.env.SO_LICAO) for (const [c, r, n] of [['aluno', '/revisar', 'revisao'], ['aluno', '/simulado', 'simulado']]) { await cen(c); await ir(r); await p.evaluate(() => { for (const e of document.querySelectorAll('*')) if (!e.children.length && /como no dia da prova/.test(e.textContent)) e.textContent = '4 horas corridas, sem pausa.'; }); await foto(n); }
fs.writeFileSync(path.join(saida, 'caixas.json'), JSON.stringify(caixas, null, 1));
if (process.env.SO_LICAO) { await nav.close(); process.exit(0); }
// lista pública de cargos, direto do site no ar
const s = await (await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, locale: 'pt-BR' })).newPage();
await s.goto('https://www.fuseaprova.com.br/concursos/palmital-pr-2026/descubra-seu-cargo'); await s.waitForLoadState('networkidle'); await s.waitForTimeout(800);
await s.screenshot({ path: path.join(saida, 'site.png') });
await s.getByText('Ver todos os cargos').click(); await s.waitForTimeout(1500); await s.screenshot({ path: path.join(saida, 'cargos.png'), fullPage: true });
fs.writeFileSync(path.join(saida, 'cargos.json'), JSON.stringify(await s.$$eval('a,button', (l) => l.map((e) => { const b = e.getBoundingClientRect(); return [e.textContent.slice(0, 60), b.x, b.y + scrollY, b.width, b.height]; }))));
await nav.close();
