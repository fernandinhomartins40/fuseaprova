/**
 * Plano da 2ª marca (docs/PLANO-SEGUNDA-MARCA.md, M1): a apostila online. Uma página por matéria do
 * cargo, com o resumo (as mini-aulas do tema) e as questões em quiz. A questão vai SEM gabarito; o
 * gabarito e a explicação só saem na resposta. Conta, cookie e produto próprios (`marca = 'apostila'`,
 * `produto = 'apostila_online'`): quem paga uma marca não ganha a outra.
 */
import { z } from 'zod';
import { CadastroEntrada, CampoCpf, CampoNome } from './auth.js';
import { Alternativas, AulaQuestao, DisciplinaResumo, Uuid, ZAreaCargo, ZLetra, ZOrigemQuestao } from './comum.js';

/** Cookie da sessão da apostila (o do Fuse Aprova é `fuse_sessao`). */
export const NOME_COOKIE_APOSTILA = 'apostila_sessao';

/** Preço padrão; o servidor lê o valor editável da configuração `preco_apostila_online`. */
export const PRECO_APOSTILA_ONLINE_CENTAVOS = 9700;

/** Aparece para o pagador e no painel da conta compartilhada do Asaas (sem o nome do Fuse Aprova). */
export function descricaoCobrancaApostilaOnline(): string {
  return 'Apostila online: resumos e questões comentadas para concurso';
}

/** D89: a apostila no cartão, em até 3x sem juros (a taxa do Asaas fica com o dono). */
export const PARCELAS_APOSTILA_MAX = 3;

/** POST /apostila/cartao: o cartão é digitado na página do Asaas; o webhook libera como no Pix. */
export const ApostilaCartaoEntrada = z.object({ parcelas: z.number().int().min(1).max(PARCELAS_APOSTILA_MAX) });
export type ApostilaCartaoEntrada = z.input<typeof ApostilaCartaoEntrada>;

export const ApostilaCargo = z.object({ id: Uuid, nome: z.string(), area: ZAreaCargo });
export type ApostilaCargo = z.infer<typeof ApostilaCargo>;

/** GET /apostila/cargos (pública): os cargos do concurso, para o cadastro e a troca de cargo. */
export const ApostilaCargosResposta = z.object({ cargos: z.array(ApostilaCargo) });
export type ApostilaCargosResposta = z.infer<typeof ApostilaCargosResposta>;

/** Cadastro, login e sair da apostila (a sessão vai no cookie `apostila_sessao`). */
export const ApostilaSessaoResposta = z.object({
  usuario: z.object({ id: Uuid, nome: z.string(), email: z.string() }),
  /** Há pedido da apostila online pago: as matérias estão liberadas. */
  comprado: z.boolean(),
});
export type ApostilaSessaoResposta = z.infer<typeof ApostilaSessaoResposta>;

/** Versão dos termos e da política da Apostila Certa (própria: o texto não é o do Fuse Aprova). */
export const VERSAO_TERMOS_APOSTILA = '2026-12-25';

export const MENSAGENS_APOSTILA_CONTA = {
  nome: 'Informe o seu nome.',
  emailExistente: 'Já existe uma conta com este e-mail. Entre com a sua senha.',
  cpfExistente: 'Este CPF já está em outra conta. Entre com o e-mail dela ou fale com o atendimento.',
  cpfJaInformado: 'O CPF desta conta já foi informado. Para corrigir, fale com o atendimento.',
} as const;

/**
 * POST /apostila/auth/cadastro (D91): conta provisória, só com nome, e-mail, celular e senha. O nome
 * completo e o CPF, exigidos na cobrança, ficam para a hora de pagar (`ApostilaDadosEntrada`).
 */
export const ApostilaCadastroEntrada = CadastroEntrada.omit({ concurso: true }).extend({
  nome: z
    .string({ required_error: MENSAGENS_APOSTILA_CONTA.nome })
    .trim()
    .max(120, 'O nome pode ter no máximo 120 caracteres.')
    .refine((n) => /\p{L}{2,}/u.test(n), MENSAGENS_APOSTILA_CONTA.nome)
    .transform((n) => n.replace(/\s+/g, ' ')),
  /** A tela nova não envia; aceito para quem estava com a página antiga aberta. */
  cpf: CampoCpf.optional(),
});
export type ApostilaCadastroEntrada = z.input<typeof ApostilaCadastroEntrada>;

/** PUT /apostila/me/dados (D91): completa a conta provisória antes do pagamento. */
export const ApostilaDadosEntrada = z.object({ nome: CampoNome, cpf: CampoCpf });
export type ApostilaDadosEntrada = z.input<typeof ApostilaDadosEntrada>;

/** GET /apostila/me */
export const ApostilaMeResposta = z.object({
  id: Uuid,
  nome: z.string(),
  email: z.string(),
  comprado: z.boolean(),
  /** D91: false = conta provisória; faltam o nome completo e o CPF para gerar a cobrança. */
  dadosCompletos: z.boolean(),
  cargo: ApostilaCargo.nullable(),
  precoCentavos: z.number().int(),
});
export type ApostilaMeResposta = z.infer<typeof ApostilaMeResposta>;

/** PATCH /apostila/me: troca o cargo (as matérias seguem o cargo). */
export const ApostilaMeAtualizarEntrada = z.object({ cargoId: Uuid });
export type ApostilaMeAtualizarEntrada = z.input<typeof ApostilaMeAtualizarEntrada>;

/** Uma matéria é um tema (assunto) da trilha do cargo. */
export const ApostilaMateriaResumo = z.object({
  id: Uuid,
  nome: z.string(),
  disciplina: DisciplinaResumo,
});
export type ApostilaMateriaResumo = z.infer<typeof ApostilaMateriaResumo>;

