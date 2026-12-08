/**
 * D52: questões autorais de Palmital entram como rascunho, sem duplicar, e aparecem só na trilha
 * dos cargos da regra depois de publicadas; lei municipal de outra cidade sai da trilha.
 */
import { readFileSync } from 'node:fs';
import { and, eq, sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { garantirEstruturaAutoral, importarAutorais, schema } from '@fuse/db';
import { relatorioLeiDeOutroMunicipio } from '../src/servicos/focoCli.js';
import { criarAmbienteTeste, type Aluno, type AmbienteTeste } from '../src/teste/index.js';

let t: AmbienteTeste;
const caminho = 'palmital/palmital-posturas.json';
const arquivo = {
  caminho,
  conteudo: JSON.parse(
    readFileSync(new URL(`./fixtures/autorais/${caminho}`, import.meta.url), 'utf8'),
  ) as unknown,
};

beforeAll(async () => {
  t = await criarAmbienteTeste();
  const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.ativo, true));
  await t.db
    .insert(schema.cargos)
    .values([
      { concursoId: c!.id, nome: 'Fiscal de Obras', area: 'administrativo' },
      { concursoId: c!.id, nome: 'Auxiliar Administrativo', area: 'administrativo' },
    ])
    .onConflictDoNothing();
}, 120_000);
afterAll(() => t.fechar());

type TrilhaJson = { unidades: { titulo: string; secoes: { titulo: string }[] }[] };
const titulos = async (a: Aluno) =>
  ((await t.chamar('trilha', { cookie: a.cookie })).json() as TrilhaJson).unidades.flatMap((u) =>
    u.secoes.map((s) => s.titulo),
  );

