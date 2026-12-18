/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/chapeco-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CHAPECO } from './cargos.js';
import { EDITAL_PUBLICO_CHAPECO } from './editalPublico.js';

export const PACOTE_CHAPECO_2026: PacoteEdital = {
  slug: 'chapeco-sc-2026',
  cargos: CARGOS_CHAPECO,
  areaDoCargo: porCodigo(CARGOS_CHAPECO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CHAPECO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'chapeco-',
    chave: 'trilha:leis-chapeco',
    titulo: 'Leis de Chapecó',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Objetiva'],
  edital: EDITAL_PUBLICO_CHAPECO,
};
