import { describe, expect, it } from 'vitest';
import { formatarReais, reaisParaCentavos } from './formatacao.js';
import {
  aplicarCupom,
  descreverCupom,
  normalizarCodigoCupom,
  PRECO_MINIMO_CENTAVOS,
  precoParaAluno,
  precoVigenteConcurso,
} from './precos.js';

describe('aplicarCupom (D23)', () => {
  it('percentual arredonda para o centavo', () => {
    expect(aplicarCupom(19700, { tipo: 'percentual', valor: 10 })).toEqual({ centavos: 17730, descontoCentavos: 1970 });
    expect(aplicarCupom(19900, { tipo: 'percentual', valor: 15 })).toEqual({ centavos: 16915, descontoCentavos: 2985 });
  });

  it('valor fixo desconta centavos', () => {
    expect(aplicarCupom(39700, { tipo: 'fixo', valor: 20000 })).toEqual({ centavos: 19700, descontoCentavos: 20000 });
  });

  it('nunca deixa o Pix abaixo do mínimo nem de graça', () => {
    expect(aplicarCupom(19700, { tipo: 'fixo', valor: 50000 }).centavos).toBe(PRECO_MINIMO_CENTAVOS);
    expect(aplicarCupom(1000, { tipo: 'percentual', valor: 90 }).centavos).toBe(PRECO_MINIMO_CENTAVOS);
    // Acima de 90% vale 90%.
    expect(aplicarCupom(100000, { tipo: 'percentual', valor: 100 }).centavos).toBe(10000);
  });

  it('nunca cobra mais que o preço base', () => {
    expect(aplicarCupom(300, { tipo: 'percentual', valor: 10 })).toEqual({ centavos: 300, descontoCentavos: 0 });
    expect(aplicarCupom(19700, { tipo: 'fixo', valor: -500 })).toEqual({ centavos: 19700, descontoCentavos: 0 });
  });
});

describe('cupom: código e descrição', () => {
  it('normaliza o código', () => {
    expect(normalizarCodigoCupom(' palmital 10 ')).toBe('PALMITAL10');
  });

  it('descreve o desconto', () => {
    expect(descreverCupom({ tipo: 'percentual', valor: 20 }, formatarReais)).toBe('20% de desconto');
    expect(descreverCupom({ tipo: 'fixo', valor: 5000 }, formatarReais)).toBe('R$ 50,00 de desconto');
  });
});

describe('reaisParaCentavos', () => {
  it('lê o valor como o superadmin digita', () => {
    expect(reaisParaCentavos('197')).toBe(19700);
    expect(reaisParaCentavos('R$ 1.297,9')).toBe(129790);
    expect(reaisParaCentavos('177,30')).toBe(17730);
    expect(reaisParaCentavos('1297,05')).toBe(129705);
  });

  it('texto que não é valor vira null', () => {
    for (const t of ['', 'abc', '1,234', '12.34', '1.2345,00']) expect(reaisParaCentavos(t)).toBeNull();
  });
});

describe('precoVigenteConcurso (D85)', () => {
  const global = { precoCentavos: 19700, precoDeCentavos: 39700 };
  const nulo = { precoCentavos: null, precoDeCentavos: null, promoCentavos: null, promoAte: null };
  // 19/12/2026 23:30 em São Paulo = 20/12 02:30 UTC.
  const noite19 = new Date('2026-12-20T02:30:00Z');
  const madrugada20 = new Date('2026-12-20T03:00:00Z');

  it('sem nada próprio vale o global, com o riscado global (Palmital igual)', () => {
    expect(precoVigenteConcurso({ global, concurso: nulo, agora: noite19 })).toEqual({ centavos: 19700, deCentavos: 39700, promoAte: null, cartaoCentavos: 19700, parcelasMax: 6 });
    expect(precoVigenteConcurso({ global: { precoCentavos: 19700, precoDeCentavos: null }, concurso: nulo, agora: noite19 }).deCentavos).toBeNull();
  });

  it('preço próprio sem riscado não herda o riscado global', () => {
    expect(precoVigenteConcurso({ global, concurso: { ...nulo, precoCentavos: 29700 }, agora: noite19 })).toEqual({ centavos: 29700, deCentavos: null, promoAte: null, cartaoCentavos: 29700, parcelasMax: 6 });
    expect(precoVigenteConcurso({ global, concurso: { ...nulo, precoCentavos: 29700, precoDeCentavos: 49700 }, agora: noite19 }).deCentavos).toBe(49700);
  });

  it('promoção vale até o fim do dia em São Paulo e volta sozinha ao cheio', () => {
    const c = { ...nulo, precoCentavos: 29700, promoCentavos: 19700, promoAte: '2026-12-19' };
    expect(precoVigenteConcurso({ global, concurso: c, agora: noite19 })).toEqual({ centavos: 19700, deCentavos: 29700, promoAte: '2026-12-19', cartaoCentavos: 19700, parcelasMax: 6 });
    expect(precoVigenteConcurso({ global, concurso: c, agora: madrugada20 })).toEqual({ centavos: 29700, deCentavos: null, promoAte: null, cartaoCentavos: 29700, parcelasMax: 6 });
    expect(precoVigenteConcurso({ global, concurso: { ...c, precoDeCentavos: 39700 }, agora: noite19 }).deCentavos).toBe(39700);
  });

  it('promoção sem data não vale; riscado que não é maior some', () => {
    expect(precoVigenteConcurso({ global, concurso: { ...nulo, promoCentavos: 9700 }, agora: noite19 }).centavos).toBe(19700);
    expect(precoVigenteConcurso({ global, concurso: { ...nulo, precoCentavos: 29700, precoDeCentavos: 29700 }, agora: noite19 }).deCentavos).toBeNull();
  });
});

describe('preço próprio no cartão (D97)', () => {
  const global = { precoCentavos: 19700, precoDeCentavos: null };
  const c = { precoCentavos: 24700, precoDeCentavos: null, promoCentavos: 19700, promoAte: '2027-01-03', cartaoCentavos: 29700, cartaoParcelas: 10 };

  it('só entra depois da promoção', () => {
    expect(precoVigenteConcurso({ global, concurso: c, agora: new Date('2027-01-04T02:59:59Z') })).toMatchObject({ centavos: 19700, cartaoCentavos: 19700, parcelasMax: 6 });
    expect(precoVigenteConcurso({ global, concurso: c, agora: new Date('2027-01-04T03:00:00Z') })).toMatchObject({ centavos: 24700, cartaoCentavos: 29700, parcelasMax: 10 });
  });
});

describe('precoParaAluno (D85)', () => {
  const v = (centavos: number) => ({ centavos, cartaoCentavos: centavos + 5000, parcelasMax: 10 });
  it('1º concurso paga o vigente', () => {
    expect(precoParaAluno(v(29700), 19700, false)).toEqual({ centavos: 29700, comDesconto: false, cartaoCentavos: 34700, parcelasMax: 10 });
  });
  it('adicional paga o menor entre o adicional e o vigente', () => {
    expect(precoParaAluno(v(29700), 19700, true)).toEqual({ centavos: 19700, comDesconto: true, cartaoCentavos: 19700, parcelasMax: 6 });
    expect(precoParaAluno(v(19700), 19700, true)).toMatchObject({ centavos: 19700, comDesconto: true });
    expect(precoParaAluno(v(9700), 19700, true)).toMatchObject({ centavos: 9700, comDesconto: false });
  });
});
