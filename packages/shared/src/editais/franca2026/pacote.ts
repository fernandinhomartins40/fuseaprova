/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/franca-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_FRANCA } from './cargos.js';
import { EDITAL_PUBLICO_FRANCA } from './editalPublico.js';

export const PACOTE_FRANCA_2026: PacoteEdital = {
  slug: 'franca-sp-2026',
  cargos: CARGOS_FRANCA,
  areaDoCargo: porCodigo(CARGOS_FRANCA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_FRANCA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'franca-',
    chave: 'trilha:leis-franca',
    titulo: 'Leis de Franca',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBAM'],
  edital: EDITAL_PUBLICO_FRANCA,
};
