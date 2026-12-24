/** D77: concurso:auditar (plano de vários concursos, seção 7). */
import { eq } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import {
  auditarConcurso,
  descreverAuditoria,
  MIN_QUESTOES_PROFISSAO,
} from '../src/servicos/auditoriaConcurso.js';

let t: AmbienteTeste;
beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 60_000);
afterAll(() => t.fechar());

describe('auditoria do concurso (D77)', () => {
  it('confere cada cargo e reprova o que tem poucas questões da profissão', async () => {
    const r = await auditarConcurso(t.db, 'palmital-pr-2026');
    expect(r.linhas.length).toBeGreaterThan(0);
    for (const l of r.linhas) {
      expect(l.passou).toBe(l.motivos.length === 0);
      if (l.profissao < MIN_QUESTOES_PROFISSAO)
        expect(l.motivos.join(' ')).toMatch(/questões da profissão/);
      expect(l.daBanca).toBe(l.comProva);
    }
    // O banco de teste não tem 200 questões de nenhuma profissão.
    expect(r.linhas.some((l) => !l.passou)).toBe(true);
    const texto = descreverAuditoria(r);
    expect(texto).toMatch(/Cargo +\| Profissão/);
    expect(texto).toMatch(/FALHOU/);
    expect(texto).toMatch(/cargos passaram\.$/);
  });

  it('com `todos`, audita também o cargo fechado', async () => {
    const { cargos } = schema;
    const nome = (await auditarConcurso(t.db, 'palmital-pr-2026')).linhas[0]!.cargo;
    await t.db.update(cargos).set({ ativo: false }).where(eq(cargos.nome, nome));
    try {
      const nomes = async (todos: boolean) =>
        (await auditarConcurso(t.db, 'palmital-pr-2026', { todos })).linhas.map((l) => l.cargo);
      expect(await nomes(false)).not.toContain(nome);
      expect(await nomes(true)).toContain(nome);
    } finally {
      await t.db.update(cargos).set({ ativo: true }).where(eq(cargos.nome, nome));
    }
  });

  it('concurso que não existe dá erro', async () => {
    await expect(auditarConcurso(t.db, 'nao-existe')).rejects.toThrow(/não existe/);
  });
});
