/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/piratini-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PIRATINI } from './cargos.js';
import { EDITAL_PUBLICO_PIRATINI } from './editalPublico.js';

export const PACOTE_PIRATINI_2026: PacoteEdital = {
  slug: 'piratini-rs-2026',
  cargos: CARGOS_PIRATINI,
  areaDoCargo: porCodigo(CARGOS_PIRATINI, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PIRATINI, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'piratini-',
    chave: 'trilha:leis-piratini',
    titulo: 'Leis de Piratini',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Objetiva'],
  edital: EDITAL_PUBLICO_PIRATINI,
};
