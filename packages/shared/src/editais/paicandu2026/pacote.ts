/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paicandu-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PAICANDU } from './cargos.js';
import { EDITAL_PUBLICO_PAICANDU } from './editalPublico.js';

export const PACOTE_PAICANDU_2026: PacoteEdital = {
  slug: 'paicandu-pr-2026',
  cargos: CARGOS_PAICANDU,
  areaDoCargo: porCodigo(CARGOS_PAICANDU, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PAICANDU, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'paicandu-',
    chave: 'trilha:leis-paicandu',
    titulo: 'Leis de Paiçandu',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Instituto Unicampo'],
  edital: EDITAL_PUBLICO_PAICANDU,
};
