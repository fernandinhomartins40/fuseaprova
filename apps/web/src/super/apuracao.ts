/**
 * D51: apuração do sorteio do Instagram. Lê o texto colado dos comentários do post e conta as chances:
 * cada comentário que marca 3 perfis diferentes vale 1 chance, e a mesma pessoa não pode repetir um
 * perfil que já marcou em outro comentário. Não vale marcar a si mesmo nem o perfil do promotor.
 * Funciona só no navegador: o Instagram não entrega comentários nem reposts sem um app aprovado pela Meta.
 */

export type Participante = { usuario: string; chances: number; marcados: string[]; recusados: string[] };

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

export function apurar(bruto: string, promotor: string): Participante[] {
  const prom = promotor.replace(/^@/, '').toLowerCase();
  const por = new Map<string, Participante>();
  for (const c of lerComentarios(bruto)) {
    if (c.usuario === prom) continue;
    const p = por.get(c.usuario) ?? { usuario: c.usuario, chances: 0, marcados: [], recusados: [] };
    por.set(c.usuario, p);
    const novos = [...new Set([...c.texto.matchAll(/@([a-z0-9._]{1,30})/gi)].map((m) => m[1]!.toLowerCase().replace(/\.$/, '')))].filter(
      (m) => m !== c.usuario && m !== prom && !p.marcados.includes(m),
    );
    if (novos.length >= 3) {
      p.chances += 1;
      p.marcados.push(...novos);
    } else {
      p.recusados.push(c.texto);
    }
  }
  return [...por.values()];
}

/** Sorteia `n` pessoas diferentes, com peso pelas chances. `aleatorio` devolve um número em [0, 1). */
export function sortear(lista: { usuario: string; chances: number }[], n: number, aleatorio: () => number): string[] {
  const urna = lista.flatMap((p) => Array.from({ length: p.chances }, () => p.usuario));
  const ganhadores: string[] = [];
  while (ganhadores.length < n) {
    const restantes = urna.filter((u) => !ganhadores.includes(u));
    if (!restantes.length) break;
    ganhadores.push(restantes[Math.floor(aleatorio() * restantes.length)]!);
  }
  return ganhadores;
}

/** Aleatório criptográfico do navegador (o sorteio não pode ser previsível). */
export function aleatorioSeguro(): number {
  const v = new Uint32Array(1);
  crypto.getRandomValues(v);
  return v[0]! / 2 ** 32;
}
