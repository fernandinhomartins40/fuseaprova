/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/tio-hugo-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_TIO_HUGO } from './cargos.js';
import { EDITAL_PUBLICO_TIO_HUGO } from './editalPublico.js';

export const PACOTE_TIO_HUGO_2026: PacoteEdital = {
  slug: 'tio-hugo-rs-2026',
  cargos: CARGOS_TIO_HUGO,
  areaDoCargo: porCodigo(CARGOS_TIO_HUGO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_TIO_HUGO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'tio-hugo-',
    chave: 'trilha:leis-tio-hugo',
    titulo: 'Leis de Tio Hugo',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Objetiva'],
  edital: EDITAL_PUBLICO_TIO_HUGO,
};
