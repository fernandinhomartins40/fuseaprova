/**
 * Intensivão I3: GET /intensivo/hoje e POST /intensivo/iniciar com a sessão `intensivo`.
 * A prova é em 21/02/2027 (domingo): a janela vai de 22/01 a 20/02, leve de 17 a 19/02, véspera 20/02.
 */
import { and, eq, inArray } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { criarAmbienteTeste, type Aluno, type AmbienteTeste } from '../src/teste/index.js';
import { responderTudo, usuario } from './ajuda.js';

let t: AmbienteTeste;
let concursoId: string;
const medico: string[] = [];
const vet: string[] = [];
const outraBanca: string[] = [];
const alternativas = ['A', 'B', 'C', 'D', 'E'].map((letra) => ({ letra, texto: `Opção ${letra}` }));

const em = (dia: string, hora = '10:00') => new Date(`${dia}T${hora}:00-03:00`);
const NORMAL = '2027-02-02'; // terça, 19 dias para a prova

beforeAll(async () => {
  t = await criarAmbienteTeste({ inicio: em(NORMAL).toISOString() });
  const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.ativo, true));
  concursoId = c!.id;
  await t.db.update(schema.concursos).set({ dataProva: '2027-02-21' }).where(eq(schema.concursos.id, concursoId));
  const [esp] = await t.db.select().from(schema.disciplinas).where(eq(schema.disciplinas.slug, 'especificos'));
  const [port] = await t.db.select().from(schema.disciplinas).where(eq(schema.disciplinas.slug, 'portugues'));

  // Saúde superior com provas de médico e de veterinário (o padrão de foco-cargo.test.ts).
  const [u] = await t.db
    .insert(schema.unidades)
    .values({ concursoId, area: 'saude_superior', ordem: 50, titulo: 'Específicos: Saúde', disciplinaId: esp!.id })
    .returning();
  const prova = async (cargo: string, banca?: string) =>
    (await t.db.insert(schema.provasOrigem).values({ orgao: `Prefeitura ${cargo}`, ano: 2025, cargo, ...(banca ? { banca } : {}) }).returning())[0]!.id;
  const pMedico = await prova('Médico Clínico Geral');
  const pVet = await prova('Médico Veterinário');
  let numero = 0;
  const temas: [string, number, number][] = [
    ['SUS', 9, 6],
    ['Clínica médica', 9, 0],
    ['Pediatria', 9, 0],
    ['Medicina veterinária', 0, 8],
  ];
  for (const [i, [nome, nMed, nVet]] of temas.entries()) {
    const [a] = await t.db.insert(schema.assuntos).values({ disciplinaId: esp!.id, nome, slug: `i3-${i}` }).returning();
    const [s] = await t.db.insert(schema.secoes).values({ unidadeId: u!.id, ordem: i + 1, titulo: nome, assuntoId: a!.id }).returning();
    await t.db.insert(schema.licoes).values({ secaoId: s!.id, ordem: 1 });
    for (const [lista, provaId, n] of [[medico, pMedico, nMed], [vet, pVet, nVet]] as const) {
      for (let k = 0; k < n; k++) {
        const [q] = await t.db
          .insert(schema.questoes)
          .values({
            origem: 'fau_real',
            provaOrigemId: provaId,
            numeroOrigem: ++numero,
            disciplinaId: esp!.id,
            assuntoId: a!.id,
            areas: ['saude_superior'],
            enunciado: `${nome}: questão ${k + 1}`,
            alternativas: alternativas as never,
            gabarito: 'A',
            dicaBolso: k % 2 ? 'Dica de bolso' : null,
            status: 'publicada',
            publicadoEm: t.relogio.agora(),
          })
          .returning();
        lista.push(q!.id);
      }
    }
  }

  // Questões de outra banca em todos os temas de Português da trilha: não podem aparecer em Palmital (D58).
  const pOutra = await prova('Agente Administrativo', 'Banca Qualquer');
  const assuntosPort = await t.db
    .selectDistinct({ id: schema.secoes.assuntoId })
    .from(schema.secoes)
    .innerJoin(schema.unidades, eq(schema.unidades.id, schema.secoes.unidadeId))
    .where(and(eq(schema.unidades.concursoId, concursoId), eq(schema.unidades.disciplinaId, port!.id)));
  for (const a of assuntosPort) {
    for (let k = 0; k < 5; k++) {
      const [q] = await t.db
        .insert(schema.questoes)
        .values({
          origem: 'fau_real',
          provaOrigemId: pOutra,
          numeroOrigem: ++numero,
          disciplinaId: port!.id,
          assuntoId: a.id,
          enunciado: `Outra banca ${k}`,
          alternativas: alternativas as never,
          gabarito: 'A',
          status: 'publicada',
          publicadoEm: t.relogio.agora(),
        })
        .returning();
      outraBanca.push(q!.id);
    }
  }
}, 120_000);
afterAll(() => t.fechar());

