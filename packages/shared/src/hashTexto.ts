/**
 * Impressão digital do texto de uma questão (D77): acha a mesma questão em provas diferentes,
 * mesmo com HTML, acento, caixa ou pontuação diferentes. A Frente B (importação da Quest, em
 * Python) reimplementa igual: a referência e os exemplos estão em `docs/PROMPT-MULTICONCURSOS.md`.
 *
 * normalizar(t):
 *  1. `<br>`, `</p>`, `</div>` e `</li>` (com atributos ou `/`, sem diferenciar caixa) viram espaço;
 *  2. as outras tags HTML saem;
 *  3. entidades HTML decodificadas: numéricas (`&#233;`, `&#xE9;`) e as nomeadas de `ENTIDADES`;
 *     uma nomeada fora da lista vira espaço (assim nunca vira letras como "nbsp");
 *  4. Unicode NFD, sem as marcas combinantes (U+0300 a U+036F);
 *  5. minúsculas; 6. tudo fora de [a-z0-9] vira espaço; 7. espaços colapsados e trim.
 *
 * hash = sha256 hex (UTF-8) de normalizar(enunciado) + "\n" + as alternativas em ordem de letra,
 * cada uma normalizada, unidas por "\n". O texto de apoio não entra.
 */

/** Entidades nomeadas decodificadas: as básicas e as letras do Latin-1 (HTML 4). */
// prettier-ignore
const ENTIDADES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  Agrave: 'À', Aacute: 'Á', Acirc: 'Â', Atilde: 'Ã', Auml: 'Ä', Aring: 'Å',
  agrave: 'à', aacute: 'á', acirc: 'â', atilde: 'ã', auml: 'ä', aring: 'å',
  Egrave: 'È', Eacute: 'É', Ecirc: 'Ê', Euml: 'Ë', egrave: 'è', eacute: 'é', ecirc: 'ê', euml: 'ë',
  Igrave: 'Ì', Iacute: 'Í', Icirc: 'Î', Iuml: 'Ï', igrave: 'ì', iacute: 'í', icirc: 'î', iuml: 'ï',
  Ograve: 'Ò', Oacute: 'Ó', Ocirc: 'Ô', Otilde: 'Õ', Ouml: 'Ö',
  ograve: 'ò', oacute: 'ó', ocirc: 'ô', otilde: 'õ', ouml: 'ö',
  Ugrave: 'Ù', Uacute: 'Ú', Ucirc: 'Û', Uuml: 'Ü', ugrave: 'ù', uacute: 'ú', ucirc: 'û', uuml: 'ü',
  Ccedil: 'Ç', ccedil: 'ç', Ntilde: 'Ñ', ntilde: 'ñ', Yacute: 'Ý', yacute: 'ý', yuml: 'ÿ',
};

export function normalizarTextoQuestao(t: string): string {
  return t
    .replace(/<\s*(br\b[^>]*|\/\s*(p|div|li)\s*)>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&(#[0-9]+|#[xX][0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (_, e: string) => {
      if (e[0] !== '#') return ENTIDADES[e] ?? ' ';
      const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : ' ';
    })
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Texto canônico que entra no sha256 (exportado para conferência e testes). */
export function textoCanonicoQuestao(
  enunciado: string,
  alternativas: readonly { letra: string; texto: string }[],
): string {
  const alts = [...alternativas]
    .sort((a, b) => (a.letra < b.letra ? -1 : a.letra > b.letra ? 1 : 0))
    .map((a) => normalizarTextoQuestao(a.texto));
  return [normalizarTextoQuestao(enunciado), ...alts].join('\n');
}

/** sha256 hex do texto canônico (Web Crypto: Node 20+ e navegadores). */
export async function hashTexto(
  enunciado: string,
  alternativas: readonly { letra: string; texto: string }[],
): Promise<string> {
  const bytes = new TextEncoder().encode(textoCanonicoQuestao(enunciado, alternativas));
  const dig = new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes));
  return Array.from(dig, (b) => b.toString(16).padStart(2, '0')).join('');
}
