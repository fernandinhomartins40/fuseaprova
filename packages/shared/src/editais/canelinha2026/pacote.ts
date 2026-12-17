/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/canelinha-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CANELINHA } from './cargos.js';
import { EDITAL_PUBLICO_CANELINHA } from './editalPublico.js';

export const PACOTE_CANELINHA_2026: PacoteEdital = {
  slug: 'canelinha-sc-2026',
  cargos: CARGOS_CANELINHA,
  areaDoCargo: porCodigo(CARGOS_CANELINHA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CANELINHA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'canelinha-',
    chave: 'trilha:leis-canelinha',
    titulo: 'Leis de Canelinha',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FURB'],
  edital: EDITAL_PUBLICO_CANELINHA,
};