type Hoje = {
  fase: string;
  meta: number;
  blocos: { tipo: string; feito: number; total: number }[];
  mapa: { treinados: number; total: number; faltam: { assuntoId: string }[] };
  calendario: { dia: string; fechado: boolean }[];
  falaCapi: string;
  checklist: { texto: string }[];
};
const hoje = async (a: Aluno) => {
  const r = await t.chamar('intensivoHoje', { cookie: a.cookie });
  return { status: r.statusCode, corpo: r.json() as Hoje };
};
const iniciar = (a: Aluno, bloco: string) => t.chamar('intensivoIniciar', { cookie: a.cookie, corpo: { bloco } });

/** Inicia, responde (errando `erros`) e conclui um bloco. */
async function fazerBloco(a: Aluno, bloco: string, erros = 0) {
  const ini = await iniciar(a, bloco);
  expect(ini.statusCode, ini.body).toBe(200);
  const s = ini.json();
  const ids = s.questoes.map((q: { id: string }) => q.id) as string[];
  await responderTudo(t, a.cookie, s.sessaoId, ids, erros);
  const fim = await t.chamar('sessaoConcluir', { cookie: a.cookie, params: { id: s.sessaoId } });
  expect(fim.statusCode, fim.body).toBe(200);
  return { inicio: s, ids, fim: fim.json() };
}

const noDia = (dia: string, hora?: string) => t.relogio.definir(em(dia, hora));

describe('intensivão: janela e acesso', () => {
  it('a janela abre e fecha pela data da prova', async () => {
    const a = await t.alunoPago();
    noDia('2027-01-21');
    expect((await hoje(a)).status).toBe(404);
    expect((await iniciar(a, 'base')).statusCode).toBe(404);
    noDia('2027-01-22');
    const h = await hoje(a);
    expect(h.status).toBe(200);
    expect(h.corpo.fase).toBe('normal');
    expect(h.corpo.calendario).toHaveLength(30);
    expect(h.corpo.calendario[0]!.dia).toBe('2027-01-22');
    expect(h.corpo.calendario.at(-1)!.dia).toBe('2027-02-20');
    noDia('2027-02-21');
    expect((await hoje(a)).corpo.fase).toBe('prova');
    noDia('2027-02-22');
    const depois = await t.chamar('intensivoHoje', { cookie: a.cookie });
    expect(depois.statusCode).toBe(404);
    expect(depois.json()).toEqual({ erro: 'O Intensivão ainda não começou.', codigo: 'nao_encontrado' });
    noDia(NORMAL);
  });

  it('desligado pelo concurso: 404', async () => {
    const a = await t.alunoPago();
    await t.db.update(schema.concursos).set({ intensivoLigado: false }).where(eq(schema.concursos.id, concursoId));
    expect((await hoje(a)).status).toBe(404);
    expect((await iniciar(a, 'base')).statusCode).toBe(404);
    await t.db.update(schema.concursos).set({ intensivoLigado: true }).where(eq(schema.concursos.id, concursoId));
    expect((await hoje(a)).status).toBe(200);
  });

  it('sem pagamento: 402', async () => {
    const a = await t.cadastrar();
    expect((await hoje(a)).status).toBe(402);
    expect((await iniciar(a, 'base')).statusCode).toBe(402);
  });
});

