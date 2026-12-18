/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paranagua-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_PARANAGUA } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_PARANAGUA } from './editalPublico.js';

export const PACOTE_CAMARA_PARANAGUA_2026: PacoteEdital = {
  slug: 'paranagua-pr-2026',
  cargos: CARGOS_CAMARA_PARANAGUA,
  areaDoCargo: porCodigo(CARGOS_CAMARA_PARANAGUA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_PARANAGUA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'paranagua-',
    chave: 'trilha:leis-paranagua',
    titulo: 'Leis de Paranaguá',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_CAMARA_PARANAGUA,
};
