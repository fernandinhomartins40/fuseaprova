/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/capao-bonito-do-sul-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAPAO_BONITO_DO_SUL } from './cargos.js';
import { EDITAL_PUBLICO_CAPAO_BONITO_DO_SUL } from './editalPublico.js';

export const PACOTE_CAPAO_BONITO_DO_SUL_2026: PacoteEdital = {
  slug: 'capao-bonito-do-sul-rs-2026',
  cargos: CARGOS_CAPAO_BONITO_DO_SUL,
  areaDoCargo: porCodigo(CARGOS_CAPAO_BONITO_DO_SUL, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAPAO_BONITO_DO_SUL, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'capao-bonito-do-sul-',
    chave: 'trilha:leis-capao-bonito-do-sul',
    titulo: 'Leis de Capão Bonito do Sul',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legalle'],
  edital: EDITAL_PUBLICO_CAPAO_BONITO_DO_SUL,
};
