/**
 * Painel do dono da Apostila Certa (D70): /apostila/painel/*, só para a conta superadmin da marca
 * apostila, com o 2FA confirmado na sessão (o mesmo TOTP do /super, D13).
 */
import { z } from 'zod';
import { DataHora, Uuid } from './comum.js';
import { CampoEmail, CampoNome, CampoSenha } from './auth.js';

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
