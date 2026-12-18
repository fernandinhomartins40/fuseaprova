/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vila-flores-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_VILA_FLORES } from './cargos.js';
import { EDITAL_PUBLICO_VILA_FLORES } from './editalPublico.js';

export const PACOTE_VILA_FLORES_2026: PacoteEdital = {
  slug: 'vila-flores-rs-2026',
  cargos: CARGOS_VILA_FLORES,
  areaDoCargo: porCodigo(CARGOS_VILA_FLORES, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_VILA_FLORES, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'vila-flores-',
    chave: 'trilha:leis-vila-flores',
    titulo: 'Leis de Vila Flores',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legalle'],
  edital: EDITAL_PUBLICO_VILA_FLORES,
};
