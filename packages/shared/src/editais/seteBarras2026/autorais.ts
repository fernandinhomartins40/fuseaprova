/** D82: autorais de educação de Sete Barras (INDEPAC), pelo conteúdo programático de cada cargo. */
import { assuntosAutoraisEducacao } from '../autoraisEducacao.js';

const PEB = [9, 10, 11, 12, 13, 14];

export const ASSUNTOS_AUTORAIS_SETE_BARRAS = assuntosAutoraisEducacao({
  // PEB: Parte 2 (LDB); Professor Auxiliar: LDB arts. 29 a 32 e 58 a 60.
  'autoral-edu-ldb': [6, 7, ...PEB],
  // Monitor: ECA arts. 15 a 18 e 53 a 56.
  'autoral-edu-eca': [1, ...PEB],
  // CF arts. 205 a 214, Lei 13.185/2015 (bullying), Lei 13.722/2018 (Lei Lucas), Resoluções do CNE.
  'autoral-edu-legislacao': [1, 6, ...PEB],
  'autoral-edu-inclusao': [1, 6, 7, 8, ...PEB],
  'autoral-edu-didatica': PEB,
  'autoral-edu-desenvolvimento': [6, 7, 8, ...PEB],
  'autoral-edu-bncc': PEB,
  'autoral-edu-infantil': [6, 9],
  // Assistente social e equipe do CRAS: LOAS, PNAS, Tipificação e serviços do SUAS.
  'autoral-social-suas': [3],
});
