/** D53: o pacote de dados do concurso de Vargem-SC 2026 (FEPESE). */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_VARGEM } from './cargos.js';
import { EDITAL_PUBLICO_VARGEM } from './editalPublico.js';

export const PACOTE_VARGEM_2026: PacoteEdital = {
  slug: 'vargem-sc-2026',
  cargos: CARGOS_VARGEM,
  areaDoCargo: porCodigo(CARGOS_VARGEM, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_VARGEM, 'profissoes'),
  // As autorais das leis do município entram aqui com a chave `vargem-<tema>`.
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'vargem-',
    chave: 'trilha:leis-vargem',
    titulo: 'Leis de Vargem',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  // D74: só a banca contratada.
  bancasDoConcurso: ['FEPESE'],
  edital: EDITAL_PUBLICO_VARGEM,
};
