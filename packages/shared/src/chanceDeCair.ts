/**
 * D78: "Chance de cair" de uma questão, pelo histórico das provas da banca do concurso do aluno.
 * O servidor conta (tabelas `incidencia_questao` e `incidencia_assunto`); esta regra só classifica.
 * O selo aparece depois de responder, nunca antes (não pode virar dica da resposta).
 */

export const NIVEIS_CHANCE = ['alta', 'media', 'baixa'] as const;
export type NivelChance = (typeof NIVEIS_CHANCE)[number];

export const NOMES_NIVEL_CHANCE: Record<NivelChance, string> = {
  alta: 'Alta',
  media: 'Média',
  baixa: 'Baixa',
};

/**
 * Limiares (D78). `percentil` do assunto: fração dos assuntos da mesma disciplina (e da área do
 * cargo, no específico) que caem tanto quanto ele ou mais na banca (0,2 = entre os 20% que mais caem).
 */
export const LIMIARES_CHANCE = {
  altaProvas: 3,
  altaProvasDoCargo: 2,
  altaPercentilAssunto: 0.2,
  mediaProvas: 2,
  mediaPercentilAssunto: 0.5,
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
  return percentil !== null && percentil <= LIMIARES_CHANCE.altaPercentilAssunto;
}

export function nivelChance(c: ContagemChance): NivelChance {
  const L = LIMIARES_CHANCE;
  if (c.provas >= L.altaProvas || c.provasDoCargo >= L.altaProvasDoCargo || assuntoMaisCai(c.percentilAssunto))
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
  /** Nome da banca para o aluno ("FURB"); null = "dessa banca". */
  banca: string | null;
  assuntoMaisCai: boolean;
}

/** "Já caiu em 7 provas da FURB, 3 delas para o seu cargo; a última em 2025." */
export function fraseChance(d: DadosFraseChance): string {
  const da = d.banca ? `da ${d.banca}` : 'dessa banca';
  let f =
    d.provas === 1 ? `Caiu em 1 prova ${da}` : `Já caiu em ${d.provas} provas ${da}`;
  if (d.provasDoCargo > 0)
    f += d.provas === 1 ? ', para o seu cargo' : `, ${d.provasDoCargo} delas para o seu cargo`;
  if (d.ultimoAno) f += d.provas === 1 ? `, em ${d.ultimoAno}` : `; a última em ${d.ultimoAno}`;
  f += '.';
  if (d.assuntoMaisCai) f += ' O assunto está entre os que mais caem nessa banca.';
  return f;
}

export const NOTA_CHANCE = 'Com base nas provas anteriores, não é garantia.';
