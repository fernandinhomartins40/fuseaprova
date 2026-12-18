/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sete-barras-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SETE_BARRAS } from './cargos.js';
import { EDITAL_PUBLICO_SETE_BARRAS } from './editalPublico.js';

export const PACOTE_SETE_BARRAS_2026: PacoteEdital = {
  slug: 'sete-barras-sp-2026',
  cargos: CARGOS_SETE_BARRAS,
  areaDoCargo: porCodigo(CARGOS_SETE_BARRAS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SETE_BARRAS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sete-barras-',
    chave: 'trilha:leis-sete-barras',
    titulo: 'Leis de Sete Barras',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['INDEPAC'],
  edital: EDITAL_PUBLICO_SETE_BARRAS,
};
