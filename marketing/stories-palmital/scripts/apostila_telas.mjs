// Captura as telas REAIS da Apostila Certa (o site no ar), com a API respondida aqui: nenhuma conta de aluno é usada.
// Matérias: itens do Anexo II do edital de Palmital (Auxiliar Administrativo). Aula e questão: dados/autorais/comuns/comum-concordancia.json.
// Uso (da raiz do repositório): node marketing/stories-palmital/scripts/apostila_telas.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const raiz = path.resolve(import.meta.dirname, '../../..');
const pasta = fs.readdirSync(path.join(raiz, 'node_modules/.pnpm')).find((d) => d.startsWith('playwright@'));
const { chromium } = createRequire(path.join(raiz, 'node_modules/.pnpm', pasta, 'node_modules/playwright/package.json'))('playwright');
const saida = path.join(import.meta.dirname, '../public-apostila/telas');
const id = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const cargos = (await (await fetch('https://apostilacerta.com/api/apostila/cargos')).json()).cargos;
const cargo = cargos.find((c) => c.nome === 'Auxiliar Administrativo');
const D = [
  ['portugues', 'Língua Portuguesa', ['Concordância nominal e verbal', 'Interpretação de texto', 'Ortografia oficial', 'Acentuação gráfica', 'Classes de palavras', 'Regência verbal e nominal', 'Crase', 'Pontuação']],
  ['matematica', 'Matemática', ['Porcentagem', 'Razão e proporção', 'Operações com conjuntos', 'Tabela verdade e conectivos']],
  ['gerais', 'Conhecimentos Gerais', ['História e geografia', 'Atualidades']],
  ['especificos', 'Conhecimentos Específicos', ['Ética na Administração Pública', 'Atos administrativos', 'Licitação pública', 'Atendimento ao público', 'Redação oficial', 'Arquivologia']],
];
let n = 100;
const materias = D.flatMap(([slug, nome, l], i) => l.map((m) => ({ id: id(n++), nome: m, disciplina: { id: id(10 + i), slug, nome, cor: '#07788c' } })));
const banco = JSON.parse(fs.readFileSync(path.join(raiz, 'dados/autorais/comuns/comum-concordancia.json'), 'utf8')).questoes.slice(0, 8);
const limpa = (a) => ({ titulo: a.titulo, texto: a.texto, exemplos: a.exemplos.map((e) => e.replaceAll('**', '')), macete: a.macete, atencao: a.atencao });
const questoes = banco.map((q, i) => ({ id: id(500 + i), origem: 'autoral', ano: null, textoApoio: null, enunciado: q.enunciado, alternativas: q.alternativas, marcacao: null, aula: i === 0 ? limpa(q.aula) : null }));
const responde = (rota, corpo) => {
  if (rota === '/apostila/cargos') return { cargos };
  if (rota === '/apostila/me') return { id: id(99), nome: 'Aluno', email: 'aluno@exemplo.com.br', comprado: true, cargo, precoCentavos: 9700 };
  if (rota === '/apostila/materias') return { cargo, materias };
  if (rota.startsWith('/apostila/materias/')) return { materia: materias[0], introducao: null, questoes };
  if (rota === '/apostila/responder') { const q = banco[questoes.findIndex((x) => x.id === corpo.questaoId)]; return { acertou: q.gabarito === corpo.letra, gabarito: q.gabarito, explicacao: q.explicacao }; }
  return null;
};
const nav = await chromium.launch();
const abre = async (viewport, escala) => {
  const ctx = await nav.newContext({ viewport, deviceScaleFactor: escala, isMobile: viewport.width < 500, locale: 'pt-BR' });
  await ctx.route('**/api/**', (r) => {
    const rota = new URL(r.request().url()).pathname.replace(/^\/api(\/v\d+)?/, '');
    const c = responde(rota, r.request().postDataJSON?.());
    return c ? r.fulfill({ json: c }) : r.fulfill({ status: 404, json: { erro: 'x' } });
  });
  return ctx.newPage();
};
const p = await abre({ width: 390, height: 844 }, 3);
const foto = async (pg, nome, full = false) => { await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(350); await pg.screenshot({ path: path.join(saida, `${nome}.png`), fullPage: full }); };
const semFixo = (pg) => pg.evaluate(() => { document.querySelector('.cabecalho').style.position = 'relative';
  // Os simulados são vendidos à parte: não aparecem no anúncio da apostila. E a contagem daqui é de amostra, não a do cargo.
  const s = document.querySelector('.chamada-simulados'); if (s) s.style.display = 'none';
  const n = [...document.querySelectorAll('.boas-vindas p')].find((x) => /matérias em/.test(x.textContent)); if (n) n.textContent = 'Escolha uma e bora estudar!';
});
await p.goto('https://apostilacerta.com/materias'); await p.waitForSelector('.tile-materia'); await semFixo(p); await foto(p, 'materias', true);
await p.goto(`https://apostilacerta.com/materias/${materias[0].id}`); await p.waitForSelector('.aula'); await semFixo(p); await foto(p, 'aula', true);
await p.click('.aula .botao'); await p.waitForSelector('.questao .alt:visible'); await foto(p, 'questao', true);
const caixas = await p.$$eval('.questao .alt', (l) => l.filter((x) => x.offsetParent).map((x) => { const b = x.getBoundingClientRect(); return [b.x, b.y + scrollY, b.width, b.height]; }));
await p.click('.questao .alt:visible >> nth=1'); await p.waitForSelector('.feedback:visible'); await foto(p, 'resposta', true);
const c = await abre({ width: 1280, height: 800 }, 1.5);
await c.goto('https://apostilacerta.com/materias'); await c.waitForSelector('.tile-materia'); await semFixo(c); await foto(c, 'computador');
await c.goto(`https://apostilacerta.com/materias/${materias[0].id}`); await c.waitForSelector('.aula'); await foto(c, 'computador-aula');
fs.writeFileSync(path.join(saida, 'caixas.json'), JSON.stringify(caixas));
console.log(caixas);
await nav.close();
