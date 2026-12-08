import { describe, expect, it } from 'vitest';
import { primeiraQueBasta, primeiroOsDoEdital, temasDoEditalNo } from '../pacote.js';
import { CARGOS_PALMITAL } from './cargos.js';
import { PACOTE_PALMITAL_2026 as P } from './pacote.js';
import { TEMAS_COMUNS_PALMITAL, TEMAS_ESPECIFICOS_PALMITAL } from './trilhas.js';

describe('temas do edital de Palmital (D54)', () => {
  it('todo cargo do edital tem temas específicos e os comuns do nível', () => {
    for (const c of CARGOS_PALMITAL) {
      const t = temasDoEditalNo(P, c.nome)!;
      expect(t.especificos.length, c.nome).toBeGreaterThan(0);
      expect(t.portugues).toBe(TEMAS_COMUNS_PALMITAL[c.nivel].portugues);
      expect(new Set(t.especificos).size, c.nome).toBe(t.especificos.length);
    }
    expect(Object.keys(TEMAS_ESPECIFICOS_PALMITAL).map(Number).sort()).toEqual(
      CARGOS_PALMITAL.map((c) => c.codigo).sort(),
    );
  });

  it('o fundamental não cobra crase nem pontuação; superior e médio cobram', () => {
    expect(TEMAS_COMUNS_PALMITAL.fundamental.portugues).not.toContain('crase');
    expect(TEMAS_COMUNS_PALMITAL.medio.portugues).toContain('crase');
  });

  it('cargo genérico, sem pacote ou sem nome fica sem temas', () => {
    expect(temasDoEditalNo(P, 'Médico')).toBeNull();
    expect(temasDoEditalNo(null, 'Enfermeiro')).toBeNull();
    expect(temasDoEditalNo(P, null)).toBeNull();
  });
});

describe('regras do alinhamento (D54)', () => {
  it('primeiro os do edital, sem perder nenhum e mantendo a ordem de cada grupo', () => {
    expect(primeiroOsDoEdital([1, 2, 3, 4, 5], (n) => n % 2 === 0)).toEqual([2, 4, 1, 3, 5]);
    expect(primeiroOsDoEdital([], () => true)).toEqual([]);
  });

  it('a primeira lista que basta, ou a última', () => {
    expect(primeiraQueBasta([[1], [1, 2], [1, 2, 3]], 2)).toEqual([1, 2]);
    expect(primeiraQueBasta([[1], [2]], 5)).toEqual([2]);
    expect(primeiraQueBasta([], 1)).toEqual([]);
  });
});
