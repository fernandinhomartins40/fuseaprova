/**
 * D51: apuração do concurso cultural do Instagram. Lê o texto colado dos comentários do post e confere
 * as regras (3 perfis diferentes marcados, sem marcar a si mesmo nem o promotor, 1 participação por pessoa).
 * Funciona só no navegador: o Instagram não entrega comentários nem reposts sem um app aprovado pela Meta.
 */

export type Participacao = { usuario: string; texto: string; marcados: string[]; valida: boolean; motivo: string | null };

const PERFIL = /^@?([a-z0-9._]{1,30})$/i;
// Linhas que o Instagram mistura no texto copiado (tempo, curtidas, botões).
const RUIDO = /^(responder|reply|curtir|like|ver tradução|see translation|editado|edited|fixado|pinned|autor|author|ocultar respostas|ver respostas.*|view replies.*|\d+\s*(s|sem|w|d|h|min|m|a|y)|\d+\s+curtidas?|\d+\s+likes?|•)$/i;

/** Separa os comentários: aceita "usuario: texto" numa linha ou o nome numa linha e o texto nas seguintes. */
export function lerComentarios(bruto: string): { usuario: string; texto: string }[] {
  const saida: { usuario: string; texto: string }[] = [];
  for (const crua of bruto.split(/\r?\n/)) {
    const linha = crua.trim();
    if (!linha || RUIDO.test(linha)) continue;
    const doisPontos = /^@?([a-z0-9._]{1,30}):\s*(.+)$/i.exec(linha);
    const sozinho = PERFIL.exec(linha);
    if (doisPontos) saida.push({ usuario: doisPontos[1]!.toLowerCase(), texto: doisPontos[2]! });
    else if (sozinho && !linha.startsWith('@')) saida.push({ usuario: sozinho[1]!.toLowerCase(), texto: '' });
    else if (saida.length) saida[saida.length - 1]!.texto = `${saida[saida.length - 1]!.texto} ${linha}`.trim();
  }
  return saida.filter((c) => c.texto);
}

export function apurar(bruto: string, promotor: string): Participacao[] {
  const prom = promotor.replace(/^@/, '').toLowerCase();
  const vistos = new Map<string, Participacao>();
  for (const c of lerComentarios(bruto)) {
    if (c.usuario === prom) continue;
    const marcados = [...new Set([...c.texto.matchAll(/@([a-z0-9._]{1,30})/gi)].map((m) => m[1]!.toLowerCase().replace(/\.$/, '')))].filter(
      (m) => m !== c.usuario && m !== prom,
    );
    const resposta = c.texto.replace(/@[a-z0-9._]+/gi, '').trim();
    const motivo = marcados.length < 3 ? `marcou ${marcados.length} perfil(is) diferente(s); precisa de 3` : resposta.length < 10 ? 'sem resposta à pergunta' : null;
    const p: Participacao = { usuario: c.usuario, texto: c.texto, marcados, valida: !motivo, motivo };
    const antes = vistos.get(c.usuario);
    // 1 participação por pessoa: vale o primeiro comentário válido.
    if (!antes || (!antes.valida && p.valida)) vistos.set(c.usuario, p);
  }
  return [...vistos.values()];
}
