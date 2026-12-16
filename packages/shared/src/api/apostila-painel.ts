/**
 * Painel do dono da Apostila Certa (D70): /apostila/painel/*, só para a conta superadmin da marca
 * apostila, com o 2FA confirmado na sessão (o mesmo TOTP do /super, D13).
 */
import { z } from 'zod';
import { DataHora, Uuid } from './comum.js';
import { CampoEmail, CampoNome, CampoSenha } from './auth.js';
import { PRODUTOS_EXTRAS_APOSTILA } from './apostila.js';
import { Reconfirmacao } from './superadmin.js';

/** POST /apostila/painel/entrar: depois da senha, sempre o 2FA (configurar ou confirmar). */
export const PainelEntrarResposta = z.object({ proximo: z.enum(['configurar_2fa', 'confirmar_2fa']) });
export type PainelEntrarResposta = z.infer<typeof PainelEntrarResposta>;

/** POST /apostila/painel/convite: o link da CLI cria a conta do dono (uso único, 72 h). */
export const PainelConviteEntrada = z.object({
  token: z.string().min(20).max(200),
  nome: CampoNome,
  email: CampoEmail,
  senha: CampoSenha,
});
export type PainelConviteEntrada = z.input<typeof PainelConviteEntrada>;

/** GET /apostila/painel/resumo */
export const PainelResumoResposta = z.object({
  alunos: z.number().int(),
  pagos: z.number().int(),
  contasTeste: z.number().int(),
  receitaCentavos: z.number().int(),
  pixPendentes: z.number().int(),
  cadastros7d: z.number().int(),
  pagos7d: z.number().int(),
  ativos7d: z.number().int(),
  respostas: z.number().int(),
  acertos: z.number().int(),
  /** D72: vendas pagas de cada extra (pacotes de simulados, intensivão, combo); a receita já as soma. */
  extras: z.array(z.object({ nome: z.string(), vendas: z.number().int(), receitaCentavos: z.number().int() })),
  /** Os últimos 14 dias (São Paulo), do mais antigo para o mais novo. */
  dias: z.array(z.object({ dia: z.string(), cadastros: z.number().int(), pagos: z.number().int() })),
});
export type PainelResumoResposta = z.infer<typeof PainelResumoResposta>;

export const PainelAluno = z.object({
  id: Uuid,
  nome: z.string(),
  email: z.string(),
  celular: z.string().nullable(),
  cargo: z.string().nullable(),
  criadoEm: DataHora,
  situacao: z.enum(['pago', 'teste', 'pix_pendente', 'sem_pagamento', 'estornado']),
  pagoEm: DataHora.nullable(),
  respostas: z.number().int(),
  acertos: z.number().int(),
  ultimaRespostaEm: DataHora.nullable(),
  bloqueado: z.boolean(),
});
export type PainelAluno = z.infer<typeof PainelAluno>;

/** GET /apostila/painel/alunos?busca=&situacao= (até 500, os mais novos primeiro). */
export const PainelAlunosQuery = z.object({
  busca: z.string().trim().max(120).optional(),
  situacao: PainelAluno.shape.situacao.optional(),
});
export type PainelAlunosQuery = z.input<typeof PainelAlunosQuery>;
export const PainelAlunosResposta = z.object({ alunos: z.array(PainelAluno), total: z.number().int() });
export type PainelAlunosResposta = z.infer<typeof PainelAlunosResposta>;

/** GET /apostila/painel/alunos/:id: a ficha, com os pedidos e o desempenho por disciplina. */
export const PainelAlunoFicha = z.object({
  aluno: PainelAluno,
  pedidos: z.array(
    z.object({
      id: Uuid,
      produto: z.string(),
      valorCentavos: z.number().int(),
      status: z.string(),
      metodo: z.string(),
      criadoEm: DataHora,
      pagoEm: DataHora.nullable(),
    }),
  ),
  disciplinas: z.array(z.object({ nome: z.string(), respostas: z.number().int(), acertos: z.number().int() })),
  extras: z.lazy(() => PainelAlunoExtras),
});
export type PainelAlunoFicha = z.infer<typeof PainelAlunoFicha>;

/** GET /apostila/painel/pagamentos (até 500, os mais novos primeiro). */
export const PainelPagamento = z.object({
  id: Uuid,
  alunoId: Uuid,
  aluno: z.string(),
  email: z.string(),
  /** Nome do produto: "Apostila" ou o extra (D72). */
  produto: z.string(),
  valorCentavos: z.number().int(),
  status: z.string(),
  metodo: z.string(),
  criadoEm: DataHora,
  pagoEm: DataHora.nullable(),
  /** Onda 1 (16/12): o que o painel precisa para as ações de cada pagamento. */
  produtoCodigo: z.string(),
  estornadoEm: DataHora.nullable(),
  reembolsoSolicitadoEm: DataHora.nullable(),
});
export type PainelPagamento = z.infer<typeof PainelPagamento>;
export const PainelPagamentosResposta = z.object({ pagamentos: z.array(PainelPagamento) });
export type PainelPagamentosResposta = z.infer<typeof PainelPagamentosResposta>;