describe('intensivão: plano e sessão', () => {
  it('dia normal: os quatro blocos, a meta entre 30 e 80 e o mapa do edital', async () => {
    const a = await t.alunoPago();
    const h = (await hoje(a)).corpo;
    expect(h.blocos.map((b) => b.tipo)).toEqual(['especificos', 'base', 'relampago']);
    expect(h.meta).toBeGreaterThanOrEqual(30);
    expect(h.meta).toBeLessThanOrEqual(80);
    expect(h.mapa.treinados).toBe(0);
    expect(h.mapa.total).toBeGreaterThan(0);
    expect(h.mapa.faltam).toHaveLength(h.mapa.total);
    expect(h.checklist).toEqual([]);
  });

  it('não mexe em vidas, gemas nem na trilha; o erro vai para a revisão; o bloco fica marcado e o dia fecha', async () => {
    const a = await t.alunoPago();
    const antes = await usuario(t, a.id);
    const atual = (await t.chamar('trilha', { cookie: a.cookie })).json().atual.licaoId;

    const base = await fazerBloco(a, 'base', 2);
    expect(base.inicio.tipo).toBe('intensivo');
    expect(base.inicio.gastaVidas).toBe(false);
    expect(base.fim.tipo).toBe('intensivo');
    expect(base.fim.xpGanho).toBe((base.ids.length - 2) * 10);
    const depois = await usuario(t, a.id);
    expect(depois.vidas).toBe(antes.vidas);
    expect(depois.gemas).toBe(antes.gemas);
    expect((await t.chamar('trilha', { cookie: a.cookie })).json().atual.licaoId).toBe(atual);
    expect(await t.db.select().from(schema.progressoLicoes).where(eq(schema.progressoLicoes.usuarioId, a.id))).toEqual([]);
    expect(depois.ofensiva).toBe(1);

    const revs = await t.db
      .select()
      .from(schema.revisoes)
      .where(and(eq(schema.revisoes.usuarioId, a.id), inArray(schema.revisoes.questaoId, base.ids.slice(0, 2))));
    expect(revs).toHaveLength(2);
    expect(revs.every((r) => r.status === 'ativa')).toBe(true);

    let h = (await hoje(a)).corpo;
    expect(h.blocos.find((b) => b.tipo === 'base')).toMatchObject({ feito: base.ids.length, total: base.ids.length });
    // Com erro na fila, o bloco de erros entra no dia.
    expect(h.blocos.map((b) => b.tipo)).toEqual(['especificos', 'base', 'erros', 'relampago']);
    expect(h.mapa.treinados).toBeGreaterThan(0);

    await fazerBloco(a, 'especificos');
    await fazerBloco(a, 'relampago');
    let [dia] = await t.db.select().from(schema.intensivoDias).where(eq(schema.intensivoDias.usuarioId, a.id));
    expect(dia!.fechadoEm).toBeNull();
    const erros = await fazerBloco(a, 'erros');
    expect(erros.ids.sort()).toEqual(base.ids.slice(0, 2).sort());
    [dia] = await t.db.select().from(schema.intensivoDias).where(eq(schema.intensivoDias.usuarioId, a.id));
    expect(dia!.dia).toBe(NORMAL);
    expect(new Set(dia!.blocosFeitos)).toEqual(new Set(['base', 'especificos', 'relampago', 'erros']));
    expect(dia!.fechadoEm).not.toBeNull();
    h = (await hoje(a)).corpo;
    expect(h.blocos.every((b) => b.feito === b.total)).toBe(true);
    expect(h.calendario.find((c) => c.dia === NORMAL)!.fechado).toBe(true);
    expect(h.calendario.filter((c) => c.fechado)).toHaveLength(1);
  });

  it('nada de questão de outra banca em Palmital', async () => {
    expect(outraBanca.length).toBeGreaterThan(0);
    const a = await t.alunoPago();
    for (let i = 0; i < 3; i++) {
      const r = await iniciar(a, 'base');
      expect(r.statusCode, r.body).toBe(200);
      const ids = r.json().questoes.map((q: { id: string }) => q.id) as string[];
      expect(ids.length).toBeGreaterThan(0);
      for (const id of ids) expect(outraBanca).not.toContain(id);
    }
  });

  it('só questões do foco do cargo (médico não vê veterinária), nos específicos, nos erros e no relâmpago', async () => {
    const a = await t.alunoPago({}, 'Médico');
    const h = (await hoje(a)).corpo;
    expect(h.blocos[0]!.tipo).toBe('especificos');
    const esp = await iniciar(a, 'especificos');
    expect(esp.statusCode, esp.body).toBe(200);
    const ids = esp.json().questoes.map((q: { id: string }) => q.id) as string[];
    expect(ids.length).toBe(15);
    for (const id of ids) expect(medico).toContain(id);
    // Revisões antigas de veterinária (antes do foco) não voltam (D64).
    const vence = new Date(t.relogio.agora().getTime() - 86_400_000);
    await t.db.insert(schema.revisoes).values([
      ...vet.slice(0, 3).map((questaoId) => ({ usuarioId: a.id, questaoId, venceEm: vence })),
      { usuarioId: a.id, questaoId: medico[0]!, venceEm: vence },
    ]);
    const err = await iniciar(a, 'erros');
    expect(err.statusCode, err.body).toBe(200);
    expect(err.json().questoes.map((q: { id: string }) => q.id)).toEqual([medico[0]]);
    const rel = await iniciar(a, 'relampago');
    expect(rel.statusCode, rel.body).toBe(200);
    for (const q of rel.json().questoes as { id: string }[]) expect(vet).not.toContain(q.id);
  });
});

