/**
 * D46: foco no cargo. Uma unidade de Saúde (nível superior) com temas de médico, veterinário e
 * dentista, como na produção: o médico só vê os temas e as questões das provas de médico, e quem
 * não tem questões suficientes da profissão fica com a área inteira, como antes.
 */
import { randomUUID } from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import {
  devolverRevisoesDoFoco,
  relatorioFoco,
  retirarRevisoesForaDoFoco,
} from '../src/servicos/focoCli.js';
import { calcularTrilha } from '../src/servicos/trilha.js';
import { criarAmbienteTeste, type Aluno, type AmbienteTeste } from '../src/teste/index.js';
import { candidatasDoAssunto, revisoesVencidas } from '../src/servicos/estudo.js';
import { focoAtualDoAluno, focoVale } from '../src/servicos/foco.js';
import { revisoesPendentes } from '../src/servicos/usuario.js';
import { licaoAtual, responderTudo, usuario } from './ajuda.js';

let t: AmbienteTeste;
const questoesDa = {
  medico: [] as string[],
  vet: [] as string[],
  dentista: [] as string[],
  fono: [] as string[],
};
const secao: Record<string, string> = {};
const assunto: Record<string, string> = {};
const primeiraLicao: Record<string, string> = {};
let unidadeId: string;
let desafioId: string;

type Prof = keyof typeof questoesDa;
// Questões de cada prova por tema. O desafio mora na última seção (Odontologia), como na produção.
const TEMAS: [string, Partial<Record<Prof, number>>][] = [
  ['SUS', { medico: 9, vet: 6 }],
  ['Medicina veterinária', { vet: 8 }],
  ['Clínica médica', { medico: 9 }],
  ['Pediatria', { medico: 9 }],
  // Todas as questões de fono num tema só, como na produção.
  ['Fonoaudiologia', { fono: 26 }],
  ['Odontologia clínica', { dentista: 6 }],
];
const alternativas = ['A', 'B', 'C', 'D', 'E'].map((letra) => ({ letra, texto: `Opção ${letra}` }));

beforeAll(async () => {
  t = await criarAmbienteTeste();
  const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.ativo, true));
  const [esp] = await t.db
    .select()
    .from(schema.disciplinas)
    .where(eq(schema.disciplinas.slug, 'especificos'));
  const [u] = await t.db
    .insert(schema.unidades)
    .values({
      concursoId: c!.id,
      area: 'saude_superior',
      ordem: 50,
      titulo: 'Específicos: Saúde (nível superior)',
      disciplinaId: esp!.id,
    })
    .returning();
  unidadeId = u!.id;
  // Cargos sem genérico no seed: poucas questões da profissão, e todas num tema só.
  await t.db.insert(schema.cargos).values([
    { concursoId: c!.id, nome: 'Médico Veterinário', area: 'saude_superior' },
    { concursoId: c!.id, nome: 'Fonoaudiólogo', area: 'saude_superior' },
    { concursoId: c!.id, nome: 'Médico Clínico Geral 40h', area: 'saude_superior' },
  ]);
  const prova = async (cargo: string) =>
    (
      await t.db
        .insert(schema.provasOrigem)
        .values({ orgao: `Prefeitura de ${cargo}`, ano: 2025, cargo })
        .returning()
    )[0]!.id;
  const provas: Record<Prof, string> = {
    medico: await prova('Médico Clínico Geral'),
    vet: await prova('Médico Veterinário'),
    dentista: await prova('Cirurgião Dentista'),
    fono: await prova('Fonoaudiólogo'),
  };
  let numero = 0;
  for (const [i, [nome, qtd]] of TEMAS.entries()) {
    const [a] = await t.db
      .insert(schema.assuntos)
      .values({ disciplinaId: esp!.id, nome, slug: `d46-${i}` })
      .returning();
    assunto[nome] = a!.id;
    const [s] = await t.db
      .insert(schema.secoes)
      .values({ unidadeId, ordem: i + 1, titulo: nome, assuntoId: a!.id })
      .returning();
    secao[nome] = s!.id;
    const [l] = await t.db.insert(schema.licoes).values({ secaoId: s!.id, ordem: 1 }).returning();
    primeiraLicao[nome] = l!.id;
    await t.db.insert(schema.licoes).values({ secaoId: s!.id, ordem: 2, tipo: 'bau' });
    for (const [prof, n] of Object.entries(qtd) as [Prof, number][]) {
      for (let k = 0; k < n; k++) {
        const [q] = await t.db
          .insert(schema.questoes)
          .values({
            origem: 'fau_real',
            provaOrigemId: provas[prof],
            numeroOrigem: ++numero,
            disciplinaId: esp!.id,
            assuntoId: a!.id,
            areas: ['saude_superior'],
            enunciado: `${nome}: questão ${k + 1} da prova de ${prof}`,
            alternativas: alternativas as never,
            gabarito: 'A',
            status: 'publicada',
            publicadoEm: t.relogio.agora(),
          })
          .returning();
        questoesDa[prof].push(q!.id);
      }
    }
  }
  const [d] = await t.db
    .insert(schema.licoes)
    .values({ secaoId: secao['Odontologia clínica']!, ordem: 3, tipo: 'desafio', tamanho: 10 })
    .returning();
  desafioId = d!.id;
}, 120_000);
afterAll(() => t.fechar());

