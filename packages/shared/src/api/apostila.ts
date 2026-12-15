/**
 * Plano da 2ª marca (docs/PLANO-SEGUNDA-MARCA.md, M1): a apostila online. Uma página por matéria do
 * cargo, com o resumo (as mini-aulas do tema) e as questões em quiz. A questão vai SEM gabarito; o
 * gabarito e a explicação só saem na resposta. Conta, cookie e produto próprios (`marca = 'apostila'`,
 * `produto = 'apostila_online'`): quem paga uma marca não ganha a outra.
 */
import { z } from 'zod';
import { Alternativas, AulaQuestao, DisciplinaResumo, Uuid, ZAreaCargo, ZLetra, ZOrigemQuestao } from './comum.js';

/** Cookie da sessão da apostila (o do Fuse Aprova é `fuse_sessao`). */
export const NOME_COOKIE_APOSTILA = 'apostila_sessao';

/** Preço padrão; o servidor lê o valor editável da configuração `preco_apostila_online`. */
export const PRECO_APOSTILA_ONLINE_CENTAVOS = 9700;

/** Aparece para o pagador e no painel da conta compartilhada do Asaas (sem o nome do Fuse Aprova). */
export function descricaoCobrancaApostilaOnline(): string {
  return 'Apostila online: resumos e questões comentadas para concurso';
}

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

/** GET /apostila/me */
export const ApostilaMeResposta = z.object({
  id: Uuid,
  nome: z.string(),
  email: z.string(),
  comprado: z.boolean(),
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
