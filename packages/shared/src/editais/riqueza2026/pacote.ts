/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/riqueza-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_RIQUEZA } from './cargos.js';
import { EDITAL_PUBLICO_RIQUEZA } from './editalPublico.js';

export const PACOTE_RIQUEZA_2026: PacoteEdital = {
  slug: 'riqueza-sc-2026',
  cargos: CARGOS_RIQUEZA,
  areaDoCargo: porCodigo(CARGOS_RIQUEZA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_RIQUEZA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'riqueza-',
    chave: 'trilha:leis-riqueza',
    titulo: 'Leis de Riqueza',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_RIQUEZA,
};
