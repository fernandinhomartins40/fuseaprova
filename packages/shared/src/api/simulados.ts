/**
 * Simulados (PRD 5.14). Guarda: exigirAcesso. O tempo é contado no servidor.
 */
import { z } from 'zod';
import {
  CorrecaoQuestao,
  DataHora,
  Distribuicao,
  QuestaoParaAluno,
  Uuid,
  ZLetra,
  ZSlugDisciplina,
} from './comum.js';
import { MODOS_SIMULADO, SITUACOES_SIMULADO } from '../simulado.js';

export const ZModoSimulado = z.enum(MODOS_SIMULADO);
export const ZSituacaoSimulado = z.enum(SITUACOES_SIMULADO);

/** POST /simulados */
export const CriarSimuladoEntrada = z.object({
  cargoId: Uuid,
  /** D48. Sem o campo (apps antigos), vale "prova". */
  modo: ZModoSimulado.optional(),
});
export type CriarSimuladoEntrada = z.infer<typeof CriarSimuladoEntrada>;

/** POST /simulados/:id/refazer (D65): as mesmas questões, com o tempo zerado. Sem modo, vale o do original. */
export const RefazerSimuladoEntrada = z.object({ modo: ZModoSimulado.optional() });
export type RefazerSimuladoEntrada = z.infer<typeof RefazerSimuladoEntrada>;

export const RespostaSimulado = z.object({
  letra: ZLetra.nullable(),
  /** Marcada "para revisar depois" na grade 1–40. */
  revisarDepois: z.boolean(),
  /** D106: o aluno verificou a resposta; a letra não muda mais. */
  verificada: z.boolean().optional(),
});
export type RespostaSimulado = z.infer<typeof RespostaSimulado>;

/** D106: correção de uma questão verificada durante o simulado (a explicação fica para o resultado). */
export const CorrecaoSimulado = z.object({
  gabarito: ZLetra,
  acertou: z.boolean(),
  anulada: z.boolean(),
});
export type CorrecaoSimulado = z.infer<typeof CorrecaoSimulado>;

export const QuestaoDoSimulado = z.object({
  numero: z.number().int().min(1),
  bloco: ZSlugDisciplina,
  questao: QuestaoParaAluno,
});

const CargoDoSimulado = z.object({ id: Uuid, nome: z.string() });

/** Simulado em andamento (resposta de POST /simulados e de GET /simulados/:id antes da entrega). */
export const SimuladoAndamento = z.object({
  estado: z.literal('andamento'),
  id: Uuid,
  cargo: CargoDoSimulado,
  modo: ZModoSimulado,
  iniciadoEm: DataHora,
  /** Fim do prazo: 4 h na prova, 7 dias no treino. */
  terminaEm: DataHora,
  /** Relógio do servidor, para o cronômetro corrigir a diferença do aparelho. */
  agora: DataHora,
  /** Na prova, até terminaEm; no treino, o que sobra das 4 h de tela (pausa fora da prova). */
  msRestantes: z.number().int(),
  distribuicao: Distribuicao,
  questoes: z.array(QuestaoDoSimulado),
  /** Respostas salvas, por id da questão. */
  respostas: z.record(Uuid, RespostaSimulado),
  /** D106: só das questões já verificadas, por id. */
  correcoes: z.record(Uuid, CorrecaoSimulado).optional(),
});
export type SimuladoAndamento = z.infer<typeof SimuladoAndamento>;

export const DesempenhoBloco = z.object({
  bloco: ZSlugDisciplina,
  nome: z.string(),
  questoes: z.number().int(),
  acertos: z.number().int(),
  pontos: z.number(),
  pontosMaximos: z.number(),
});

export const QuestaoCorrigida = QuestaoDoSimulado.extend({
  resposta: ZLetra.nullable(),
  acertou: z.boolean(),
  /** Anulada depois do início (conta como acerto). */
  anulada: z.boolean(),
}).merge(CorrecaoQuestao);

/**
 * Resultado (resposta de POST /simulados/:id/entregar e de GET /simulados/:id depois da entrega).
 * D48: "nao_concluido" e "descartado" vêm sem nota e sem questões (o gabarito não é revelado).
 */
