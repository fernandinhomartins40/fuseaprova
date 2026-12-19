import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { aplicarPrecosConcursos } from '../src/servicos/precosCli.js';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

let t: AmbienteTeste;
let slug: string;
const agora = new Date('2026-12-20T12:00:00Z');
beforeAll(async () => {
  t = await criarAmbienteTeste();
  const [c] = await t.db.select().from(schema.concursos).limit(1);
  slug = c!.slug;
}, 120_000);
afterAll(() => t.fechar());

const item = (extra: object = {}) => ({ slug, precoCentavos: 29700, precoDeCentavos: null, promoCentavos: 19700, promoAte: '2027-01-02', ...extra });

describe('concurso:precos (D85)', () => {
  it('simula sem gravar e valida cada item', async () => {
    const l = await aplicarPrecosConcursos(t.db, [item(), item({ slug: 'nao-existe' }), item({ promoAte: '2026-12-01' }), item({ promoCentavos: 39700 })], { motivo: 'escada 197-297', gravar: false, agora });
    expect(l.map((x) => x.situacao)).toEqual(['simulado', 'pulado', 'pulado', 'pulado']);
    const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.slug, slug));
    expect(c!.precoCentavos).toBeNull();
  });

  it('grava com auditoria', async () => {
    const l = await aplicarPrecosConcursos(t.db, [item()], { motivo: 'escada 197-297', gravar: true, agora });
    expect(l[0]!.situacao).toBe('aplicado');
    const [c] = await t.db.select().from(schema.concursos).where(eq(schema.concursos.slug, slug));
    expect([c!.precoCentavos, c!.promoCentavos, c!.promoAte]).toEqual([29700, 19700, '2027-01-02']);
    const aud = await t.db.select().from(schema.auditoria).where(eq(schema.auditoria.acao, 'concurso.preco'));
    expect(aud.length).toBe(1);
  });

  it('exige motivo', async () => {
    await expect(aplicarPrecosConcursos(t.db, [item()], { motivo: '', gravar: false, agora })).rejects.toThrow('motivo');
  });
});
