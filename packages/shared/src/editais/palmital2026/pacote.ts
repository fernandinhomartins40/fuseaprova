/** D53: o pacote de dados do concurso de Palmital (o registro dos editais é `../index.ts`). */
import type { PacoteEdital } from '../pacote.js';
import { ASSUNTOS_AUTORAIS_PALMITAL } from './autorais.js';
import { CARGOS_PALMITAL } from './cargos.js';
import { AREA_DO_CARGO_PALMITAL, PROFISSOES_DO_CARGO_PALMITAL } from './cargosApp.js';
import { EDITAL_PUBLICO_PALMITAL } from './editalPublico.js';
import { TEMAS_DO_EDITAL_PALMITAL } from './trilhas.js';

export const PACOTE_PALMITAL_2026: PacoteEdital = {
  slug: 'palmital-pr-2026',
  cargos: CARGOS_PALMITAL,
  areaDoCargo: AREA_DO_CARGO_PALMITAL,
  profissoesDoCargo: PROFISSOES_DO_CARGO_PALMITAL,
  assuntosAutorais: ASSUNTOS_AUTORAIS_PALMITAL,
  // A matéria "Leis de Palmital": antes das específicas administrativas, onde estão os 4 cargos.
  unidadeLeisLocais: {
    prefixo: 'palmital-',
    chave: 'trilha:leis-palmital',
    titulo: 'Leis de Palmital',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_PALMITAL,
  // D58: só a FAU. Nada muda para Palmital.
  bancasDoConcurso: ['FAU-Unicentro'],
  edital: EDITAL_PUBLICO_PALMITAL,
};
