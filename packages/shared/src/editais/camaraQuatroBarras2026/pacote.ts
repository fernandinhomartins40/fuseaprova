/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-quatro-barras-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_QUATRO_BARRAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_QUATRO_BARRAS } from './editalPublico.js';

export const PACOTE_CAMARA_QUATRO_BARRAS_2026: PacoteEdital = {
  slug: 'camara-quatro-barras-pr-2026',
  cargos: CARGOS_CAMARA_QUATRO_BARRAS,
  areaDoCargo: porCodigo(CARGOS_CAMARA_QUATRO_BARRAS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_QUATRO_BARRAS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'quatro-barras-',
    chave: 'trilha:leis-quatro-barras',
    titulo: 'Leis de Quatro Barras',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Consulpam'],
  edital: EDITAL_PUBLICO_CAMARA_QUATRO_BARRAS,
};
