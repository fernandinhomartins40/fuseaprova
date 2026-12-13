/**
 * Radar de concursos no super admin (plano de expansão, frente 3; D60 a D62): a lista da
 * semana em ordem de nota, a decisão sobre cada concurso, as fontes e a chave da IA.
 */
import { z } from 'zod';
import { DataHora, Dia, Uuid } from './comum.js';
import { Reconfirmacao } from './superadmin.js';
import { RESULTADOS_COLETA_RADAR, STATUS_RADAR, TIPOS_FONTE_RADAR } from '../dominio.js';

/* ------------------------------------------------------------------------- concursos */

export const RadarQuery = z.object({
  /** Segunda-feira da semana (padrão: a semana mais recente com concurso). */
  semana: Dia.optional(),
  status: z.enum(STATUS_RADAR).optional(),
});
export type RadarQuery = z.input<typeof RadarQuery>;

export const CargoRadar = z.object({
  nome: z.string(),
  vagas: z.number().int().nullable(),
  salarioCentavos: z.number().int().nullable(),
  escolaridade: z.string().nullable(),
});

export const RadarItem = z.object({
  id: Uuid,
  url: z.string(),
  titulo: z.string(),
  orgao: z.string().nullable(),
  municipio: z.string().nullable(),
  uf: z.string().nullable(),
  banca: z.string().nullable(),
  editalUrl: z.string().nullable(),
  cargos: z.array(CargoRadar),
  vagas: z.number().int().nullable(),
  salarioMaxCentavos: z.number().int().nullable(),
  inscricoesAte: Dia.nullable(),
  dataProva: Dia.nullable(),
  disciplinas: z.array(z.string()),
  cobertura: z.number().int().nullable(),
  nota: z.number().int().nullable(),
  notaPartes: z
    .object({ vagas: z.number(), prazo: z.number(), acervo: z.number(), cobertura: z.number() })
    .nullable(),
  status: z.enum(STATUS_RADAR),
  concursoId: Uuid.nullable(),
  fonte: z.object({ slug: z.string(), nome: z.string() }).nullable(),
  extraidoEm: DataHora.nullable(),
  semana: Dia,
  descobertoEm: DataHora,
});
export type RadarItem = z.infer<typeof RadarItem>;

export const RadarResposta = z.object({
  /** Semana mostrada (null: o radar ainda não achou nada). */
  semana: Dia.nullable(),
  /** Semanas com concurso, da mais nova para a mais velha (até 12). */
  semanas: z.array(Dia),
  itens: z.array(RadarItem),
});
export type RadarResposta = z.infer<typeof RadarResposta>;

/**
 * Decisão do super admin sobre um concurso. `aberto_no_app` pede o concurso criado pelo
 * docs/NOVO-CONCURSO.md; os outros status não levam concurso.
 */
export const RadarStatusEntrada = z.discriminatedUnion('status', [
  z.object({ status: z.literal('novo') }),
  z.object({ status: z.literal('na_fila') }),
  z.object({ status: z.literal('descartado') }),
  z.object({ status: z.literal('aberto_no_app'), concursoId: Uuid }),
]);
export type RadarStatusEntrada = z.infer<typeof RadarStatusEntrada>;

/** Pedido de coleta: as bancas dos concursos `na_fila`, para priorizar no `bancas.json` do acervo. */
export const RadarFilaResposta = z.object({
  geradoEm: DataHora,
  bancas: z.array(
    z.object({
      /** Chave da banca (como em D58), ou null quando a IA ainda não disse a banca. */
      chave: z.string().nullable(),
      nome: z.string().nullable(),
      concursos: z.array(z.object({ id: Uuid, titulo: z.string(), url: z.string(), editalUrl: z.string().nullable(), nota: z.number().int().nullable() })),
    }),
  ),
});
export type RadarFilaResposta = z.infer<typeof RadarFilaResposta>;

/* ---------------------------------------------------------------------------- fontes */

export const RadarFonte = z.object({
  id: Uuid,
  slug: z.string(),
  tipo: z.enum(TIPOS_FONTE_RADAR),
  nome: z.string(),
  url: z.string(),
  banca: z.string().nullable(),
  ativa: z.boolean(),
  ultimaColetaEm: DataHora.nullable(),
  ultimoResultado: z.enum(RESULTADOS_COLETA_RADAR).nullable(),
  ultimoErro: z.string().nullable(),
  itensUltimaColeta: z.number().int(),
});
export type RadarFonte = z.infer<typeof RadarFonte>;

export const RadarFontesResposta = z.object({ itens: z.array(RadarFonte) });
export type RadarFontesResposta = z.infer<typeof RadarFontesResposta>;

/** O conteúdo do `fontes.json` do acervo (validado item a item no servidor). */
export const RadarFontesImportarEntrada = z.object({ fontes: z.array(z.unknown()).min(1).max(500) });
export type RadarFontesImportarEntrada = z.infer<typeof RadarFontesImportarEntrada>;

export const RadarFontesImportarResposta = z.object({
  total: z.number().int(),
  ativas: z.number().int(),
  desligadas: z.number().int(),
  itens: z.array(RadarFonte),
});
export type RadarFontesImportarResposta = z.infer<typeof RadarFontesImportarResposta>;

export const RadarFonteAtivaEntrada = z.object({ ativa: z.boolean() });
export type RadarFonteAtivaEntrada = z.infer<typeof RadarFonteAtivaEntrada>;

/* ---------------------------------------------------------------------- IA do radar */

const Centavos = (max: number) => z.number().int().min(0).max(max);

export const RadarIaResposta = z.object({
  /** De onde vem a chave usada: a salva no painel, a do .env do servidor (FUSAI_API_KEY) ou nenhuma. */
  origem: z.enum(['painel', 'ambiente', 'nenhuma']),
  /** Últimos 4 caracteres da chave salva no painel (a chave inteira nunca volta). */
  chaveFinal: z.string().nullable(),
  baseUrl: z.string(),
  modelo: z.string(),
  tetoMensalCentavos: z.number().int(),
  entradaPorMilhaoCentavos: z.number().int(),
  saidaPorMilhaoCentavos: z.number().int(),
  /** Mês corrente (AAAA-MM, São Paulo) e o gasto estimado dele, pelos tokens que a IA informou. */
  mes: z.string(),
  gastoMesCentavos: z.number().int(),
  chamadasMes: z.number().int(),
  tokensEntradaMes: z.number().int(),
  tokensSaidaMes: z.number().int(),
});
export type RadarIaResposta = z.infer<typeof RadarIaResposta>;

export const RadarIaSalvarEntrada = z
  .object({
    /** Chave nova. Ausente: mantém a salva. */
    apiKey: z.string().trim().min(8, 'A chave parece curta demais.').max(500).optional(),
    /** Apaga a chave salva (o radar volta a usar a do .env, se houver). */
    removerChave: z.boolean().default(false),
    baseUrl: z
      .string()
      .trim()
      .url('Endereço inválido.')
      .regex(/^https:\/\//, 'Use um endereço https.')
      .max(300),
    modelo: z.string().trim().min(1).max(120),
    tetoMensalCentavos: Centavos(10_000_00),
    entradaPorMilhaoCentavos: Centavos(1_000_00),
    saidaPorMilhaoCentavos: Centavos(1_000_00),
    confirmacao: Reconfirmacao,
  })
  .refine((e) => !(e.apiKey && e.removerChave), { message: 'Mande a chave nova ou peça para remover, não os dois.', path: ['apiKey'] });
export type RadarIaSalvarEntrada = z.input<typeof RadarIaSalvarEntrada>;
