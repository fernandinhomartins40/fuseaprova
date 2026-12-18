/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/santa-teresa-es-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTA_TERESA } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_TERESA } from './editalPublico.js';

export const PACOTE_SANTA_TERESA_2026: PacoteEdital = {
  slug: 'santa-teresa-es-2026',
  cargos: CARGOS_SANTA_TERESA,
  areaDoCargo: porCodigo(CARGOS_SANTA_TERESA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTA_TERESA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santa-teresa-',
    chave: 'trilha:leis-santa-teresa',
    titulo: 'Leis de Santa Teresa',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Access'],
  edital: EDITAL_PUBLICO_SANTA_TERESA,
};
