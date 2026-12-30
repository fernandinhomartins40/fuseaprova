import { describe, expect, it } from 'vitest';
import { assuntoMaisCai, fraseChance, nivelChance } from './chanceDeCair.js';

describe('chance de cair (D78)', () => {
  const base = { provas: 1, provasDoCargo: 0, percentilAssunto: null };

  it('alta: 3+ provas da banca, 2+ do cargo, 2 com assunto que cai muito ou assunto no topo (5%)', () => {
    expect(nivelChance({ ...base, provas: 3 })).toBe('alta');
    expect(nivelChance({ ...base, provas: 2, provasDoCargo: 2 })).toBe('alta');
    expect(nivelChance({ ...base, provas: 2, percentilAssunto: 0.2 })).toBe('alta');
    expect(nivelChance({ ...base, percentilAssunto: 0.05 })).toBe('alta');
  });

  it('média: 2 provas ou assunto entre os 20%', () => {
    expect(nivelChance({ ...base, provas: 2, provasDoCargo: 1 })).toBe('media');
    expect(nivelChance({ ...base, percentilAssunto: 0.2 })).toBe('media');
  });

  it('baixa: o resto', () => {
    expect(nivelChance(base)).toBe('baixa');
    expect(nivelChance({ ...base, percentilAssunto: 0.8 })).toBe('baixa');
    expect(nivelChance({ provas: 0, provasDoCargo: 0, percentilAssunto: null })).toBe('baixa');
  });

  it('assunto que mais cai', () => {
    expect(assuntoMaisCai(null)).toBe(false);
    expect(assuntoMaisCai(0.1)).toBe(true);
    expect(assuntoMaisCai(0.3)).toBe(false);
  });

  it('frase explicativa', () => {
    expect(
      fraseChance({ provas: 7, provasDoCargo: 3, ultimoAno: 2025, assuntoMaisCai: false }),
    ).toBe(
      'Já caiu em 7 provas da banca do seu concurso, 3 delas para o seu cargo; a última em 2025.',
    );
    expect(
      fraseChance({ provas: 1, provasDoCargo: 1, ultimoAno: 2024, assuntoMaisCai: true }),
    ).toBe(
      'Caiu em 1 prova da banca do seu concurso, para o seu cargo, em 2024. O assunto está entre os que mais caem nela.',
    );
    expect(
      fraseChance({ provas: 2, provasDoCargo: 0, ultimoAno: null, assuntoMaisCai: false }),
    ).toBe('Já caiu em 2 provas da banca do seu concurso.');
    const semHistorico = { provas: 0, provasDoCargo: 0, ultimoAno: null };
    expect(fraseChance({ ...semHistorico, assuntoMaisCai: false })).toBe(
      'Esta questão ainda não apareceu nas provas que temos da banca do seu concurso.',
    );
    expect(fraseChance({ ...semHistorico, assuntoMaisCai: true })).toBe(
      'Esta questão ainda não apareceu nas provas que temos da banca do seu concurso, mas o assunto está entre os que mais caem nela.',
    );
  });
});
