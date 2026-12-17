import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { and, eq } from 'drizzle-orm';
import * as s from '../schema/index.js';
import { criarBancoTeste, type BancoTeste } from '../teste.js';
import { idFixo } from '../seed/ids.js';
import {
  aplicarPacote,
  bancaEhFau,
  FORMATO_PACOTE,
  statusProvaNova,
  validarPacote,
  type PacoteConteudo,
  type QuestaoPacote,
} from './pacote.js';

const URL =
  'https://www.pciconcursos.com.br/provas/download/agente-administrativo-teste-pr-fau-unicentro-2025';

function questao(numero: number, extra: Partial<QuestaoPacote> = {}): QuestaoPacote {
  return {
    prova: URL,
    numero,
    disciplina: 'portugues',
    assunto: 'ortografia',
    areas: [],
    dificuldade: 2,
    textoApoio: null,
    enunciado: `Enunciado ${numero}`,
    alternativas: (['A', 'B', 'C', 'D', 'E'] as const).map((letra) => ({
      letra,
      texto: `Alt ${letra}`,
    })),
    gabarito: 'B',
    status: 'publicada',
    dica: 'Dica.',
    explicacao: 'Explicação.',
    dicaBolso: 'Bolso.',
    ...extra,
  };
}

function pacote(questoes: QuestaoPacote[]): PacoteConteudo {
  return {
    formato: FORMATO_PACOTE,
    assuntos: [
      {
        disciplina: 'portugues',
        slug: 'ortografia',
        nome: 'Ortografia',
        dicaTitulo: 'Grafia',
        dicaTexto: 'Texto.',
        dicaExemplo: 'Ex.',
      },
      { disciplina: 'especificos', slug: 'atos-administrativos', nome: 'Atos administrativos' },
    ],
    provas: [{ url: URL, cargo: 'Agente Administrativo', ano: 2025, orgao: 'Pref. Teste/PR' }],
    questoes,
  };
}

let banco: BancoTeste;
beforeAll(async () => {
  banco = await criarBancoTeste({ seed: { semCatalogo: true, semExemplos: true } });
});
afterAll(async () => {
  await banco?.fechar();
});

