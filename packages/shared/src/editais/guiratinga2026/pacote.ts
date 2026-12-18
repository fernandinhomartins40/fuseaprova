/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/guiratinga-mt-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_GUIRATINGA } from './cargos.js';
import { EDITAL_PUBLICO_GUIRATINGA } from './editalPublico.js';

export const PACOTE_GUIRATINGA_2026: PacoteEdital = {
  slug: 'guiratinga-mt-2026',
  cargos: CARGOS_GUIRATINGA,
  areaDoCargo: porCodigo(CARGOS_GUIRATINGA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_GUIRATINGA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'guiratinga-',
    chave: 'trilha:leis-guiratinga',
    titulo: 'Leis de Guiratinga',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Selecon'],
  edital: EDITAL_PUBLICO_GUIRATINGA,
};
