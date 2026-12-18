/**
 * D82: as autorais de educação de Sete Barras (mesma banca, INDEPAC, e a mesma Parte 2 do edital),
 * importadas também com `--concurso irapua-sp-2026`.
 */
import { assuntosAutoraisEducacao } from '../autoraisEducacao.js';

const PEB = [4, 5, 6, 7, 8];

export const ASSUNTOS_AUTORAIS_IRAPUA = assuntosAutoraisEducacao({
  'autoral-edu-ldb': PEB,
  'autoral-edu-eca': PEB,
  'autoral-edu-legislacao': PEB,
  'autoral-edu-inclusao': PEB,
  'autoral-edu-didatica': PEB,
  'autoral-edu-desenvolvimento': PEB,
  'autoral-edu-bncc': PEB,
  'autoral-edu-infantil': [4],
  // Assistente social e equipe do CRAS: LOAS, PNAS, Tipificação e serviços do SUAS.
  'autoral-social-suas': [2, 9],
});
