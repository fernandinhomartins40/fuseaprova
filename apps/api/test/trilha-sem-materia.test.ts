import { and, eq } from 'drizzle-orm';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { estruturaDaTrilha } from '../src/servicos/trilha.js';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

let t: AmbienteTeste;
beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 120_000);
afterAll(() => t.fechar());

/** D75: a matéria que a prova do cargo não tem não aparece na trilha (Belmonte não cobra Matemática). */
it('cargo do edital com 0 questão de Português não vê a unidade de Português; com questões, vê', async () => {
  const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.slug, 'palmital-pr-2026'));
  await t.db.update(schema.concursos).set({ status: 'edital_publicado', editalPublicadoEm: new Date() }).where(eq(schema.concursos.id, c!.id));
  const [cargo] = await t.db
    .update(schema.cargos)
    .set({ generico: false })
    .where(and(eq(schema.cargos.concursoId, c!.id), eq(schema.cargos.area, 'administrativo')))
    .returning();
  const ver = async () => {
    const e = await estruturaDaTrilha(t.db, { concursoId: c!.id, area: 'administrativo', cargoId: cargo!.id });
    return e!.unidades.map((u) => u.disciplina.slug);
  };
  expect(await ver()).toContain('portugues');
  await t.db
    .update(schema.cargos)
    .set({ distribuicao: { ...cargo!.distribuicao, portugues: 0 } })
    .where(eq(schema.cargos.id, cargo!.id));
  const depois = await ver();
  expect(depois).not.toContain('portugues');
  expect(depois).toContain('especificos');
});

/** D86: prova sem conhecimentos específicos (cargo de ensino fundamental com prova prática). */
it('cargo do edital com 0 questão de específicos não vê a unidade da área', async () => {
  const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.slug, 'palmital-pr-2026'));
  const [cargo] = await t.db
    .select()
    .from(schema.cargos)
    .where(and(eq(schema.cargos.concursoId, c!.id), eq(schema.cargos.area, 'administrativo'), eq(schema.cargos.generico, false)));
  const ver = async () =>
    (await estruturaDaTrilha(t.db, { concursoId: c!.id, area: 'administrativo', cargoId: cargo!.id }))!.unidades.map(
      (u) => u.disciplina.slug,
    );
  await t.db
    .update(schema.cargos)
    .set({ distribuicao: { ...cargo!.distribuicao, especificos: 0 } })
    .where(eq(schema.cargos.id, cargo!.id));
  expect(await ver()).not.toContain('especificos');
});
