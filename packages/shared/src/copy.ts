/**
 * Textos-chave (PRD 11) e frases usadas em mais de um lugar.
 * Mensagens de erro da API ficam em `api/erros.ts`.
 */
import { escolher, rngPadrao, type Rng } from './aleatorio.js';
import { diaSP, formatarDiaMes, somarDias } from './datas.js';
import type { Letra } from './dominio.js';

export const NOME_PRODUTO = 'Fuse Aprova';

export const AVISO_EDITAL =
  'Quando o edital sair, as trilhas e os simulados se ajustam ao seu cargo, sem custo extra.';

/** D45: o aviso do app depois que o edital sai (o de cima ficaria velho). */
export const AVISO_EDITAL_PUBLICADO =
  'O edital saiu: seus simulados seguem a prova do seu cargo, e você pode estudar também outras áreas, sem custo extra.';

/** O aviso certo para o status do concurso. */
export function avisoEditalDoStatus(status: string): string {
  return status === 'aguardando_edital' ? AVISO_EDITAL : AVISO_EDITAL_PUBLICADO;
}

/**
 * D26: quem vende e quem controla os dados (CDC; Decreto 7.962/2013, art. 2º; LGPD, arts. 9º e 41).
 * Dados públicos do cartão CNPJ. Mudou o contrato social? Atualize aqui e a versão dos termos.
 */
export const EMPRESA = {
  razaoSocial: 'FUSE AGENCIA LTDA',
  cnpj: '42.761.086/0001-15',
  endereco: 'Rua Antonio Gregorio Ferreira, 298, Conradinho, Guarapuava/PR, CEP 85055-270',
  encarregado: 'Luiz Fernando Martins Oliveira',
  foro: 'Guarapuava/PR',
} as const;

export const RODAPE_LEGAL =
  'Fuse Aprova é um produto privado e independente. Não representa nenhuma entidade governamental, órgão público ou banca organizadora.';

export const TITULOS_ACERTO = [
  'Mandou bem!',
  'Isso aí!',
  'Certinho!',
  'Boa, {nome}!',
  'Tá voando!',
] as const;

/** Primeiro nome, para "Boa, Marina!". */
export function primeiroNome(nome: string): string {
  return nome.trim().split(/\s+/)[0] ?? '';
}

/** Título da folha de acerto, sorteado entre as variações. */
export function tituloAcerto(nome: string | null | undefined, rng: Rng = rngPadrao): string {
  const pn = nome ? primeiroNome(nome) : '';
  const opcoes = pn ? TITULOS_ACERTO : TITULOS_ACERTO.filter((t) => !t.includes('{nome}'));
  return escolher(opcoes, rng)!.replace('{nome}', pn);
}

/** Título da folha de erro: sempre "Resposta correta: X", sem frases de culpa. */
export function tituloErro(gabarito: Letra): string {
  return `Resposta correta: ${gabarito}`;
}

export const LINHA_REVISAO_AMANHA = 'Essa questão volta na sua revisão amanhã';

export const TEXTO_REVISAO_VAZIA = 'Nada para revisar hoje. Que tal uma lição nova?';
export const TEXTO_LIGA_VAZIA = 'Complete 1 lição para entrar na liga desta semana';
export const TEXTO_SAIR_LICAO = 'Quer mesmo sair? Você perde o progresso desta lição.';
export const TEXTO_PIX_STATUS =
  'Aguardando pagamento… o acesso libera sozinho assim que o Pix cair';
export const TEXTO_PIX_EXPIRADO = 'Esse Pix expirou.';
export const TEXTO_PIX_ERRO =
  'Não foi possível gerar o Pix agora. Tente de novo em alguns minutos.';
export const TEXTO_EDITAL_SAIU = 'O edital saiu! Confirme seu cargo';
export const TEXTO_OFENSIVA_ZEROU = 'Sua ofensiva zerou';
export const TEXTO_PROTETOR_SALVOU = 'O protetor salvou sua ofensiva!';
export const TITULO_BOAS_VINDAS = 'Estude para concursos com questões de provas anteriores';

export const LEMBRETES_PUSH = [
  'A Capi está te esperando. 5 minutinhos e a ofensiva continua!',
  'Sua ofensiva de {n} dias está em risco.',
] as const;

/** Texto do lembrete diário. Com ofensiva ≥ 2, avisa o risco. */
export function textoLembrete(ofensiva: number): string {
  return ofensiva >= 2 ? LEMBRETES_PUSH[1].replace('{n}', String(ofensiva)) : LEMBRETES_PUSH[0];
}

export function textoTerminaEmDias(dias: number): string {
  if (dias <= 1) return 'termina hoje';
  return `termina em ${dias} dias`;
}

export function textoRegraLiga(dias: number): string {
  return `Os 3 primeiros sobem de liga · ${textoTerminaEmDias(dias)}`;
}

export function textoQuestoesParaHoje(n: number): string {
  return n === 1 ? '1 questão para hoje' : `${n} questões para hoje`;
}

/** Tela Revisar sem pendências: "3 questões voltam amanhã" / "1 questão volta em 05/11". */
export function textoRevisaoAgendada(n: number, proximaEm: Date, agora: Date): string {
  const dia = diaSP(proximaEm);
  const quando =
    dia <= diaSP(agora)
      ? 'hoje'
      : dia === somarDias(diaSP(agora), 1)
        ? 'amanhã'
        : `em ${formatarDiaMes(dia)}`;
  return n === 1 ? `1 questão volta ${quando}` : `${n} questões voltam ${quando}`;
}

export function textoFaltamParaBau(n: number): string {
  return n === 1 ? 'Falta 1 lição para o baú!' : `Faltam ${n} lições para o baú!`;
}

/** Frase motivacional da tela de Ofensiva. */
export function fraseOfensiva(ofensiva: number): string {
  if (ofensiva <= 1) return 'Começou! Volte amanhã para manter a chama acesa.';
  if (ofensiva < 7) return 'Constância é o que aprova. Continue assim!';
  if (ofensiva < 30) return 'Você está criando o hábito. A prova sente isso!';
  return 'Ofensiva de respeito! Ninguém segura você.';
}

export interface OrigemExibicao {
  origem: 'fau_real' | 'autoral';
  orgao?: string | null;
  ano?: number | null;
}

/** Chip de origem: "Prova anterior · {Ano}" ou "Questão autoral Fuse". */
export function textoChipOrigem(o: OrigemExibicao): string {
  if (o.origem === 'autoral') return 'Questão autoral Fuse';
  return ['Prova anterior', o.ano ? String(o.ano) : null].filter(Boolean).join(' · ');
}

/** Status do edital para o cartão do Perfil. */
export function textoStatusEdital(
  status: 'aguardando_edital' | 'edital_publicado' | 'prova_realizada' | 'homologado',
  dataProvaBR?: string | null,
): string {
  if (dataProvaBR && (status === 'edital_publicado' || status === 'aguardando_edital')) {
    return `prova em ${dataProvaBR}`;
  }
  switch (status) {
    case 'aguardando_edital':
      return 'em elaboração';
    case 'edital_publicado':
      return 'publicado: veja seus cargos';
    case 'prova_realizada':
      return 'prova realizada';
    case 'homologado':
      return 'concurso homologado';
  }
}
