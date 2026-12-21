import { describe, expect, it } from 'vitest';
import { EditalPublicoSchema, maiorSalario } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_VARGEM } from './cargos.js';
import { EDITAL_PUBLICO_VARGEM } from './editalPublico.js';

describe('edital público de Vargem (D77)', () => {
  it('passa no schema, com os 42 cargos e as retificações 01 e 02', () => {
    const e = EditalPublicoSchema.parse(EDITAL_PUBLICO_VARGEM);
    expect(e.cargos).toHaveLength(CARGOS_VARGEM.length);
    expect(maiorSalario(e)?.texto).toBe('R$ 24.027,75');
    expect(e.inscricoes).toEqual({ inicio: '2026-11-27', fim: '2026-12-28' });
    expect(e.cronograma.find((d) => d.inicio === '2027-01-31')).toBeTruthy();
    expect(e.retificacoes).toHaveLength(2);
  });

  it('títulos só no Magistério e prática só nos cargos do item 13.1', () => {
    const fase = (codigo: number) => EDITAL_PUBLICO_VARGEM.cargos.find((c) => c.codigo === String(codigo))!.fases.map((f) => f.nome);
    expect(fase(104)).toEqual(['Prova de títulos']);
    expect(fase(309)).toEqual(['Prova prática']);
    expect(fase(110)).toEqual([]);
  });

  it('vai no pacote e na montagem do concurso', () => {
    expect(pacoteDoConcurso('vargem-sc-2026')?.edital).toBe(EDITAL_PUBLICO_VARGEM);
    expect(MONTAGENS.find((m) => m.slug === 'vargem-sc-2026')?.edital).toBe(EDITAL_PUBLICO_VARGEM);
  });
});
