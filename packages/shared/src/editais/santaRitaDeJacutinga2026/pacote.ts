/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-rita-de-jacutinga-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTA_RITA_DE_JACUTINGA } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_RITA_DE_JACUTINGA } from './editalPublico.js';

export const PACOTE_SANTA_RITA_DE_JACUTINGA_2026: PacoteEdital = {
  slug: 'santa-rita-de-jacutinga-mg-2026',
  cargos: CARGOS_SANTA_RITA_DE_JACUTINGA,
  areaDoCargo: porCodigo(CARGOS_SANTA_RITA_DE_JACUTINGA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTA_RITA_DE_JACUTINGA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santa-rita-de-jacutinga-',
    chave: 'trilha:leis-santa-rita-de-jacutinga',
    titulo: 'Leis de Santa Rita de Jacutinga',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_SANTA_RITA_DE_JACUTINGA,
};