describe('questões autorais (D52)', () => {
  it('sem --confirmar não grava; com ele entra como rascunho; de novo não duplica', async () => {
    const simulado = await importarAutorais(t.db, [arquivo], { confirmar: false });
    expect(simulado).toMatchObject({ gravado: false, linhas: [{ novas: 6, existentes: 0 }] });
    const [n0] = await t.db
      .select({ n: sql<number>`count(*)::int` })
      .from(schema.questoes)
      .where(eq(schema.questoes.origem, 'autoral'));

    const r = await importarAutorais(t.db, [arquivo], { confirmar: true });
    expect(r.gravado).toBe(true);
    expect(r.estrutura!.secoes).toBeGreaterThan(0);
    expect((r.depois.rascunho ?? 0) - (r.antes.rascunho ?? 0)).toBe(6);
    const qs = await t.db
      .select()
      .from(schema.questoes)
      .innerJoin(schema.assuntos, eq(schema.assuntos.id, schema.questoes.assuntoId))
      .where(eq(schema.assuntos.slug, 'palmital-posturas'));
    expect(qs).toHaveLength(6);
    for (const { questoes: q } of qs) {
      expect(q).toMatchObject({
        origem: 'autoral',
        status: 'rascunho',
        provaOrigemId: null,
        areas: ['administrativo'],
      });
      expect(q.explicacao).toMatch(/Fonte: Fixture de teste/);
      expect(q.dicaBolso).toBeTruthy();
    }

    const de_novo = await importarAutorais(t.db, [arquivo], { confirmar: true });
    expect(de_novo.linhas[0]).toMatchObject({ novas: 0, existentes: 6 });
    expect(de_novo.estrutura).toEqual({ assuntos: 0, secoes: 0, licoes: 0 });
    const [n1] = await t.db
      .select({ n: sql<number>`count(*)::int` })
      .from(schema.questoes)
      .where(eq(schema.questoes.origem, 'autoral'));
    expect(n1!.n - n0!.n).toBe(6);
  });

  it('arquivo inválido não grava nada', async () => {
    await expect(
      importarAutorais(t.db, [{ caminho: 'x.json', conteudo: { assunto: 'inventado' } }], {
        confirmar: true,
      }),
    ).rejects.toThrow(/x\.json/);
  });

  it('a migração 0023 cria os mesmos ids que a estrutura do importador', async () => {
    const antes = await t.db.select({ n: sql<number>`count(*)::int` }).from(schema.secoes);
    const sqlMigracao = readFileSync(
      new URL('../../../packages/db/drizzle/0023_autorais_palmital.sql', import.meta.url),
      'utf8',
    );
    for (const s of sqlMigracao.split('--> statement-breakpoint')) await t.db.execute(sql.raw(s));
    const depois = await t.db.select({ n: sql<number>`count(*)::int` }).from(schema.secoes);
    expect(depois[0]!.n).toBe(antes[0]!.n);
    const r = await t.db.transaction((tx) => garantirEstruturaAutoral(tx as never));
    expect(r.resumo).toEqual({ assuntos: 0, secoes: 0, licoes: 0 });
  });

  it('rascunho fica fora da trilha; publicada aparece só para os cargos da regra', async () => {
    const fiscal = await t.alunoPago({}, 'Fiscal de Obras');
    const auxiliar = await t.alunoPago({}, 'Auxiliar Administrativo');
    expect(await titulos(fiscal)).not.toContain('Código de Posturas de Palmital');

    const [a] = await t.db
      .select()
      .from(schema.assuntos)
      .where(eq(schema.assuntos.slug, 'palmital-posturas'));
    await t.db
      .update(schema.questoes)
      .set({ status: 'publicada', publicadoEm: t.relogio.agora() })
      .where(and(eq(schema.questoes.assuntoId, a!.id), eq(schema.questoes.origem, 'autoral')));
    expect(await titulos(fiscal)).toContain('Código de Posturas de Palmital');
    expect(await titulos(auxiliar)).not.toContain('Código de Posturas de Palmital');
  });

  it('lei municipal de outra cidade sai da trilha e entra no relatório por cargo', async () => {
    const saemDoFiscal = async () =>
      (await relatorioLeiDeOutroMunicipio(t.db)).find((l) => l.cargo === 'Fiscal de Obras')!.saem;
    const antes = await saemDoFiscal();
    const [ger] = await t.db
      .select()
      .from(schema.disciplinas)
      .where(eq(schema.disciplinas.slug, 'gerais'));
    const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.ativo, true));
    const [u] = await t.db
      .select()
      .from(schema.unidades)
      .where(and(eq(schema.unidades.concursoId, c!.id), eq(schema.unidades.disciplinaId, ger!.id)));
    const [as] = await t.db
      .insert(schema.assuntos)
      .values({ disciplinaId: ger!.id, nome: 'Realidade municipal', slug: 'realidade-municipal' })
      .onConflictDoNothing()
      .returning();
    const [s] = await t.db
      .insert(schema.secoes)
      .values({ unidadeId: u!.id, ordem: 90, titulo: 'Realidade municipal', assuntoId: as!.id })
      .returning();
    await t.db.insert(schema.licoes).values({ secaoId: s!.id, ordem: 1 });
    const [prova] = await t.db
      .insert(schema.provasOrigem)
      .values({ orgao: 'Prefeitura de Outra Cidade', ano: 2024 })
      .returning();
    await t.db.insert(schema.questoes).values(
      Array.from({ length: 6 }, (_, k) => ({
        origem: 'fau_real' as const,
        provaOrigemId: prova!.id,
        numeroOrigem: k + 1,
        disciplinaId: ger!.id,
        assuntoId: as!.id,
        enunciado: `Sobre a outra cidade ${k}`,
        alternativas: ['A', 'B', 'C', 'D', 'E'].map((letra) => ({ letra, texto: letra })) as never,
        gabarito: 'A' as const,
        status: 'publicada' as const,
        publicadoEm: t.relogio.agora(),
      })),
    );
    const fiscal = await t.alunoPago({}, 'Fiscal de Obras');
    expect(await titulos(fiscal)).not.toContain('Realidade municipal');
    // Continuam no banco.
    const [n] = await t.db
      .select({ n: sql<number>`count(*)::int` })
      .from(schema.questoes)
      .where(eq(schema.questoes.assuntoId, as!.id));
    expect(n!.n).toBe(6);
    expect((await saemDoFiscal()) - antes).toBe(6);
  });

  it('D53: com prova do município do concurso, a lei municipal volta para a trilha', async () => {
    const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.ativo, true));
    const [as] = await t.db
      .select()
      .from(schema.assuntos)
      .where(eq(schema.assuntos.slug, 'realidade-municipal'));
    const [ger] = await t.db
      .select()
      .from(schema.disciplinas)
      .where(eq(schema.disciplinas.slug, 'gerais'));
    const fiscal = await t.alunoPago({}, 'Fiscal de Obras');
    expect(await titulos(fiscal)).not.toContain('Realidade municipal');
    // Mesmo nome de cidade em outro estado não conta.
    const provaDe = async (uf: string) =>
      (
        await t.db
          .insert(schema.provasOrigem)
          .values({
            orgao: `Prefeitura de ${c!.municipio}`,
            municipio: c!.municipio,
            uf,
            ano: 2024,
          })
          .returning()
      )[0]!;
    const questoesDa = (provaId: string, tag: string) =>
      Array.from({ length: 5 }, (_, k) => ({
        origem: 'fau_real' as const,
        provaOrigemId: provaId,
        numeroOrigem: k + 1,
        disciplinaId: ger!.id,
        assuntoId: as!.id,
        enunciado: `Sobre ${c!.municipio} ${tag} ${k}`,
        alternativas: ['A', 'B', 'C', 'D', 'E'].map((letra) => ({ letra, texto: letra })) as never,
        gabarito: 'A' as const,
        status: 'publicada' as const,
        publicadoEm: t.relogio.agora(),
      }));
    await t.db.insert(schema.questoes).values(questoesDa((await provaDe('SP')).id, 'SP'));
    expect(await titulos(fiscal)).not.toContain('Realidade municipal');
    await t.db.insert(schema.questoes).values(questoesDa((await provaDe(c!.uf)).id, c!.uf));
    expect(await titulos(fiscal)).toContain('Realidade municipal');
  });
});