describe('intensivão: fases', () => {
  it('domingo: o simulado aponta para a aba Simulados, sem criar sessão', async () => {
    const a = await t.alunoPago();
    noDia('2027-02-07');
    const h = (await hoje(a)).corpo;
    expect(h.blocos.map((b) => b.tipo)).toEqual(['simulado']);
    expect(h.blocos[0]).toMatchObject({ feito: 0, total: 1 });
    const r = await iniciar(a, 'simulado');
    expect(r.statusCode).toBe(409);
    expect((await iniciar(a, 'base')).statusCode).toBe(409);
    noDia(NORMAL);
  });

  it('fase leve só aceita relâmpago e erros', async () => {
    const a = await t.alunoPago();
    noDia('2027-02-18');
    const h = (await hoje(a)).corpo;
    expect(h.fase).toBe('leve');
    for (const b of h.blocos) expect(['relampago', 'erros']).toContain(b.tipo);
    for (const bloco of ['especificos', 'base', 'simulado']) {
      const r = await iniciar(a, bloco);
      expect(r.statusCode).toBe(409);
      expect(r.json()).toEqual({ erro: 'Na reta final, só valem a revisão relâmpago e os erros.', codigo: 'conflito' });
    }
    expect((await iniciar(a, 'relampago')).statusCode).toBe(200);
    noDia(NORMAL);
  });

  it('véspera: sem blocos, com o checklist da prova', async () => {
    const a = await t.alunoPago();
    noDia('2027-02-20');
    const h = (await hoje(a)).corpo;
    expect(h.fase).toBe('vespera');
    expect(h.blocos).toEqual([]);
    expect(h.checklist.map((c) => c.texto)).toEqual([
      'Documento oficial com foto',
      'Caneta azul ou preta',
      'Conferir o local da prova no edital de ensalamento',
      'Chegar cedo, antes de os portões fecharem',
    ]);
    const r = await iniciar(a, 'relampago');
    expect(r.statusCode).toBe(409);
    expect(r.json().erro).toContain('checklist');
    noDia(NORMAL);
  });
});