describe('validarPacote', () => {
  it('aceita um pacote certo e aponta os problemas de um errado', () => {
    expect(validarPacote(pacote([questao(1)]))).toEqual([]);
    expect(validarPacote({ formato: 'x' })[0]).toMatch(/formato/);
    const erros = validarPacote(
      pacote([
        questao(1, { dica: null }),
        questao(1),
        questao(2, { assunto: 'inexistente' }),
        questao(3, { disciplina: 'especificos', assunto: 'atos-administrativos', areas: [] }),
        questao(4, { gabarito: null }),
        questao(5, { status: 'anulada', gabarito: null, dica: null }),
      ]),
    );
    expect(erros.join('\n')).toMatch(/#1: publicada sem dica/);
    expect(erros.join('\n')).toMatch(/#1: repetida/);
    expect(erros.join('\n')).toMatch(/#2: assunto portugues:inexistente/);
    expect(erros.join('\n')).toMatch(/#3: específica sem área/);
    expect(erros.join('\n')).toMatch(/#4: sem gabarito/);
    expect(erros.join('\n')).not.toMatch(/#5/);
  });

  it('D63: aceita certo/errado e 4 alternativas; recusa ordem errada e gabarito fora', () => {
    const ce = [
      { letra: 'A' as const, texto: 'Certo' },
      { letra: 'B' as const, texto: 'Errado' },
    ];
    const erros = validarPacote(
      pacote([
        questao(1, { alternativas: ce, gabarito: 'B' }),
        questao(2, { alternativas: questao(2).alternativas.slice(0, 4), gabarito: 'D' }),
        questao(3, { alternativas: ce, gabarito: 'C' }),
        questao(4, { alternativas: [...ce].reverse() }),
        questao(5, { alternativas: ce.slice(0, 1), gabarito: 'A' }),
      ]),
    ).join('\n');
    expect(erros).not.toMatch(/#1|#2/);
    expect(erros).toMatch(/#3: sem gabarito/);
    expect(erros).toMatch(/#4: alternativas/);
    expect(erros).toMatch(/#5: alternativas/);
  });
});

describe('aplicarPacote', () => {
  const lista = [
    ...[1, 2, 3, 4, 5].map((n) => questao(n)),
    questao(6, { status: 'revisao' }),
    questao(7, { status: 'anulada', gabarito: null }),
    ...[16, 17, 18, 19, 20].map((n) =>
      questao(n, {
        disciplina: 'especificos',
        assunto: 'atos-administrativos',
        areas: ['administrativo'],
      }),
    ),
  ];

  it('grava as questões oficiais e monta a trilha só com o que está publicado', async () => {
    const r = await aplicarPacote(banco.db, pacote(lista));
    expect(r.questoes).toEqual({ publicada: 10, revisao: 1, rascunho: 0, anulada: 1 });
    expect(r.unidades).toBe(2);
    expect(r.secoes).toBe(2);
    // 2 seções × (3 lições + baú) + 2 desafios
    expect(r.licoes).toBe(10);

    const qs = await banco.db.select().from(s.questoes).where(eq(s.questoes.origem, 'fau_real'));
    expect(qs).toHaveLength(12);
    const anulada = qs.find((q) => q.numeroOrigem === 7)!;
    expect(anulada.status).toBe('anulada');
    expect(anulada.anuladaMotivo).toMatch(/banca/);
    expect(qs.every((q) => q.provaOrigemId === qs[0]!.provaOrigemId)).toBe(true);

    const [prova] = await banco.db
      .select()
      .from(s.provasOrigem)
      .where(eq(s.provasOrigem.id, qs[0]!.provaOrigemId!));
    expect(prova).toMatchObject({
      cargo: 'Agente Administrativo',
      ano: 2025,
      orgao: 'Pref. Teste',
      uf: 'PR',
      status: 'ativa',
    });

    const us = await banco.db.select().from(s.unidades);
    expect(us.map((u) => [u.titulo, u.area]).sort()).toEqual([
      ['Específicos: Administrativo', 'administrativo'],
      ['Língua Portuguesa', null],
    ]);
    const desafios = await banco.db.select().from(s.licoes).where(eq(s.licoes.tipo, 'desafio'));
    expect(desafios.map((d) => d.tamanho)).toEqual([10, 10]);
    const [a] = await banco.db.select().from(s.assuntos).where(eq(s.assuntos.slug, 'ortografia'));
    expect(a!.dicaTitulo).toBe('Grafia');
  });

  it('aplicar de novo atualiza sem duplicar e mantém a retirada do admin', async () => {
    const [q1] = await banco.db
      .select()
      .from(s.questoes)
      .where(and(eq(s.questoes.origem, 'fau_real'), eq(s.questoes.numeroOrigem, 1)));
    await banco.db.update(s.questoes).set({ status: 'retirada' }).where(eq(s.questoes.id, q1!.id));
    const [antes] = await banco.db.select().from(s.concursos);

    const r = await aplicarPacote(
      banco.db,
      pacote(lista.map((q) => (q.numero === 2 ? { ...q, explicacao: 'Nova.' } : q))),
    );
    expect(r.retiradasMantidas).toBe(1);
    expect(r.versaoConteudo).toBe(antes!.versaoConteudo + 1);
    const qs = await banco.db.select().from(s.questoes).where(eq(s.questoes.origem, 'fau_real'));
    expect(qs).toHaveLength(12);
    expect(qs.find((q) => q.numeroOrigem === 1)!.status).toBe('retirada');
    expect(qs.find((q) => q.numeroOrigem === 2)!.explicacao).toBe('Nova.');
    expect(await banco.db.select().from(s.secoes)).toHaveLength(2);
    expect(await banco.db.select().from(s.licoes)).toHaveLength(10);
  });

  it('seção nova entra no fim e o desafio passa para a última seção', async () => {
    const mais = pacote([
      ...lista,
      ...[21, 22, 23, 24, 25].map((n) => questao(n, { assunto: 'crase' })),
    ]);
    mais.assuntos.push({ disciplina: 'portugues', slug: 'crase', nome: 'Crase' });
    await aplicarPacote(banco.db, mais);
    const unidadeId = idFixo(`trilha:portugues:${idFixo('concurso:palmital-pr-2026')}`);
    const secs = (
      await banco.db.select().from(s.secoes).where(eq(s.secoes.unidadeId, unidadeId))
    ).sort((a, b) => a.ordem - b.ordem);
    expect(secs.map((x) => x.titulo)).toEqual(['Ortografia', 'Crase']);
    const [desafio] = await banco.db
      .select()
      .from(s.licoes)
      .where(eq(s.licoes.id, idFixo(`desafio:${unidadeId}`)));
    expect(desafio!.secaoId).toBe(secs[1]!.id);
  });

  it('recusa pacote inválido sem gravar nada', async () => {
    await expect(aplicarPacote(banco.db, pacote([questao(1, { gabarito: null })]))).rejects.toThrow(
      /inválido/,
    );
  });
});

describe('quarentena (D57)', () => {
  const URL_OUTRA = 'https://acervo.exemplo/provas/outra-banca-2024';
  const pacoteOutra = (statusQuestao: QuestaoPacote['status'] = 'publicada'): PacoteConteudo => ({
    formato: FORMATO_PACOTE,
    assuntos: [{ disciplina: 'portugues', slug: 'regencia', nome: 'Regência' }],
    provas: [
      {
        url: URL_OUTRA,
        cargo: 'Auxiliar Administrativo',
        ano: 2024,
        orgao: 'Pref. Outra/PR',
        banca: 'Instituto Exemplo',
      },
    ],
    questoes: [1, 2, 3, 4, 5, 6].map((n) =>
      questao(n, { prova: URL_OUTRA, assunto: 'regencia', status: statusQuestao }),
    ),
  });

  it('sabe quem é a FAU e com que status a prova nova entra', () => {
    expect(bancaEhFau(undefined)).toBe(true);
    expect(bancaEhFau('FAU-Unicentro')).toBe(true);
    expect(bancaEhFau('fau')).toBe(true);
    expect(bancaEhFau('Instituto Mais')).toBe(false);
    expect(bancaEhFau('Faurgs')).toBe(false);
    expect(statusProvaNova(undefined)).toBe('ativa');
    expect(statusProvaNova('Instituto Mais')).toBe('quarentena');
    expect(statusProvaNova('FAU', 'quarentena')).toBe('quarentena');
    expect(statusProvaNova('Instituto Mais', 'ativa')).toBe('ativa');
    expect(statusProvaNova('FAU', undefined, 'quest')).toBe('quarentena');
    expect(statusProvaNova('FAU', 'ativa', 'quest')).toBe('ativa');
  });

  it('recusa banca vazia', () => {
    const p = pacoteOutra();
    p.provas[0]!.banca = '  ';
    expect(validarPacote(p).join('\n')).toMatch(/banca vazia/);
  });

  it('prova de outra banca entra em quarentena e não cria seção na trilha', async () => {
    const secoesAntes = await banco.db.select().from(s.secoes);
    const licoesAntes = await banco.db.select().from(s.licoes);
    const r = await aplicarPacote(banco.db, pacoteOutra());
    expect(r.questoes.publicada).toBe(6);
    const [prova] = await banco.db
      .select()
      .from(s.provasOrigem)
      .where(eq(s.provasOrigem.urlPagina, URL_OUTRA));
    expect(prova).toMatchObject({ banca: 'Instituto Exemplo', status: 'quarentena' });
    expect((await banco.db.select().from(s.secoes)).map((x) => x.id).sort()).toEqual(
      secoesAntes.map((x) => x.id).sort(),
    );
    expect(await banco.db.select().from(s.licoes)).toHaveLength(licoesAntes.length);
  });

  it('aplicar de novo não tira a prova da quarentena, nem com --status-prova', async () => {
    await aplicarPacote(banco.db, pacoteOutra(), undefined, { statusProva: 'ativa' });
    const [prova] = await banco.db
      .select()
      .from(s.provasOrigem)
      .where(eq(s.provasOrigem.urlPagina, URL_OUTRA));
    expect(prova!.status).toBe('quarentena');
  });

  it('--status-prova vale para a prova nova', async () => {
    const p = pacoteOutra();
    p.provas[0]!.url = `${URL_OUTRA}-b`;
    p.questoes = p.questoes.map((q) => ({ ...q, prova: `${URL_OUTRA}-b` }));
    await aplicarPacote(banco.db, p, undefined, { statusProva: 'retirada' });
    const [prova] = await banco.db
      .select()
      .from(s.provasOrigem)
      .where(eq(s.provasOrigem.urlPagina, `${URL_OUTRA}-b`));
    expect(prova!.status).toBe('retirada');
    await expect(
      aplicarPacote(banco.db, p, undefined, { statusProva: 'publicada' as never }),
    ).rejects.toThrow(/Status de prova inválido/);
  });

  it('D58: prova ativa de outra banca também não cria seção na trilha de Palmital', async () => {
    const secoesAntes = await banco.db.select().from(s.secoes);
    const p = pacoteOutra();
    p.provas[0]!.url = `${URL_OUTRA}-c`;
    // Assunto que nenhum teste anterior usou: com a outra banca contando, viraria seção.
    p.assuntos = [
      { disciplina: 'portugues', slug: 'assunto-d58-outra-banca', nome: 'Assunto D58' },
    ];
    p.questoes = p.questoes.map((q) => ({
      ...q,
      prova: `${URL_OUTRA}-c`,
      assunto: 'assunto-d58-outra-banca',
      // texto próprio: o mesmo texto da prova da mesma banca seria repetida (D77)
      enunciado: `${q.enunciado} (D58)`,
    }));
    await aplicarPacote(banco.db, p, undefined, { statusProva: 'ativa' });
    const [prova] = await banco.db
      .select()
      .from(s.provasOrigem)
      .where(eq(s.provasOrigem.urlPagina, `${URL_OUTRA}-c`));
    expect(prova!.status).toBe('ativa');
    expect((await banco.db.select().from(s.secoes)).map((x) => x.id).sort()).toEqual(
      secoesAntes.map((x) => x.id).sort(),
    );
  });
});

describe('Quest, várias provas e repetidas (D77)', () => {
  const URL_Q1 = 'quest://prova/1001';
  const URL_Q2 = 'quest://prova/1002';
  const URL_Q3 = 'quest://prova/1003';
  const provaQuest = (url: string, cargo: string) => ({
    url,
    cargo,
    ano: 2023,
    orgao: 'Prefeitura de Exemplo',
    banca: 'Banca Quest Teste',
    fonte: 'quest' as const,
    municipio: 'Exemplo',
    uf: 'SC',
  });
  const qq = (url: string, n: number, extra: Partial<QuestaoPacote> = {}) =>
    questao(n, { prova: url, assunto: 'quest-d77', enunciado: `Quest D77 ${n}`, ...extra });
  const base = (): PacoteConteudo => ({
    formato: FORMATO_PACOTE,
    assuntos: [{ disciplina: 'portugues', slug: 'quest-d77', nome: 'Quest D77' }],
    provas: [provaQuest(URL_Q1, 'Enfermeiro'), provaQuest(URL_Q2, 'Médico')],
    questoes: [qq(URL_Q1, 1, { outrasProvas: [{ prova: URL_Q2, numero: 7 }] }), qq(URL_Q1, 2)],
  });
  const prova = async (url: string) =>
    (await banco.db.select().from(s.provasOrigem).where(eq(s.provasOrigem.urlPagina, url)))[0]!;

  it('valida fonte, UF e as outras provas', () => {
    const p = base();
    p.provas[0]!.fonte = 'xyz' as never;
    p.provas[1]!.uf = 'sc';
    p.questoes[1]!.outrasProvas = [{ prova: 'quest://nao-existe', numero: 1 }];
    const erros = validarPacote(p).join('\n');
    expect(erros).toMatch(/fonte inválida/);
    expect(erros).toMatch(/UF inválida/);
    expect(erros).toMatch(/outra prova quest:\/\/nao-existe/);
  });

  it('questão da Quest publicada pode vir sem dica, explicação e dica de bolso (plano §8)', () => {
    const sem = { dica: null, explicacao: null, dicaBolso: null };
    const p = base();
    p.questoes = [qq(URL_Q1, 1, sem)];
    expect(validarPacote(p)).toEqual([]);
    p.provas[0]!.fonte = 'fau';
    expect(validarPacote(p).join('\n')).toMatch(/publicada sem dica, explicação ou dica de bolso/);
  });

  it('prova da Quest entra em quarentena, com fonte, município e UF', async () => {
    const r = await aplicarPacote(banco.db, base());
    expect(r.repetidas).toBe(0);
    expect(await prova(URL_Q1)).toMatchObject({
      fonte: 'quest',
      status: 'quarentena',
      municipio: 'Exemplo',
      uf: 'SC',
      banca: 'Banca Quest Teste',
    });
  });

  it('grava o hash e todas as provas da questão em questoes_provas', async () => {
    const p1 = await prova(URL_Q1);
    const p2 = await prova(URL_Q2);
    const id = idFixo(`questao:prova:${p1.id}:1`);
    const [q] = await banco.db.select().from(s.questoes).where(eq(s.questoes.id, id));
    expect(q!.hashTexto).toMatch(/^[0-9a-f]{64}$/);
    const ligadas = await banco.db
      .select()
      .from(s.questoesProvas)
      .where(eq(s.questoesProvas.questaoId, id));
    expect(ligadas.map((l) => [l.provaOrigemId, l.numero]).sort()).toEqual(
      [
        [p1.id, 1],
        [p2.id, 7],
      ].sort(),
    );
  });

  it('mesmo texto já publicado na mesma banca: não cria outra, só liga a prova', async () => {
    const p = base();
    p.provas.push(provaQuest(URL_Q3, 'Técnico de Enfermagem'));
    // Mesmo texto da #1, com outro HTML e outro acento: a impressão digital é igual.
    p.questoes.push(qq(URL_Q3, 5, { enunciado: '<p>QUEST d77 1</p>' }));
    const antes = (await banco.db.select().from(s.questoes)).length;
    const r = await aplicarPacote(banco.db, p);
    expect(r.repetidas).toBe(1);
    expect(await banco.db.select().from(s.questoes)).toHaveLength(antes);
    const p1 = await prova(URL_Q1);
    const p3 = await prova(URL_Q3);
    const ligadas = await banco.db
      .select()
      .from(s.questoesProvas)
      .where(eq(s.questoesProvas.questaoId, idFixo(`questao:prova:${p1.id}:1`)));
    expect(ligadas.find((l) => l.provaOrigemId === p3.id)?.numero).toBe(5);
    // aplicar de novo continua sem duplicar
    expect((await aplicarPacote(banco.db, p)).repetidas).toBe(1);
    expect(await banco.db.select().from(s.questoes)).toHaveLength(antes);
  });

  it('mesmo texto em outra banca entra como questão nova', async () => {
    const p = base();
    p.provas = [{ ...provaQuest('quest://prova/2001', 'Enfermeiro'), banca: 'Outra Banca' }];
    p.questoes = [qq('quest://prova/2001', 1)];
    const r = await aplicarPacote(banco.db, p);
    expect(r.repetidas).toBe(0);
    expect(r.questoes.publicada).toBe(1);
  });
});
