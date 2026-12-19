/**
 * MCP (/api/mcp): a IA usa as mesmas rotas do painel, com as mesmas validações e auditoria,
 * agindo como o superadmin que criou a chave. Cada chave tem grupos de permissão; a leitura vem sempre.
 * Rota que não está no mapa abaixo fica fora da IA (é o padrão seguro para rotas novas).
 */
import { z } from 'zod';
import { DataHora, Uuid } from './comum.js';
import { Reconfirmacao } from './superadmin.js';

export const GRUPOS_IA = ['cupons', 'alunos', 'comunicacao', 'precos', 'conteudo', 'configuracoes'] as const;
export type GrupoIa = (typeof GRUPOS_IA)[number];

export const NOMES_GRUPOS_IA: Record<GrupoIa | 'leitura', string> = {
  leitura: 'Leitura (vendas, alunos, pagamentos, cupons, conteúdo)',
  cupons: 'Cupons de desconto',
  alunos: 'Alunos e acesso (liberar, bloquear, aprovar pagamento manual)',
  comunicacao: 'Comunicação (e-mail e notificação)',
  precos: 'Preços',
  conteudo: 'Conteúdo (concursos, questões, trilhas, edital)',
  configuracoes: 'Configurações do produto (avisos e manutenção)',
};

/** Rotas que mudam algo e o grupo que libera cada uma. GET é sempre leitura. */
const ESCRITA_IA: Record<string, GrupoIa> = {
  superCupomCriar: 'cupons',
  superCupomAtualizar: 'cupons',
  superPrecosSalvar: 'precos',
  superConcursoPrecoSalvar: 'precos',
  superConcursoGrupoSalvar: 'precos',
  superComunicacaoPrevia: 'comunicacao',
  superComunicacaoCriar: 'comunicacao',
  superComunicacaoCancelar: 'comunicacao',
  superComunicacaoRetomar: 'comunicacao',
  superConfiguracoesSalvar: 'configuracoes',
  superUsuarioEditar: 'alunos',
  superUsuarioForcarSenha: 'alunos',
  superUsuarioBloquear: 'alunos',
  superUsuarioDesbloquear: 'alunos',
  superUsuarioConcursoLiberar: 'alunos',
  superUsuarioConcursoRevogar: 'alunos',
  superUsuarioTesteLiberar: 'alunos',
  superUsuarioTesteRevogar: 'alunos',
  superUsuarioRevogarSessao: 'alunos',
  superAprovarManual: 'alunos',
  superPagamentoAprovarManual: 'alunos',
  superPagamentoLiberar: 'alunos',
  superPagamentoConciliar: 'alunos',
  superConciliarLote: 'alunos',
  superPagamentoCancelarPix: 'alunos',
  superPagamentoReenviarEmail: 'alunos',
  superWebhookReprocessar: 'alunos',
  superAsaasTestar: 'alunos',
};

/**
 * Grupo que libera a rota para a IA (null = a IA nunca usa). Só rotas do painel (superadmin e conteúdo).
 * Ficam fora: estorno e reembolso, exportar e anonimizar dados, papel, equipe, 2FA, as próprias chaves
 * e upload (a IA não manda arquivo).
 */
export function grupoDaRotaIa(nome: string, def: { metodo: string; guarda: string; caminho: string }): GrupoIa | 'leitura' | null {
  if (def.guarda !== 'superadmin' && def.guarda !== 'conteudo') return null;
  if (/2fa|uploads|comprovantes|\/super\/ia\//.test(def.caminho)) return null;
  if (def.metodo === 'GET') return 'leitura';
  if (def.guarda === 'conteudo') return 'conteudo';
  return ESCRITA_IA[nome] ?? null;
}

export const ChaveIaItem = z.object({
  id: Uuid,
  nome: z.string(),
  prefixo: z.string(),
  permissoes: z.array(z.enum(GRUPOS_IA)),
  criadoPor: z.string(),
  criadoEm: DataHora,
  ultimoUsoEm: DataHora.nullable(),
  revogadaEm: DataHora.nullable(),
});
export type ChaveIaItem = z.infer<typeof ChaveIaItem>;

export const ChavesIaResposta = z.object({ itens: z.array(ChaveIaItem), endereco: z.string() });
export type ChavesIaResposta = z.infer<typeof ChavesIaResposta>;

export const ChaveIaCriarEntrada = z.object({
  nome: z.string().trim().min(2, 'Dê um nome para a chave.').max(60),
  permissoes: z.array(z.enum(GRUPOS_IA)).max(GRUPOS_IA.length),
  confirmacao: Reconfirmacao,
});
export type ChaveIaCriarEntrada = z.input<typeof ChaveIaCriarEntrada>;

export const ChaveIaCriarResposta = z.object({
  chave: ChaveIaItem,
  /** A chave inteira: aparece só agora. */
  token: z.string(),
  endereco: z.string(),
});
export type ChaveIaCriarResposta = z.infer<typeof ChaveIaCriarResposta>;
