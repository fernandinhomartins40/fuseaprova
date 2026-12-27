/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/solonopole-ce-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SOLONOPOLE } from './cargos.js';
import { EDITAL_PUBLICO_SOLONOPOLE } from './editalPublico.js';

export const PACOTE_SOLONOPOLE_2026: PacoteEdital = {
  slug: 'solonopole-ce-2026',
  cargos: CARGOS_SOLONOPOLE,
  areaDoCargo: porCodigo(CARGOS_SOLONOPOLE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SOLONOPOLE, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'solonopole-',
    chave: 'trilha:leis-solonopole',
    titulo: 'Leis de Solonópole',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IDIB'],
  edital: EDITAL_PUBLICO_SOLONOPOLE,
};