/** GET /apostila/materias: as matérias do cargo do aluno (sem cargo, só as comuns). */
export const ApostilaMateriasResposta = z.object({
  cargo: ApostilaCargo.nullable(),
  materias: z.array(ApostilaMateriaResumo),
});
export type ApostilaMateriasResposta = z.infer<typeof ApostilaMateriasResposta>;

/** A questão do quiz: SEM gabarito e sem explicação. */
export const ApostilaQuestao = z.object({
  id: Uuid,
  origem: ZOrigemQuestao,
  /** Ano da prova de origem (null na autoral). */
  ano: z.number().int().nullable(),
  textoApoio: z.string().nullable(),
  enunciado: z.string(),
  alternativas: Alternativas,
  /** A última marcação do aluno nesta questão (null = ainda não respondeu). */
  marcacao: z.enum(['acertou', 'errou']).nullable(),
  /** A mini-aula que ensina o tema antes desta questão (não entrega a resposta); null sem aula ou se repete a anterior. */
  aula: AulaQuestao.nullable(),
});
export type ApostilaQuestao = z.infer<typeof ApostilaQuestao>;

/** GET /apostila/materias/:id: ensina e pergunta, uma aula e uma questão por vez (sem amostra grátis, D68). */
export const ApostilaMateriaResposta = z.object({
  materia: ApostilaMateriaResumo,
  /** A dica do tema, que abre a matéria (null se o tema não tem). */
  introducao: AulaQuestao.nullable(),
  questoes: z.array(ApostilaQuestao),
});
export type ApostilaMateriaResposta = z.infer<typeof ApostilaMateriaResposta>;

/** POST /apostila/responder */
export const ApostilaResponderEntrada = z.object({ questaoId: Uuid, letra: ZLetra });
export type ApostilaResponderEntrada = z.input<typeof ApostilaResponderEntrada>;

export const ApostilaResponderResposta = z.object({
  acertou: z.boolean(),
  gabarito: ZLetra,
  explicacao: z.string(),
});
export type ApostilaResponderResposta = z.infer<typeof ApostilaResponderResposta>;

/* ------------------------------------------------------- D72: produtos extras (loja da apostila) */

export const PRODUTOS_EXTRAS_APOSTILA = [
  'apostila_simulados_10',
  'apostila_simulados_20',
  'apostila_simulados_30',
  'apostila_intensivo',
  'apostila_combo',
] as const;
export type ProdutoExtraApostila = (typeof PRODUTOS_EXTRAS_APOSTILA)[number];
export const ZProdutoExtraApostila = z.enum(PRODUTOS_EXTRAS_APOSTILA);
export const ehExtraApostila = (p: string): p is ProdutoExtraApostila =>
  (PRODUTOS_EXTRAS_APOSTILA as readonly string[]).includes(p);

/**
 * Catálogo dos extras. `creditos` = simulados que o pedido pago dá; `intensivo` = libera o
 * Intensivão. Pacotes de simulados podem ser comprados de novo (os créditos somam); intensivão e
 * combo, uma vez. Preço padrão em centavos; o servidor lê o valor editável `preco_<produto>`.
 */
export const CATALOGO_EXTRAS_APOSTILA: Record<
  ProdutoExtraApostila,
  { nome: string; descricao: string; creditos: number; intensivo: boolean; precoPadrao: number }
> = {
  apostila_simulados_10: {
    nome: '10 simulados',
    descricao: 'Provas no formato da banca, do seu cargo, com tempo, nota e gabarito comentado.',
    creditos: 10,
    intensivo: false,
    precoPadrao: 2900,
  },
  apostila_simulados_20: {
    nome: '20 simulados',
    descricao: 'O dobro de provas para treinar o ritmo até o dia da prova.',
    creditos: 20,
    intensivo: false,
    precoPadrao: 4900,
  },
  apostila_simulados_30: {
    nome: '30 simulados',
    descricao: 'Uma prova a cada dois dias até fevereiro. O melhor preço por simulado.',
    creditos: 30,
    intensivo: false,
    precoPadrao: 6700,
  },
  apostila_intensivo: {
    nome: 'Intensivão Palmital',
    descricao: 'Reta final de 30 dias: plano do dia, foco no que mais cai e caderno de erros.',
    creditos: 0,
    intensivo: true,
    precoPadrao: 6700,
  },
  apostila_combo: {
    nome: 'Combo reta final',
    descricao: 'Intensivão Palmital + 20 simulados.',
    creditos: 20,
    intensivo: true,
    precoPadrao: 9700,
  },
};

/** Pacote de simulados pode ser comprado de novo; intensivão e combo, uma vez só. */
export const produtoRepetivel = (p: ProdutoExtraApostila): boolean => !CATALOGO_EXTRAS_APOSTILA[p].intensivo;

export function descricaoCobrancaExtraApostila(p: ProdutoExtraApostila): string {
  return `Apostila Certa: ${CATALOGO_EXTRAS_APOSTILA[p].nome}`;
}

export const ProdutoParams = z.object({ produto: ZProdutoExtraApostila });

export const ApostilaLojaResposta = z.object({
  /** Simulados que ainda dá para começar (pagos menos os já começados). */
  creditos: z.number().int(),
  intensivo: z.boolean(),
  produtos: z.array(
    z.object({
      produto: ZProdutoExtraApostila,
      nome: z.string(),
      descricao: z.string(),
      precoCentavos: z.number().int(),
      /** Intensivão ou combo já pago (não aparece para comprar de novo). */
      comprado: z.boolean(),
    }),
  ),
});
export type ApostilaLojaResposta = z.infer<typeof ApostilaLojaResposta>;