type TrilhaJson = {
  atual: { licaoId: string } | null;
  unidades: { id: string; secoes: { titulo: string; licoes: { id: string; tipo: string }[] }[] }[];
};
const trilha = async (a: Aluno) =>
  (await t.chamar('trilha', { cookie: a.cookie })).json() as TrilhaJson;
// A unidade volta em vários trechos da trilha (D65): junta as seções de todos.
const unidadeSaude = (tr: TrilhaJson) => {
  const us = tr.unidades.filter((u) => u.id === unidadeId);
  return us.length ? { ...us[0]!, secoes: us.flatMap((u) => u.secoes) } : undefined;
};

/** Conclui (direto no banco) todas as lições da trilha antes de `licaoId`. */
async function concluirAte(a: Aluno, licaoId: string, semFoco = false) {
  const tr = (await calcularTrilha(t.db, await usuario(t, a.id), { semFoco }))!;
  const i = tr.ordem.indexOf(licaoId);
  expect(i, 'lição fora da trilha').toBeGreaterThan(0);
  const agora = t.relogio.agora();
  await t.db
    .insert(schema.progressoLicoes)
    .values(
      tr.ordem.slice(0, i).map((id) => ({
        usuarioId: a.id,
        licaoId: id,
        vezes: 1,
        concluidaEm: agora,
        atualizadoEm: agora,
      })),
    )
    .onConflictDoNothing();
}

const soDa = (prof: Prof, ids: string[]) => {
  expect(ids.length).toBeGreaterThan(0);
  for (const id of ids) expect(questoesDa[prof]).toContain(id);
};
const soDoMedico = (ids: string[]) => soDa('medico', ids);

/** Cria o simulado do cargo e devolve as questões dele que são da unidade de saúde. */
async function especificasDoSimulado(a: Aluno, cargo: string) {
  const [k] = await t.db.select().from(schema.cargos).where(eq(schema.cargos.nome, cargo));
  const r = await t.chamar('simuladoCriar', { cookie: a.cookie, corpo: { cargoId: k!.id } });
  expect(r.statusCode, r.body).toBe(200);
  const [s] = await t.db
    .select()
    .from(schema.simulados)
    .where(eq(schema.simulados.usuarioId, a.id));
  const daSaude = new Set(Object.values(questoesDa).flat());
  return s!.questoes.filter((q) => daSaude.has(q));
}

