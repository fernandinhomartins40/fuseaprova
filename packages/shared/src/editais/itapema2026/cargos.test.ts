import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { pacoteDoConcurso } from '../index.js';
import {
  AREA_DO_CARGO_ITAPEMA,
  CARGOS_ITAPEMA,
  PROFISSOES_DO_CARGO_ITAPEMA,
  PROVA_POR_NIVEL_ITAPEMA,
} from './cargos.js';

describe('edital de Itapema 2026', () => {
  it('27 cargos com código e nome únicos, 77 vagas (edital + Errata 01)', () => {
    expect(CARGOS_ITAPEMA).toHaveLength(27);
    expect(new Set(CARGOS_ITAPEMA.map((c) => c.codigo)).size).toBe(27);
    expect(new Set(CARGOS_ITAPEMA.map((c) => c.nome)).size).toBe(27);
    expect(CARGOS_ITAPEMA.reduce((s, c) => s + c.vagas, 0)).toBe(77);
  });

  it('todo cargo tem área e pelo menos uma profissão válida, sem repetir', () => {
    for (const c of CARGOS_ITAPEMA) {
      expect(AREAS_CARGO, c.nome).toContain(AREA_DO_CARGO_ITAPEMA[c.codigo]);
      const p = PROFISSOES_DO_CARGO_ITAPEMA[c.codigo] ?? [];
      expect(p.length, c.nome).toBeGreaterThan(0);
      expect(new Set(p).size, c.nome).toBe(p.length);
      for (const x of p) expect(PROFISSOES, c.nome).toContain(x);
    }
    expect(Object.keys(AREA_DO_CARGO_ITAPEMA)).toHaveLength(27);
  });

  it('a prova de cada nível soma 10 pontos (item 7 do edital)', () => {
    for (const [nivel, m] of Object.entries(PROVA_POR_NIVEL_ITAPEMA)) {
      const total = Object.values(m).reduce((s, x) => s + x.questoes * x.peso, 0);
      expect(Math.round(total * 100) / 100, nivel).toBe(10);
    }
  });

  it('está no registro, com a FURB entre as bancas', () => {
    const p = pacoteDoConcurso('itapema-sc-2026')!;
    expect(p.bancasDoConcurso).toContain('FURB');
    expect(p.cargos).toBe(CARGOS_ITAPEMA);
  });
});
