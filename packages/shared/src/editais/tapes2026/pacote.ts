/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tapes-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_TAPES } from './cargos.js';
import { EDITAL_PUBLICO_TAPES } from './editalPublico.js';

export const PACOTE_TAPES_2026: PacoteEdital = {
  slug: 'tapes-rs-2026',
  cargos: CARGOS_TAPES,
  areaDoCargo: porCodigo(CARGOS_TAPES, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_TAPES, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'tapes-',
    chave: 'trilha:leis-tapes',
    titulo: 'Leis de Tapes',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legalle'],
  edital: EDITAL_PUBLICO_TAPES,
};