describe('foco no cargo (D46)', () => {
  it('a trilha do médico só tem os temas das provas de médico, e o desafio vai para a última seção que ficou', async () => {
    const a = await t.alunoPago({}, 'Médico');
    const esp = unidadeSaude(await trilha(a))!;
    expect(esp.secoes.map((s) => s.titulo)).toEqual(['SUS', 'Clínica médica', 'Pediatria']);
    expect(esp.secoes.at(-1)!.licoes.map((l) => l.tipo)).toEqual(['normal', 'bau', 'desafio']);
    expect(esp.secoes.at(-1)!.licoes.at(-1)!.id).toBe(desafioId);
    // As unidades comuns continuam iguais.
    const semFoco = (await calcularTrilha(t.db, await usuario(t, a.id), { semFoco: true }))!;
    const comuns = semFoco.estrutura.unidades
      .filter((x) => x.unidade.area === null)
      .map((x) => x.unidade.id);
    for (const id of comuns) expect((await trilha(a)).unidades.some((u) => u.id === id)).toBe(true);
  });

  it('lição, desafio e treino do médico só usam questões das provas de médico, mesmo num tema com veterinária', async () => {
    const a = await t.alunoPago({}, 'Médico');
    await concluirAte(a, primeiraLicao['SUS']!);
    const id = await licaoAtual(t, a.cookie);
    expect(id).toBe(primeiraLicao['SUS']);
    const licao = (await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id } })).json();
    soDoMedico(licao.questoes.map((q: { id: string }) => q.id));

    const treino = await t.chamar('reforcoIniciar', {
      cookie: a.cookie,
      corpo: { assuntoId: assunto['SUS'] },
    });
    expect(treino.statusCode, treino.body).toBe(200);
    soDoMedico(treino.json().questoes.map((q: { id: string }) => q.id));

    const b = await t.alunoPago({}, 'Médico');
    await concluirAte(b, desafioId);
    expect((await trilha(b)).atual?.licaoId).toBe(desafioId);
    const desafio = (
      await t.chamar('licaoIniciar', { cookie: b.cookie, params: { id: desafioId } })
    ).json();
    expect(desafio.questoes).toHaveLength(10);
    soDoMedico(desafio.questoes.map((q: { id: string }) => q.id));
  });

  it('o simulado do médico tira as específicas só das provas de médico', async () => {
    const especificas = await especificasDoSimulado(await t.alunoPago({}, 'Médico'), 'Médico');
    expect(especificas).toHaveLength(25);
    soDoMedico(especificas);
  });

  it('D64: cargo do edital com as questões num tema só tem a trilha só com ele, sem outras profissões', async () => {
    const a = await t.alunoPago({}, 'Fonoaudiólogo');
    expect(unidadeSaude(await trilha(a))!.secoes.map((s) => s.titulo)).toEqual(['Fonoaudiologia']);
    const especificas = await especificasDoSimulado(a, 'Fonoaudiólogo');
    expect(especificas).toHaveLength(25);
    soDa('fono', especificas);
  });

  it('sem profissão no banco ou com poucas questões dela, fica a área inteira, como antes', async () => {
    const todos = TEMAS.map(([nome]) => nome);
    // Psicólogo: nenhuma prova de psicólogo. Veterinário: 14 questões, menos que o mínimo (20).
    for (const cargo of ['Psicólogo', 'Médico Veterinário']) {
      const a = await t.alunoPago({}, cargo);
      expect(
        unidadeSaude(await trilha(a))!.secoes.map((s) => s.titulo),
        cargo,
      ).toEqual(todos);
    }
  });

  it('offline: o pacote segue o foco, e a lição de um pacote de antes do foco ainda vale no sync', async () => {
    const a = await t.alunoPago({}, 'Médico');
    await concluirAte(a, primeiraLicao['SUS']!);
    const pac = (await t.chamar('offlinePacote', { cookie: a.cookie })).json();
    for (const l of pac.licoes) soDoMedico(l.questoes.map((q: { id: string }) => q.id));

    // Pacote antigo: na trilha da área inteira, a lição de veterinária era a 2ª do pacote.
    const vet = primeiraLicao['Medicina veterinária']!;
    const sessao = randomUUID();
    const agora = t.relogio.agora();
    // As 6 primeiras do veterinário são do SUS; as seguintes, do tema da lição.
    const questoes = questoesDa.vet.slice(6, 11);
    const r = await t.chamar('syncTentativas', {
      cookie: a.cookie,
      corpo: {
        pacoteId: pac.pacoteId,
        sessoes: [
          {
            idCliente: sessao,
            tipo: 'licao',
            licaoId: vet,
            iniciadaEm: agora.toISOString(),
            concluidaEm: agora.toISOString(),
          },
        ],
        tentativas: questoes.map((questaoId) => ({
          idCliente: randomUUID(),
          sessaoIdCliente: sessao,
          questaoId,
          resposta: 'A',
          tempoMs: 3000,
          respondidaEm: agora.toISOString(),
        })),
      },
    });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json().rejeitadas).toEqual([]);
    expect(r.json().aceitas).toHaveLength(5);
    const [p] = await t.db
      .select()
      .from(schema.progressoLicoes)
      .where(
        and(eq(schema.progressoLicoes.usuarioId, a.id), eq(schema.progressoLicoes.licaoId, vet)),
      );
    expect(p?.concluidaEm).not.toBeNull();
  });

  it('foco:cargo: o relatório mostra o foco, e as revisões de outra profissão saem da fila e voltam no desfazer', async () => {
    const a = await t.alunoPago({}, 'Médico');
    await concluirAte(a, primeiraLicao['SUS']!);
    const ini = (
      await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id: primeiraLicao['SUS']! } })
    ).json();
    await responderTudo(
      t,
      a.cookie,
      ini.sessaoId,
      ini.questoes.map((q: { id: string }) => q.id),
      1,
    );
    // Uma revisão de veterinária, como as de quem estudou antes do foco.
    const vencida = new Date(t.relogio.agora().getTime() - 60_000);
    await t.db
      .insert(schema.revisoes)
      .values({ usuarioId: a.id, questaoId: questoesDa.vet[0]!, venceEm: vencida });
    const doMedico = ini.questoes[0].id as string;

    const linha = (await relatorioFoco(t.db)).find((l) => l.aluno === a.id.slice(0, 8))!;
    expect(linha).toMatchObject({
      cargo: 'Médico',
      foco: true,
      temasAntes: TEMAS.length,
      temasDepois: 3,
      revisoesFora: 1,
    });
    expect(linha.profissoes).toEqual(['medicina']);

    const status = async () =>
      new Map(
        (await t.db.select().from(schema.revisoes).where(eq(schema.revisoes.usuarioId, a.id))).map(
          (r) => [r.questaoId, r.status],
        ),
      );
    const r = await retirarRevisoesForaDoFoco(t.db, t.relogio.agora());
    expect(r.revisoes).toBeGreaterThanOrEqual(1);
    expect((await status()).get(questoesDa.vet[0]!)).toBe('dominada');
    expect((await status()).get(doMedico)).toBe('ativa');

    expect((await devolverRevisoesDoFoco(t.db, t.relogio.agora())).revisoes).toBeGreaterThanOrEqual(
      1,
    );
    expect((await status()).get(questoesDa.vet[0]!)).toBe('ativa');
    await expect(devolverRevisoesDoFoco(t.db, t.relogio.agora())).rejects.toThrow(
      'Não há revisões',
    );
  });

  it('D64: a revisão não traz questão de outra profissão nem de especialista', async () => {
    const a = await t.alunoPago({}, 'Médico Clínico Geral 40h');
    const vencida = new Date(t.relogio.agora().getTime() - 60_000);
    const ped = await questaoExtra('Médico Pediatra', assunto['Clínica médica']!);
    const propria = questoesDa.medico[0]!;
    await t.db.insert(schema.revisoes).values(
      [propria, ped, questoesDa.vet[0]!, questoesDa.dentista[0]!].map((questaoId) => ({
        usuarioId: a.id,
        questaoId,
        venceEm: vencida,
      })),
    );
    const agora = t.relogio.agora();
    expect((await revisoesVencidas(t.db, a.id, agora)).map((r) => r.questaoId)).toEqual([propria]);
    expect(await revisoesPendentes(t.db, a.id, agora)).toBe(1);
    const r = await t.chamar('revisaoIniciar', { cookie: a.cookie, corpo: {} });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json().questoes.map((q: { id: string }) => q.id)).toEqual([propria]);
    const pac = (await t.chamar('offlinePacote', { cookie: a.cookie })).json();
    expect(pac.revisao.map((q: { id: string }) => q.id)).toEqual([propria]);

    // A área extra que o aluno escolheu (D36) traz as dela de volta; a própria área não conta.
    await t.db
      .update(schema.questoes)
      .set({ areas: ['saude_superior', 'saude_medio'] })
      .where(eq(schema.questoes.id, questoesDa.dentista[0]!));
    await t.db
      .update(schema.usuarios)
      .set({ areasExtras: ['saude_superior', 'saude_medio'] })
      .where(eq(schema.usuarios.id, a.id));
    expect((await revisoesVencidas(t.db, a.id, agora)).map((r) => r.questaoId).sort()).toEqual(
      [propria, questoesDa.dentista[0]!].sort(),
    );
  });

  it('D64: tema do edital com poucas questões do cargo usa as dos médicos; o comum, as de todos; a ética, nunca', async () => {
    const [esp] = await t.db
      .select()
      .from(schema.disciplinas)
      .where(eq(schema.disciplinas.slug, 'especificos'));
    const tema = async (slug: string) => {
      const [a] = await t.db
        .insert(schema.assuntos)
        .values({ disciplinaId: esp!.id, nome: slug, slug })
        .onConflictDoNothing()
        .returning();
      const id =
        a?.id ??
        (await t.db.select().from(schema.assuntos).where(eq(schema.assuntos.slug, slug)))[0]!.id;
      await t.db
        .insert(schema.secoes)
        .values({ unidadeId, ordem: 90, titulo: slug, assuntoId: id });
      return id;
    };
    const [derma, sus, etica] = [
      await tema('dermatologia'),
      await tema('sus-principios-e-diretrizes'),
      await tema('etica-profissional-saude'),
    ];
    const doDermato: string[] = [];
    for (let i = 0; i < 6; i++) {
      doDermato.push(await questaoExtra('Médico Dermatologista', derma));
      await questaoExtra('Cirurgião Dentista', derma);
      await questaoExtra('Médico Ginecologista', derma);
      await questaoExtra('Enfermeiro', sus);
      await questaoExtra('Enfermeiro', etica);
    }
    const a = await t.alunoPago({}, 'Médico Clínico Geral 40h');
    const u = await usuario(t, a.id);
    const foco = (await focoAtualDoAluno(t.db, u))!;
    expect(foco.assuntos.has(derma)).toBe(true);
    expect(foco.assuntos.has(sus)).toBe(true);
    expect(foco.assuntos.has(etica)).toBe(false);
    const ids = async (assuntoId: string) =>
      (await candidatasDoAssunto(t.db, a.id, assuntoId, 'saude_superior', foco)).map((q) => q.id);
    expect((await ids(derma)).sort()).toEqual(doDermato.sort());
    expect(await ids(sus)).toHaveLength(6);
    expect(await ids(etica)).toEqual([]);
  });

  it('D77: a questão vale para o cargo também pelas outras provas em que caiu (questoes_provas)', async () => {
    const a = await t.alunoPago({}, 'Médico');
    const foco = (await focoAtualDoAluno(t.db, await usuario(t, a.id)))!;
    const ids = async () =>
      (await candidatasDoAssunto(t.db, a.id, assunto['SUS']!, 'saude_superior', foco)).map(
        (q) => q.id,
      );
    const daVet = questoesDa.vet[0]!;
    expect(await ids()).not.toContain(daVet);
    // A mesma questão da prova de veterinário caiu também na prova de médico.
    const [provaMedico] = await t.db
      .select()
      .from(schema.provasOrigem)
      .where(eq(schema.provasOrigem.cargo, 'Médico Clínico Geral'));
    await t.db
      .insert(schema.questoesProvas)
      .values({ questaoId: daVet, provaOrigemId: provaMedico!.id, numero: 99 });
    try {
      expect(await ids()).toContain(daVet);
      // e o simulado também pode sorteá-la (mas nunca outra de veterinário)
      const doSimulado = await especificasDoSimulado(await t.alunoPago({}, 'Médico'), 'Médico');
      for (const id of doSimulado) expect([...questoesDa.medico, daVet]).toContain(id);
    } finally {
      await t.db.delete(schema.questoesProvas).where(eq(schema.questoesProvas.questaoId, daVet));
    }
  });
});

