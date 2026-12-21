/** D53: o pacote de dados do concurso de Belmonte-SC 2026 (AMEOSC). */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BELMONTE } from './cargos.js';
import { EDITAL_PUBLICO_BELMONTE } from './editalPublico.js';

export const PACOTE_BELMONTE_2026: PacoteEdital = {
  slug: 'belmonte-sc-2026',
  cargos: CARGOS_BELMONTE,
  areaDoCargo: porCodigo(CARGOS_BELMONTE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BELMONTE, 'profissoes'),
  // As autorais das leis do município entram aqui com a chave `belmonte-<tema>`.
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'belmonte-',
    chave: 'trilha:leis-belmonte',
    titulo: 'Leis de Belmonte',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  // D74: só a banca contratada.
  bancasDoConcurso: ['AMEOSC'],
  edital: EDITAL_PUBLICO_BELMONTE,
};
