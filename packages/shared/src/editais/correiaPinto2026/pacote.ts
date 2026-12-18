/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/correia-pinto-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CORREIA_PINTO } from './cargos.js';
import { EDITAL_PUBLICO_CORREIA_PINTO } from './editalPublico.js';

export const PACOTE_CORREIA_PINTO_2026: PacoteEdital = {
  slug: 'correia-pinto-sc-2026',
  cargos: CARGOS_CORREIA_PINTO,
  areaDoCargo: porCodigo(CARGOS_CORREIA_PINTO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CORREIA_PINTO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'correia-pinto-',
    chave: 'trilha:leis-correia-pinto',
    titulo: 'Leis de Correia Pinto',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legalle'],
  edital: EDITAL_PUBLICO_CORREIA_PINTO,
};
