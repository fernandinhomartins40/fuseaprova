/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itaguaje-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ITAGUAJE } from './cargos.js';
import { EDITAL_PUBLICO_ITAGUAJE } from './editalPublico.js';

export const PACOTE_ITAGUAJE_2026: PacoteEdital = {
  slug: 'itaguaje-pr-2026',
  cargos: CARGOS_ITAGUAJE,
  areaDoCargo: porCodigo(CARGOS_ITAGUAJE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ITAGUAJE, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'itaguaje-',
    chave: 'trilha:leis-itaguaje',
    titulo: 'Leis de Itaguajé',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Instituto Unicampo'],
  edital: EDITAL_PUBLICO_ITAGUAJE,
};
