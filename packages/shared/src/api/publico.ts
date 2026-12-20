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
