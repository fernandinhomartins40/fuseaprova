/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/periquito-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PERIQUITO } from './cargos.js';
import { EDITAL_PUBLICO_PERIQUITO } from './editalPublico.js';

export const PACOTE_PERIQUITO_2026: PacoteEdital = {
  slug: 'periquito-mg-2026',
  cargos: CARGOS_PERIQUITO,
  areaDoCargo: porCodigo(CARGOS_PERIQUITO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PERIQUITO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'periquito-',
    chave: 'trilha:leis-periquito',
    titulo: 'Leis de Periquito',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_PERIQUITO,
};
