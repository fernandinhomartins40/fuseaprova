import { describe, expect, it } from 'vitest';
import { EditalPublicoSchema, maiorSalario, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_BELMONTE } from './cargos.js';
import { EDITAL_PUBLICO_BELMONTE } from './editalPublico.js';

describe('edital público de Belmonte (D77)', () => {
  it('passa no schema, com os 8 cargos do concurso e do processo seletivo', () => {
    const e = EditalPublicoSchema.parse(EDITAL_PUBLICO_BELMONTE);
    expect(e.cargos).toHaveLength(CARGOS_BELMONTE.length);
    expect(totalDeVagas(e)).toBe(3);
    expect(maiorSalario(e)?.texto).toBe('R$ 5.937,60');
    expect(e.inscricoes).toEqual({ inicio: '2026-12-02', fim: '2027-01-04' });
    expect(e.cronograma.find((d) => d.inicio === '2027-01-17')).toBeTruthy();
  });

  it('cada modalidade tem a sua prova: 35 questões no concurso e 20 no seletivo', () => {
    const questoes = (codigo: string) =>
      EDITAL_PUBLICO_BELMONTE.cargos.find((c) => c.codigo === codigo)!.materias!.reduce((s, m) => s + m.questoes, 0);
    expect(questoes('101')).toBe(35);
    expect(questoes('201')).toBe(20);
    expect(EDITAL_PUBLICO_BELMONTE.cargos.find((c) => c.codigo === '106')!.fases[0]!.nome).toBe('Prova prática');
    expect(EDITAL_PUBLICO_BELMONTE.cargos.find((c) => c.codigo === '102')!.fases[0]!.nome).toBe('Prova de títulos');
  });

  it('vai no pacote e na montagem do concurso', () => {
    expect(pacoteDoConcurso('belmonte-sc-2026')?.edital).toBe(EDITAL_PUBLICO_BELMONTE);
    expect(MONTAGENS.find((m) => m.slug === 'belmonte-sc-2026')?.edital).toBe(EDITAL_PUBLICO_BELMONTE);
  });
});