/** Uma questão publicada de uma prova nova do cargo. */
async function questaoExtra(cargo: string, assuntoId: string): Promise<string> {
  const [p] = await t.db
    .insert(schema.provasOrigem)
    .values({ orgao: `Prefeitura ${randomUUID()}`, ano: 2025, cargo })
    .returning();
  const [a] = await t.db.select().from(schema.assuntos).where(eq(schema.assuntos.id, assuntoId));
  const [q] = await t.db
    .insert(schema.questoes)
    .values({
      origem: 'fau_real',
      provaOrigemId: p!.id,
      numeroOrigem: 1,
      disciplinaId: a!.disciplinaId,
      assuntoId,
      areas: ['saude_superior'],
      enunciado: `Questão da prova de ${cargo}`,
      alternativas: alternativas as never,
      gabarito: 'A',
      status: 'publicada',
      publicadoEm: t.relogio.agora(),
    })
    .returning();
  return q!.id;
}

describe('D105: quando o foco vale', () => {
  it('sem a lista do edital, pede 3 temas, ou 200 questões em um ou dois', () => {
    expect(focoVale(3, 20, false)).toBe(true);
    expect(focoVale(2, 199, false)).toBe(false);
    expect(focoVale(2, 200, false)).toBe(true);
    expect(focoVale(0, 0, false)).toBe(false);
  });
  it('com a lista do edital, um tema basta; menos de 20 questões nunca', () => {
    expect(focoVale(1, 20, true)).toBe(true);
    expect(focoVale(1, 19, true)).toBe(false);
  });
});
