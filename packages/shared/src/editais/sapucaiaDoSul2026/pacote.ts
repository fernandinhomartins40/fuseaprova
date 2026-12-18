/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sapucaia-do-sul-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SAPUCAIA_DO_SUL } from './cargos.js';
import { EDITAL_PUBLICO_SAPUCAIA_DO_SUL } from './editalPublico.js';

export const PACOTE_SAPUCAIA_DO_SUL_2026: PacoteEdital = {
  slug: 'sapucaia-do-sul-rs-2026',
  cargos: CARGOS_SAPUCAIA_DO_SUL,
  areaDoCargo: porCodigo(CARGOS_SAPUCAIA_DO_SUL, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SAPUCAIA_DO_SUL, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sapucaia-do-sul-',
    chave: 'trilha:leis-sapucaia-do-sul',
    titulo: 'Leis de Sapucaia do Sul',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['INQC'],
  edital: EDITAL_PUBLICO_SAPUCAIA_DO_SUL,
};
