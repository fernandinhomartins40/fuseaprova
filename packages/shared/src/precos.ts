/**
 * D23: preços editáveis pelo superadmin e cupons de desconto. O servidor calcula o valor de
 * cada Pix com estas regras; o cliente só exibe.
 */
import { diaSP } from './datas.js';
import type { TipoCupom } from './dominio.js';

/** Menor valor de uma cobrança Pix: nenhum cupom deixa o Pix abaixo disso (nem de graça). */
export const PRECO_MINIMO_CENTAVOS = 500;
/** Maior preço aceito no formulário (trava contra um zero a mais). */
export const PRECO_MAXIMO_CENTAVOS = 500_000;
/** Maior desconto percentual de um cupom. Acesso gratuito não existe. */
export const DESCONTO_MAXIMO_PERCENTUAL = 90;

export interface RegraCupom {
  tipo: TipoCupom;
  /** Percentual (1 a 90) ou centavos. */
  valor: number;
}

/** Valor final com o cupom, nunca abaixo de PRECO_MINIMO_CENTAVOS nem acima do preço base. */
export function aplicarCupom(baseCentavos: number, cupom: RegraCupom): { centavos: number; descontoCentavos: number } {
  const bruto =
    cupom.tipo === 'percentual'
      ? Math.round((baseCentavos * (100 - Math.min(cupom.valor, DESCONTO_MAXIMO_PERCENTUAL))) / 100)
      : baseCentavos - cupom.valor;
  const centavos = Math.min(baseCentavos, Math.max(PRECO_MINIMO_CENTAVOS, bruto));
  return { centavos, descontoCentavos: baseCentavos - centavos };
}

/** Código do cupom como o aluno digita: sem espaços, maiúsculo. */
export function normalizarCodigoCupom(codigo: string): string {
  return codigo.replace(/\s+/g, '').toUpperCase();
}

/** "20% de desconto" ou "R$ 50,00 de desconto". */
export function descreverCupom(cupom: RegraCupom, formatar: (centavos: number) => string): string {
  return cupom.tipo === 'percentual' ? `${cupom.valor}% de desconto` : `${formatar(cupom.valor)} de desconto`;
}

/** Parcelas do cartão quando o concurso não define outra quantidade (D43). */
export const PARCELAS_CARTAO_PADRAO = 6;

/* -------------------------------------------- preço próprio por concurso (D85) */

/** Colunas de preço de `concursos`. Tudo null = vale o preço global (D23), como sempre foi. */
export interface PrecoProprioConcurso {
  /** Preço cheio do concurso. null = o preço global do 1º concurso. */
  precoCentavos: number | null;
  /** Preço riscado. null = o riscado global (sem preço próprio) ou o cheio (na promoção). */
  precoDeCentavos: number | null;
  promoCentavos: number | null;
  /** AAAA-MM-DD: a promoção vale até o fim desse dia em São Paulo e depois volta sozinha ao cheio. */
  promoAte: string | null;
  /** D97: preço cheio no cartão. null = o mesmo do Pix. */
  cartaoCentavos?: number | null;
  /** D97: máximo de parcelas do preço cheio. null = PARCELAS_CARTAO_PADRAO. */
  cartaoParcelas?: number | null;
}

export interface PrecoVigente {
  centavos: number;
  /** Preço riscado (sempre maior que `centavos`) ou null. */
  deCentavos: number | null;
  /** Último dia da promoção que vale agora; null sem promoção. */
  promoAte: string | null;
  /** D97: preço no cartão (igual a `centavos` na promoção ou sem preço próprio no cartão). */
  cartaoCentavos: number;
  parcelasMax: number;
}

/** Preço que um concurso cobra agora de quem compra o 1º concurso. */
export function precoVigenteConcurso(o: {
  global: { precoCentavos: number; precoDeCentavos: number | null };
  concurso: PrecoProprioConcurso;
  agora: Date;
}): PrecoVigente {
  const { global, concurso: c } = o;
  const cheio = c.precoCentavos ?? global.precoCentavos;
  const naPromo = c.promoCentavos !== null && c.promoAte !== null && diaSP(o.agora) <= c.promoAte;
  const centavos = naPromo ? (c.promoCentavos ?? cheio) : cheio;
  const de = c.precoDeCentavos ?? (naPromo ? cheio : c.precoCentavos === null ? global.precoDeCentavos : null);
  return {
    centavos,
    deCentavos: de !== null && de > centavos ? de : null,
    promoAte: naPromo ? c.promoAte : null,
    cartaoCentavos: naPromo ? centavos : (c.cartaoCentavos ?? centavos),
    parcelasMax: naPromo ? PARCELAS_CARTAO_PADRAO : (c.cartaoParcelas ?? PARCELAS_CARTAO_PADRAO),
  };
}

/**
 * Quanto o aluno paga pelo concurso: quem já pagou outro concurso paga o MENOR entre o preço
 * adicional (global) e o vigente do concurso; o cupom vem por cima, depois.
 */
export function precoParaAluno(
  vigente: Pick<PrecoVigente, 'centavos' | 'cartaoCentavos' | 'parcelasMax'>,
  adicionalCentavos: number,
  jaPagouOutro: boolean,
): { centavos: number; comDesconto: boolean; cartaoCentavos: number; parcelasMax: number } {
  return jaPagouOutro && adicionalCentavos <= vigente.centavos
    ? { centavos: adicionalCentavos, comDesconto: true, cartaoCentavos: adicionalCentavos, parcelasMax: PARCELAS_CARTAO_PADRAO }
    : { centavos: vigente.centavos, comDesconto: false, cartaoCentavos: vigente.cartaoCentavos, parcelasMax: vigente.parcelasMax };
}
