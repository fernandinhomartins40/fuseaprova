import { describe, expect, it } from 'vitest';
import { EditalPublicoSchema, maiorSalario, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_ITAPEMA } from './cargos.js';
import { EDITAL_PUBLICO_ITAPEMA } from './editalPublico.js';

describe('edital público de Itapema (D77)', () => {
  it('passa no schema, com os 27 cargos e as 77 vagas das erratas', () => {
    const e = EditalPublicoSchema.parse(EDITAL_PUBLICO_ITAPEMA);
    expect(e.cargos).toHaveLength(CARGOS_ITAPEMA.length);
    expect(totalDeVagas(e)).toBe(77);
    expect(maiorSalario(e)?.texto).toBe('R$ 12.308,00');
    expect(e.inscricoes).toEqual({ inicio: '2026-12-15', fim: '2027-01-21' });
    expect(e.cronograma.find((d) => d.inicio === '2027-02-21')).toBeTruthy();
  });

  it('só o nível superior tem prova de títulos, e todo cargo tem requisito', () => {
    for (const c of EDITAL_PUBLICO_ITAPEMA.cargos) {
      expect(c.requisitos.length).toBeGreaterThan(0);
      expect(c.fases.length > 0).toBe(c.nivel === 'superior');
    }
  });

  it('vai no pacote e na montagem do concurso', () => {
    expect(pacoteDoConcurso('itapema-sc-2026')?.edital).toBe(EDITAL_PUBLICO_ITAPEMA);
    expect(MONTAGENS.find((m) => m.slug === 'itapema-sc-2026')?.edital).toBe(
      EDITAL_PUBLICO_ITAPEMA,
    );
  });
});