/** GET /apostila/painel/eu: quem está no painel e o estado do 2FA. */
export const PainelEuResposta = z.object({
  nome: z.string(),
  email: z.string(),
  doisFatoresConfigurado: z.boolean(),
  doisFatoresVerificado: z.boolean(),
});
export type PainelEuResposta = z.infer<typeof PainelEuResposta>;

/* ------------------------------------------- onda 1: gestão (16/12/2026) */

/** Produtos da marca que o painel vende ou dá de cortesia. */
export const PRODUTOS_PAINEL = ['apostila_online', ...PRODUTOS_EXTRAS_APOSTILA] as const;
export const ZProdutoPainel = z.enum(PRODUTOS_PAINEL);
export type ProdutoPainel = z.infer<typeof ZProdutoPainel>;

/** GET /apostila/painel/pagamentos?status=&busca= */
export const PainelPagamentosQuery = z.object({
  status: z.enum(['pendente', 'pago', 'vencido', 'estornado']).optional(),
  busca: z.string().trim().max(120).optional(),
});
export type PainelPagamentosQuery = z.input<typeof PainelPagamentosQuery>;

export const PainelReembolsoEntrada = z.object({
  /** Mais de 7 dias depois do pagamento: só com esta marcação. */
  foraDoPrazo: z.boolean().default(false),
  reconfirmacao: Reconfirmacao,
});
export type PainelReembolsoEntrada = z.input<typeof PainelReembolsoEntrada>;

export const PainelCortesiaEntrada = z.object({
  produto: ZProdutoPainel,
  motivo: z.string().trim().min(3, 'Escreva o motivo.').max(300),
});
export type PainelCortesiaEntrada = z.input<typeof PainelCortesiaEntrada>;

export const PainelBloqueioEntrada = z.object({ motivo: z.string().trim().min(3, 'Escreva o motivo.').max(300) });
export type PainelBloqueioEntrada = z.input<typeof PainelBloqueioEntrada>;

export const PainelLinkSenhaEntrada = z.object({ enviarEmail: z.boolean().default(true) });
export type PainelLinkSenhaEntrada = z.input<typeof PainelLinkSenhaEntrada>;
export const PainelLinkSenhaResposta = z.object({ link: z.string(), expiraEm: DataHora, emailEnviado: z.boolean() });
export type PainelLinkSenhaResposta = z.infer<typeof PainelLinkSenhaResposta>;

export const PainelReconfirmarEntrada = z.object({ reconfirmacao: Reconfirmacao });
export type PainelReconfirmarEntrada = z.input<typeof PainelReconfirmarEntrada>;

/** Resposta das ações do painel: a frase que a tela mostra. */
export const PainelAcaoResposta = z.object({ mensagem: z.string() });
export type PainelAcaoResposta = z.infer<typeof PainelAcaoResposta>;

/** Ficha: o que mais o painel mostra do aluno. */
export const PainelAlunoExtras = z.object({
  creditos: z.number().int(),
  simulados: z.number().int(),
  sessoesAtivas: z.number().int(),
  bloqueioMotivo: z.string().nullable(),
  trocasDeCargo: z.number().int(),
});
export type PainelAlunoExtras = z.infer<typeof PainelAlunoExtras>;

/** GET/PUT /apostila/painel/precos */
export const PainelPrecosResposta = z.object({
  itens: z.array(z.object({ produto: ZProdutoPainel, nome: z.string(), precoCentavos: z.number().int(), padraoCentavos: z.number().int() })),
});
export type PainelPrecosResposta = z.infer<typeof PainelPrecosResposta>;
export const PainelPrecosEntrada = z.object({
  precos: z.array(z.object({ produto: ZProdutoPainel, precoCentavos: z.number().int().min(100, 'O preço mínimo é R$ 1,00.').max(100_000) })).min(1),
  reconfirmacao: Reconfirmacao,
});
export type PainelPrecosEntrada = z.input<typeof PainelPrecosEntrada>;

/** GET /apostila/painel/auditoria: o que a equipe do painel fez. */
export const PainelAuditoriaResposta = z.object({
  itens: z.array(
    z.object({
      id: Uuid,
      acao: z.string(),
      alvo: z.string().nullable(),
      quem: z.string().nullable(),
      ip: z.string().nullable(),
      motivo: z.string().nullable(),
      em: DataHora,
    }),
  ),
});
export type PainelAuditoriaResposta = z.infer<typeof PainelAuditoriaResposta>;
