/**
 * D77: vitrine e página pública dos concursos (sem login). Só aparecem os concursos `vendendo` ou
 * `em_preparacao` que já têm o edital público; `vendendo` com a prova já feita vira encerrado.
 */
import { z } from 'zod';
import { AREAS_CARGO, VENDAS_CONCURSO } from '../dominio.js';
import { EditalPublicoSchema } from '../editais/editalPublico.js';
import { Dia, Uuid } from './comum.js';

/** O aviso que acompanha o brasão em todo lugar (decisão do dono, 17/12/2026). */
export const AVISO_INDEPENDENTE =
  'Curso preparatório independente, sem vínculo com a prefeitura ou com a banca.';

/** Crédito que as licenças CC BY-SA exigem; os outros brasões são de domínio público ou de uso livre. */
export interface CreditoBrasao {
  local: string;
  autor: string;
  licenca: string;
  licencaUrl: string;
  fonteUrl: string;
}

const ccBySa = (
  local: string,
  autor: string,
  arquivo: string,
  versao: '3.0' | '4.0' = '4.0',
): CreditoBrasao => ({
  local,
  autor,
  licenca: `CC BY-SA ${versao}`,
  licencaUrl: `https://creativecommons.org/licenses/by-sa/${versao}/deed.pt-br`,
  fonteUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arquivo)}`,
});

/** Por nome do arquivo em `dados/brasoes/` (fontes no LEIA-ME de lá). */
export const CREDITOS_BRASAO: Readonly<Record<string, CreditoBrasao>> = {
  'blumenau-sc.png': ccBySa('Blumenau-SC', 'Josedar', 'Coat_of_arms_of_Blumenau.svg'),
  'nova-alianca-do-ivai-pr.png': ccBySa(
    'Nova Aliança do Ivaí-PR',
    'HugoHenriqueCAP',
    'Brasão_Nova_Aliança_do_Ivaí.png',
  ),
  'palmital-pr.png': ccBySa(
    'Palmital-PR',
    'Degaveio',
    'Municipio-palmital-brasao-simb-brsspr0802817800.jpg',
  ),
  'paraiso-sp.png': ccBySa('Paraíso-SP', 'Emerson Silva', 'Paraíso.PNG', '3.0'),
  'quatro-barras-pr.png': ccBySa(
    'Quatro Barras-PR',
    'Renato dos Santos',
    'Brasao_Quatro_Barras_PR.jpg',
  ),
  'salto-do-lontra-pr.png': ccBySa(
    'Salto do Lontra-PR',
    'HugoHenriqueCAP',
    'Brasão_de_Salto_do_Lontra.jpg',
  ),
  'senges-pr.png': ccBySa('Sengés-PR', 'Secretaria - Sengés', 'Brasao.senges.jpg'),
  'simoes-filho-ba.png': ccBySa('Simões Filho-BA', 'God´s Men', 'Brasão_de_Simões_Filho.png'),
};

export const creditoDoBrasao = (url: string | null): CreditoBrasao | null =>
  CREDITOS_BRASAO[url?.split('/').pop() ?? ''] ?? null;

export const ZVendaConcurso = z.enum(VENDAS_CONCURSO);

export const ConcursoVitrine = z.object({
  id: Uuid,
  slug: z.string(),
  /** "Concurso da Prefeitura de Itapema – SC" */
  titulo: z.string(),
  nome: z.string(),
  orgao: z.string(),
  banca: z.string(),
  municipio: z.string(),
  uf: z.string(),
  dataProva: Dia.nullable(),
  diasParaProva: z.number().int().nullable(),
  /** Situação de venda que vale agora (a prova já feita conta como encerrada). */
  venda: ZVendaConcurso,
  brasaoUrl: z.string().nullable(),
  inscricoes: z.object({ inicio: Dia, fim: Dia }).nullable(),
  /** true depois do último dia de inscrição (São Paulo); a prova ainda pode estar por vir. */
  inscricoesEncerradas: z.boolean(),
  /** Cargos do edital. */
  cargos: z.number().int(),
  /** Cargos com o preparatório aberto (D83); 0 quando o concurso não está à venda. */
  cargosAbertos: z.number().int(),
  vagas: z.number().int(),
  maiorSalario: z.string().nullable(),
  /** D85: preço de agora do 1º concurso (com a promoção, se valer). */
  precoCentavos: z.number().int(),
  /** D85: preço riscado ou null. */
  precoDeCentavos: z.number().int().nullable(),
  /** D85: último dia da promoção ("R$ X até DD/MM") ou null. */
  promoAte: Dia.nullable(),
  /** D97: preço no cartão e máximo de parcelas de agora. */
  cartaoCentavos: z.number().int(),
  parcelasMax: z.number().int(),
  /** D85: link do grupo de estudos do WhatsApp (grátis) ou null. */
  grupoUrl: z.string().nullable(),
});
export type ConcursoVitrine = z.infer<typeof ConcursoVitrine>;

export const VitrineResposta = z.object({ concursos: z.array(ConcursoVitrine) });
export type VitrineResposta = z.infer<typeof VitrineResposta>;

/** O cargo do app que corresponde a um cargo do edital (pelo nome). */
export const CargoPreparatorio = z.object({
  id: Uuid,
  nome: z.string(),
  area: z.enum(AREAS_CARGO),
  /** O preparatório deste cargo está aberto? */
  aberto: z.boolean(),
});
export type CargoPreparatorio = z.infer<typeof CargoPreparatorio>;

export const ConcursoPublicoResposta = ConcursoVitrine.extend({
  edital: EditalPublicoSchema,
  preparatorio: z.array(CargoPreparatorio),
});
export type ConcursoPublicoResposta = z.infer<typeof ConcursoPublicoResposta>;

export const SlugParams = z.object({ slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/) });
