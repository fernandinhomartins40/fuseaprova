/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/custodia-pe-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CUSTODIA } from './cargos.js';
import { EDITAL_PUBLICO_CUSTODIA } from './editalPublico.js';

export const PACOTE_CUSTODIA_2026: PacoteEdital = {
  slug: 'custodia-pe-2026',
  cargos: CARGOS_CUSTODIA,
  areaDoCargo: porCodigo(CARGOS_CUSTODIA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CUSTODIA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'custodia-',
    chave: 'trilha:leis-custodia',
    titulo: 'Leis de Custódia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Igeduc'],
  edital: EDITAL_PUBLICO_CUSTODIA,
};
