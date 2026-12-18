/**
 * D82: as autorais de educação de Sete Barras que o edital de Braço do Trombudo também pede (CF/88,
 * LDB, ECA, teorias da aprendizagem, avaliação e planejamento), importadas com
 * `--concurso braco-do-trombudo-sc-2026`.
 */
import { assuntosAutoraisEducacao } from '../autoraisEducacao.js';

const PROFESSORES = [2, 3, 4, 5, 6];

export const ASSUNTOS_AUTORAIS_BRACO_DO_TROMBUDO = assuntosAutoraisEducacao({
  'autoral-edu-ldb': PROFESSORES,
  'autoral-edu-eca': PROFESSORES,
  'autoral-edu-legislacao': PROFESSORES,
  // Educação especial está na LDB (arts. 58 a 60), que o edital pede.
  'autoral-edu-inclusao': PROFESSORES,
  'autoral-edu-didatica': PROFESSORES,
  'autoral-edu-desenvolvimento': PROFESSORES,
  'autoral-edu-bncc': PROFESSORES,
  'autoral-edu-infantil': [4],
});
