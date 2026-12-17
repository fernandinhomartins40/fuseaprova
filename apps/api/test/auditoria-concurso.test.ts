/** D77: concurso:auditar (plano de vários concursos, seção 7). */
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

  it('concurso que não existe dá erro', async () => {
    await expect(auditarConcurso(t.db, 'nao-existe')).rejects.toThrow(/não existe/);
  });
});
