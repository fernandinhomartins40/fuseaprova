import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';
import * as s from './schema/index.js';
import { criarBancoTeste, type BancoTeste } from './teste.js';

/** Plano de expansão, frente 3: tabelas do radar (migração 0027_radar). */
let banco: BancoTeste;
beforeAll(async () => {
  banco = await criarBancoTeste({ seed: { semCatalogo: true, semExemplos: true } });
});
afterAll(async () => {
  await banco?.fechar();
});

describe('radar (schema)', () => {
  it('grava a fonte e o concurso com os padrões, e a fonte apagada solta o concurso', async () => {
    const [f] = await banco.db
      .insert(s.radarFontes)
      .values({ slug: 'pci-abertos', tipo: 'agregador', nome: 'PCI Concursos', url: 'https://www.pciconcursos.com.br/concursos/' })
      .returning();
    expect(f).toMatchObject({ ativa: true, itensUltimaColeta: 0, ultimoResultado: null });
    const [c] = await banco.db
      .insert(s.radarConcursos)
      .values({
        chave: 'abc',
        fonteId: f!.id,
        url: 'https://www.pciconcursos.com.br/noticias/prefeitura-de-teste-pr',
        titulo: 'Prefeitura de Teste - PR',
        semana: '2026-12-14',
      })
      .returning();
    expect(c).toMatchObject({ status: 'novo', cargos: [], disciplinas: [], nota: null, concursoId: null });
    await banco.db.delete(s.radarFontes).where(eq(s.radarFontes.id, f!.id));
    const [depois] = await banco.db.select().from(s.radarConcursos).where(eq(s.radarConcursos.id, c!.id));
    expect(depois!.fonteId).toBeNull();
  });

  it('recusa status, tipo e nota fora da lista, e chave repetida', async () => {
    const base = { url: 'https://x.exemplo/c', titulo: 'X', semana: '2026-12-14' };
    await expect(banco.db.insert(s.radarConcursos).values({ ...base, chave: 'k1', status: 'outro' as never })).rejects.toThrow();
    await expect(banco.db.insert(s.radarConcursos).values({ ...base, chave: 'k2', nota: 101 })).rejects.toThrow();
    await banco.db.insert(s.radarConcursos).values({ ...base, chave: 'k3' });
    await expect(banco.db.insert(s.radarConcursos).values({ ...base, chave: 'k3' })).rejects.toThrow();
    await expect(
      banco.db.insert(s.radarFontes).values({ slug: 'x', tipo: 'outro' as never, nome: 'X', url: 'https://x.exemplo' }),
    ).rejects.toThrow();
  });
});
