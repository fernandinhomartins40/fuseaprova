import { describe, expect, it } from 'vitest';
import {
  EditalPublicoSchema,
  maiorSalario,
  totalDeVagas,
  vendaAberta,
  vendaEfetiva,
} from './editalPublico.js';
import { CARGOS_PALMITAL, DATAS_PALMITAL } from './palmital2026/cargos.js';
import { EDITAL_PUBLICO_PALMITAL } from './palmital2026/editalPublico.js';
import { pacoteDoConcurso } from './index.js';

describe('EditalPublico (D77)', () => {
  it('o de Palmital passa no schema e repete os dados de hoje', () => {
    const e = EditalPublicoSchema.parse(EDITAL_PUBLICO_PALMITAL);
    expect(e.cargos).toHaveLength(CARGOS_PALMITAL.length);
    expect(e.cronograma).toHaveLength(DATAS_PALMITAL.length);
    for (const [i, c] of CARGOS_PALMITAL.entries()) {
      expect(e.cargos[i]).toMatchObject({
        codigo: String(c.codigo),
        nome: c.nome,
        vagas: c.vagas,
        salario: c.remuneracao,
        taxa: c.taxa,
      });
    }
    expect(e.inscricoes).toEqual({ inicio: '2026-11-25', fim: '2026-12-27' });
    expect(pacoteDoConcurso('palmital-pr-2026')?.edital).toBe(EDITAL_PUBLICO_PALMITAL);
  });

  it('recusa edital sem cargos, sem link oficial ou com data errada', () => {
    const r = EditalPublicoSchema.safeParse({
      ...EDITAL_PUBLICO_PALMITAL,
      cargos: [],
      links: [],
      publicacao: '18/11/2026',
    });
    expect(r.success).toBe(false);
    const campos = r.success ? [] : r.error.issues.map((i) => i.path[0]);
    expect(campos).toEqual(expect.arrayContaining(['cargos', 'links', 'publicacao']));
  });

  it('venda aberta só com `vendendo` e até o fim do dia da prova em São Paulo', () => {
    const c = { venda: 'vendendo' as const, dataProva: '2027-02-21' };
    // 21/02 às 23h59 em SP = 22/02 02h59 UTC
    expect(vendaAberta(c, new Date('2027-02-22T02:59:00Z'))).toBe(true);
    expect(vendaAberta(c, new Date('2027-02-22T03:00:00Z'))).toBe(false);
    expect(vendaEfetiva(c, new Date('2027-02-22T03:00:00Z'))).toBe('vendas_encerradas');
    expect(vendaAberta({ ...c, venda: 'em_preparacao' }, new Date('2026-12-01'))).toBe(false);
    expect(vendaEfetiva({ ...c, venda: 'em_preparacao' }, new Date('2028-01-01'))).toBe(
      'em_preparacao',
    );
    expect(vendaAberta({ venda: 'vendendo', dataProva: null }, new Date('2030-01-01'))).toBe(true);
  });

  it('maior salário e total de vagas imediatas', () => {
    const e = {
      cargos: [
        { salario: 'R$ 1.518,00', vagas: '02 + CR' },
        { salario: 'R$ 12.345,67', vagas: 'CR' },
        { salario: 'a combinar', vagas: '3' },
      ],
    } as never;
    expect(maiorSalario(e)).toEqual({ texto: 'R$ 12.345,67', centavos: 1234567 });
    expect(totalDeVagas(e)).toBe(5);
    expect(maiorSalario({ cargos: [] })).toBeNull();
  });
});
