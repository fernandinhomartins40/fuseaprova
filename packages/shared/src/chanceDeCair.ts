/**
 * D78: "Chance de cair" de uma questão, pelo histórico das provas da banca do concurso do aluno.
 * O servidor conta (tabelas `incidencia_questao` e `incidencia_assunto`); esta regra só classifica.
 * D106: aparece em toda questão, antes e depois de responder, como a barrinha verde, amarela ou
 * vermelha. Diz só se o tema cai muito: não dá pista da resposta.
 */

export const NIVEIS_CHANCE = ['alta', 'media', 'baixa'] as const;
export type NivelChance = (typeof NIVEIS_CHANCE)[number];

export const NOMES_NIVEL_CHANCE: Record<NivelChance, string> = {
  alta: 'Muito provável de cair',
  media: 'Provável de cair',
  baixa: 'Pouco provável de cair',
};

/**
 * Limiares (D78, revistos na D106: com o corte antigo, 2 em cada 3 questões davam "alta"). `percentil` do assunto: fração dos assuntos da mesma disciplina (e da área do
 * cargo, no específico) que caem tanto quanto ele ou mais na banca (0,2 = entre os 20% que mais caem).
 */
export const LIMIARES_CHANCE = {
  altaProvas: 3,
  altaProvasDoCargo: 2,
  /** Em 2 provas já é alta se o assunto também está entre os que mais caem. */
  altaProvasAssuntoQueCai: 2,
  altaPercentilAssunto: 0.05,
  mediaProvas: 2,
  mediaPercentilAssunto: 0.2,
  /** "O assunto está entre os que mais caem". */
  assuntoMaisCai: 0.2,
} as const;

export interface ContagemChance {
  /** Provas da banca (não retiradas) em que a questão caiu. */
  provas: number;
  /** Dessas, as da profissão do cargo do aluno (D46). */
  provasDoCargo: number;
  /** Percentil do assunto na banca (null = sem dado). */
  percentilAssunto: number | null;
}

/** O assunto está entre os 20% que mais caem na banca. */
export function assuntoMaisCai(percentil: number | null): boolean {
  return percentil !== null && percentil <= LIMIARES_CHANCE.assuntoMaisCai;
}

export function nivelChance(c: ContagemChance): NivelChance {
  const L = LIMIARES_CHANCE;
  if (
    c.provas >= L.altaProvas ||
    c.provasDoCargo >= L.altaProvasDoCargo ||
    (c.provas >= L.altaProvasAssuntoQueCai && assuntoMaisCai(c.percentilAssunto)) ||
    (c.percentilAssunto !== null && c.percentilAssunto <= L.altaPercentilAssunto)
  )
    return 'alta';
  if (
    c.provas >= L.mediaProvas ||
    (c.percentilAssunto !== null && c.percentilAssunto <= L.mediaPercentilAssunto)
  )
    return 'media';
  return 'baixa';
}

export interface DadosFraseChance {
  provas: number;
  provasDoCargo: number;
  ultimoAno: number | null;
  assuntoMaisCai: boolean;
}

/**
 * "Já caiu em 7 provas da banca do seu concurso, 3 delas para o seu cargo; a última em 2025."
 * Sem o nome da banca: as telas não citam banca (D27, política da Play Store).
 */
export function fraseChance(d: DadosFraseChance): string {
  const da = 'da banca do seu concurso';
  if (d.provas === 0) {
    const nunca = `Esta questão ainda não apareceu nas provas que temos ${da}`;
    return d.assuntoMaisCai
      ? `${nunca}, mas o assunto está entre os que mais caem nela.`
      : `${nunca}.`;
  }
  let f = d.provas === 1 ? `Caiu em 1 prova ${da}` : `Já caiu em ${d.provas} provas ${da}`;
  if (d.provasDoCargo > 0)
    f += d.provas === 1 ? ', para o seu cargo' : `, ${d.provasDoCargo} delas para o seu cargo`;
  if (d.ultimoAno) f += d.provas === 1 ? `, em ${d.ultimoAno}` : `; a última em ${d.ultimoAno}`;
  f += '.';
  if (d.assuntoMaisCai) f += ' O assunto está entre os que mais caem nela.';
  return f;
}

export const NOTA_CHANCE = 'Com base nas provas anteriores, não é garantia.';
