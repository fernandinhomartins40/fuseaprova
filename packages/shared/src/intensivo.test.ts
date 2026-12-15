import { describe, expect, it } from 'vitest';
import { diasParaProva, faseIntensivo, metaDoDia, planoDoDia } from './intensivo.js';

const distribuicao = { portugues: 10, matematica: 5, gerais: 5 };
const base = {
  distribuicao,
  desempenhoPorTema: { a: 0.9, b: 0.2, c: 0.2 },
  incidenciaPorTema: { b: 1, c: 5, d: 2 },
  diaDaSemana: 2,
};

describe('faseIntensivo', () => {
  it.each([
    [31, 'fora'],
    [-1, 'fora'],
    [30, 'normal'],
    [5, 'normal'],
    [4, 'leve'],
    [2, 'leve'],
    [1, 'vespera'],
    [0, 'prova'],
  ])('%i dias -> %s', (d, f) => expect(faseIntensivo(d)).toBe(f));
  it('aceita outra janela', () => {
    expect(faseIntensivo(20, 15)).toBe('fora');
    expect(faseIntensivo(15, 15)).toBe('normal');
  });
});

describe('metaDoDia', () => {
  it('limita entre 30 e 80', () => {
    expect(metaDoDia(10, 10)).toBe(30);
    expect(metaDoDia(9999, 5)).toBe(80);
    expect(metaDoDia(500, 10)).toBe(50);
    expect(metaDoDia(-5, 0)).toBe(30);
  });
});

describe('diasParaProva', () => {
  it('conta em São Paulo', () => {
    // 01:00 UTC ainda é o dia anterior em São Paulo
    expect(diasParaProva(new Date('2026-12-15T01:00:00Z'), '2026-12-15')).toBe(1);
    expect(diasParaProva(new Date('2026-12-15T12:00:00Z'), '2026-12-15')).toBe(0);
    expect(diasParaProva(new Date('2026-12-16T12:00:00Z'), '2026-12-15')).toBe(-1);
  });
});

describe('planoDoDia', () => {
  it('fora e prova: nada', () => {
    expect(planoDoDia({ ...base, dias: 40 })).toEqual({ fase: 'fora', blocos: [], checklist: false });
    expect(planoDoDia({ ...base, dias: 0 }).blocos).toEqual([]);
  });
  it('véspera: checklist sem questões', () => {
    expect(planoDoDia({ ...base, dias: 1 })).toEqual({ fase: 'vespera', blocos: [], checklist: true });
  });
  it('leve: relâmpago e erros', () => {
    expect(planoDoDia({ ...base, dias: 3 }).blocos.map((b) => b.tipo)).toEqual(['relampago', 'erros']);
  });
  it('domingo: simulado', () => {
    expect(planoDoDia({ ...base, dias: 10, diaDaSemana: 0 }).blocos.map((b) => b.tipo)).toEqual([
      'simulado',
      'erros',
    ]);
  });
  it('normal: específicos fracos primeiro, desempate por incidência, base proporcional', () => {
    const p = planoDoDia({ ...base, dias: 10 });
    expect(p.blocos.map((b) => b.tipo)).toEqual(['especificos', 'base', 'erros', 'relampago']);
    expect(p.blocos[0]).toMatchObject({ questoes: 15, temas: ['d', 'c', 'b', 'a'] });
    expect(p.blocos[1]!.porDisciplina).toEqual({ portugues: 15, matematica: 8, gerais: 7 });
  });
  it('base reparte o resto e tolera pesos zerados', () => {
    const p = planoDoDia({ ...base, dias: 10, questoesBase: 10, distribuicao: { portugues: 1, matematica: 1, gerais: 1 } });
    const d = p.blocos[1]!.porDisciplina!;
    expect(d.portugues + d.matematica + d.gerais).toBe(10);
    const z = planoDoDia({ ...base, dias: 10, distribuicao: { portugues: 0, matematica: 0, gerais: 0 } });
    expect(z.blocos[1]!.porDisciplina).toEqual({ portugues: 0, matematica: 0, gerais: 0 });
  });

  it('divisão exata não sobra resto para distribuir', () => {
    const p = planoDoDia({ ...base, dias: 10, distribuicao: { portugues: 1, matematica: 1, gerais: 1 } });
    expect(p.blocos[1]!.porDisciplina).toEqual({ portugues: 10, matematica: 10, gerais: 10 });
  });

  it('empate em acerto e incidência: ordem alfabética do tema', () => {
    const p = planoDoDia({ ...base, dias: 10, desempenhoPorTema: { b: 0.5, a: 0.5 }, incidenciaPorTema: { b: 2, a: 2 } });
    expect(p.blocos[0]!.temas).toEqual(['a', 'b']);
  });
});
