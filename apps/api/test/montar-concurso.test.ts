import { and, eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { montarConcurso } from '../src/servicos/montarConcurso.js';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

const SLUG = 'itapema-sc-2026';
let t: AmbienteTeste;
beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 120_000);
afterAll(() => t.fechar());

const concurso = async () =>
  (await t.db.select().from(schema.concursos).where(eq(schema.concursos.slug, SLUG)))[0];
const cargos = async (id: string) =>
  t.db
    .select()
    .from(schema.cargos)
    .where(and(eq(schema.cargos.concursoId, id), eq(schema.cargos.generico, false)));
const agora = new Date('2026-12-16T21:00:00Z');

describe('concurso:montar', () => {
  it('simular não grava nada', async () => {
    const r = await montarConcurso(t.db, SLUG, agora, { gravar: false });
    expect(r.criado).toBe(true);
    expect(r.cargosDoEdital).toHaveLength(27);
    expect(await concurso()).toBeUndefined();
  });

  it('cria inativo, com o edital publicado e os 27 cargos; rodar de novo não duplica', async () => {
    await montarConcurso(t.db, SLUG, agora, { gravar: true });
    const c = (await concurso())!;
    expect(c).toMatchObject({ ativo: false, status: 'edital_publicado', banca: 'FURB', dataProva: '2027-02-21' });
    expect(await cargos(c.id)).toHaveLength(27);
    const r = await montarConcurso(t.db, SLUG, agora, { gravar: true });
    expect(r.criado).toBe(false);
    expect((await concurso())!.id).toBe(c.id);
    expect(await cargos(c.id)).toHaveLength(27);
  });

  it('recusa concurso ativo e slug sem dados', async () => {
    await t.db.update(schema.concursos).set({ ativo: true }).where(eq(schema.concursos.slug, SLUG));
    await expect(montarConcurso(t.db, SLUG, agora, { gravar: true })).rejects.toThrow('está ativo');
    await expect(montarConcurso(t.db, 'nao-existe', agora, { gravar: true })).rejects.toThrow('montagem');
  });
});
