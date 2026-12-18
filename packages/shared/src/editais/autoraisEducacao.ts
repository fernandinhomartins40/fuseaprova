/**
 * D82: autorais de educação (legislação e pedagogia) que vários concursos usam. As chaves são as
 * mesmas em todos os pacotes, e o id da questão vem da chave e do enunciado: importar a mesma pasta
 * (`dados/autorais/sete-barras-sp-2026/`) com outro `--concurso` só cria a seção na trilha daquele
 * concurso, sem duplicar questão. Todas reaproveitam assuntos que já existem no banco, então valem
 * para a área de educação de qualquer concurso (D53).
 */
import type { AssuntoAutoral } from './pacote.js';

const ASSUNTOS = {
  'autoral-edu-ldb': { slug: 'ldb-lei-9394', nome: 'LDB (Lei 9.394/1996)' },
  'autoral-edu-eca': {
    slug: 'estatuto-da-crianca-eca',
    nome: 'Estatuto da Criança e do Adolescente (ECA)',
  },
  'autoral-edu-legislacao': { slug: 'legislacao-educacional', nome: 'Legislação educacional' },
  'autoral-edu-inclusao': {
    slug: 'educacao-especial-inclusiva',
    nome: 'Educação especial inclusiva',
  },
  'autoral-edu-didatica': { slug: 'didatica-e-avaliacao', nome: 'Didática e avaliação' },
  'autoral-edu-desenvolvimento': {
    slug: 'desenvolvimento-e-aprendizagem',
    nome: 'Desenvolvimento e aprendizagem',
  },
  'autoral-edu-infantil': { slug: 'educacao-infantil', nome: 'Educação infantil' },
  'autoral-edu-bncc': { slug: 'bncc', nome: 'BNCC (Base Nacional Comum Curricular)' },
} as const;

export type ChaveAutoralEducacao = keyof typeof ASSUNTOS;

/** Os assuntos de educação para os cargos de cada chave (chave fora do mapa = não entra). */
export function assuntosAutoraisEducacao(
  cargos: Partial<Record<ChaveAutoralEducacao, readonly number[]>>,
): Record<string, AssuntoAutoral> {
  return Object.fromEntries(
    Object.entries(cargos).map(([chave, lista]) => [
      chave,
      { disciplina: 'especificos', ...ASSUNTOS[chave as ChaveAutoralEducacao], cargos: lista! },
    ]),
  );
}