export const SimuladoResultado = z.object({
  estado: z.literal('entregue'),
  id: Uuid,
  cargo: CargoDoSimulado,
  modo: ZModoSimulado,
  situacao: ZSituacaoSimulado,
  respondidas: z.number().int(),
  /** Valeu XP, ofensiva e conquistas (50% ou mais respondidas). */
  recompensa: z.boolean(),
  /** D65: refeito a partir de outro simulado (sem XP nem gemas). */
  refeito: z.boolean(),
  iniciadoEm: DataHora,
  entregueEm: DataHora,
  /** Entregue sozinho quando o tempo acabou. */
  entregaAutomatica: z.boolean(),
  tempoGastoMs: z.number().int(),
  pontos: z.number(),
  pontosMaximos: z.number(),
  percentual: z.number(),
  aprovado: z.boolean(),
  /** "APROVADO" ou "ABAIXO DO MÍNIMO" */
  selo: z.string(),
  acertos: z.number().int(),
  totalQuestoes: z.number().int(),
  porBloco: z.array(DesempenhoBloco),
  xpGanho: z.number().int(),
  questoes: z.array(QuestaoCorrigida),
});
export type SimuladoResultado = z.infer<typeof SimuladoResultado>;

/** GET /simulados/:id */
export const SimuladoDetalheResposta = z.discriminatedUnion('estado', [
  SimuladoAndamento,
  SimuladoResultado,
]);
export type SimuladoDetalheResposta = z.infer<typeof SimuladoDetalheResposta>;

/** GET /simulados — histórico ("Seus simulados"). */
export const SimuladosHistoricoResposta = z.object({
  emAndamento: z
    .object({
      id: Uuid,
      terminaEm: DataHora,
      cargo: CargoDoSimulado,
      modo: ZModoSimulado,
      msRestantes: z.number().int(),
    })
    .nullable(),
  itens: z.array(
    z.object({
      id: Uuid,
      cargo: CargoDoSimulado,
      modo: ZModoSimulado,
      situacao: ZSituacaoSimulado,
      respondidas: z.number().int(),
      iniciadoEm: DataHora,
      entregueEm: DataHora,
      pontos: z.number(),
      percentual: z.number(),
      aprovado: z.boolean(),
      acertos: z.number().int(),
      totalQuestoes: z.number().int(),
      tempoGastoMs: z.number().int(),
      /** D65 */
      refeito: z.boolean(),
    }),
  ),
});
export type SimuladosHistoricoResposta = z.infer<typeof SimuladosHistoricoResposta>;

/**
 * PUT /simulados/:id/resposta — salva a letra. D106: com `verificar`, trava a letra e devolve a
 * correção; depois disso, outra letra dá 409.
 */
export const SalvarRespostaSimuladoEntrada = z.object({
  questaoId: Uuid,
  letra: ZLetra.nullable(),
  revisarDepois: z.boolean().optional(),
  verificar: z.boolean().optional(),
});
export type SalvarRespostaSimuladoEntrada = z.infer<typeof SalvarRespostaSimuladoEntrada>;

export const SalvarRespostaSimuladoResposta = z.object({
  ok: z.literal(true),
  msRestantes: z.number().int(),
  emBranco: z.number().int(),
  correcao: CorrecaoSimulado.optional(),
});
export type SalvarRespostaSimuladoResposta = z.infer<typeof SalvarRespostaSimuladoResposta>;

/** POST /simulados/:id/sinal — o treino está na tela (a cada 30 s); devolve o tempo que falta. */
export const SinalSimuladoResposta = z.object({ msRestantes: z.number().int() });
export type SinalSimuladoResposta = z.infer<typeof SinalSimuladoResposta>;

/** POST /simulados/:id/entregar — sem corpo; responde SimuladoResultado. */
export const EntregarSimuladoResposta = SimuladoResultado;
export type EntregarSimuladoResposta = SimuladoResultado;

export const TEXTO_HERO_SIMULADO = 'Simulado no formato da prova · 40 questões · 4h · mínimo 50%';
export const NOTA_SIMULADO_LEGISLACAO =
  'Conhecimentos Gerais inclui a Lei Orgânica do município e o Estatuto dos Servidores.';
export function seloSimulado(aprovado: boolean): string {
  return aprovado ? 'APROVADO' : 'ABAIXO DO MÍNIMO';
}
export const SELO_SITUACAO = { nao_concluido: 'NÃO CONCLUÍDO', descartado: 'DESCARTADO' } as const;
