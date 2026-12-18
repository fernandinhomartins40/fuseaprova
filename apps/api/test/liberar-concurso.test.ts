import { eq, inArray } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { liberarConcurso } from '../src/servicos/liberarConcurso.js';
import { montarConcurso } from '../src/servicos/montarConcurso.js';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

const SLUG = 'itapema-sc-2026';
let t: AmbienteTeste;
let furb: string;
let fau: string;
let outra: string;
beforeAll(async () => {
  t = await criarAmbienteTeste();
  await montarConcurso(t.db, SLUG, new Date('2026-12-18T12:00:00Z'), { gravar: true });
  const prova = (banca: string) =>
    t.db
      .insert(schema.provasOrigem)
      .values({
        orgao: 'Prefeitura X/SC',
        ano: 2024,
        situacaoCertame: 'encerrado',
        banca,
        fonte: 'quest',
        status: 'quarentena',
      })
      .returning();
  furb = (await prova('FURB'))[0]!.id;
  fau = (await prova('FAU-Unicentro'))[0]!.id;
  outra = (await prova('Objetiva'))[0]!.id;
}, 120_000);
afterAll(() => t.fechar());

const status = async () =>
  Object.fromEntries(
    (
      await t.db
        .select({ id: schema.provasOrigem.id, status: schema.provasOrigem.status })
        .from(schema.provasOrigem)
        .where(inArray(schema.provasOrigem.id, [furb, fau, outra]))
    ).map((p) => [p.id, p.status]),
  );

describe('concurso:liberar (D79)', () => {
  it('simular não muda nada', async () => {
    const r = await liberarConcurso(t.db, SLUG, { gravar: false });
    expect(r.bancas).toEqual(['FURB']);
    expect(r.provasLiberadas).toBe(1);
    expect(await status()).toEqual({
      [furb]: 'quarentena',
      [fau]: 'quarentena',
      [outra]: 'quarentena',
    });
  });

  it('libera só a banca do concurso, nunca a FAU nem outra banca', async () => {
    await liberarConcurso(t.db, SLUG, { gravar: true });
    expect(await status()).toEqual({ [furb]: 'ativa', [fau]: 'quarentena', [outra]: 'quarentena' });
  });

  it('recusa Palmital, concurso ativo e concurso que não existe', async () => {
    await expect(liberarConcurso(t.db, 'palmital-pr-2026', { gravar: true })).rejects.toThrow();
    await t.db.update(schema.concursos).set({ ativo: true }).where(eq(schema.concursos.slug, SLUG));
    await expect(liberarConcurso(t.db, SLUG, { gravar: true })).rejects.toThrow('está ativo');
    await expect(liberarConcurso(t.db, 'nao-existe', { gravar: true })).rejects.toThrow(
      'não existe',
    );
  });
});
