/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/kalore-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_KALORE } from './cargos.js';
import { EDITAL_PUBLICO_KALORE } from './editalPublico.js';

export const PACOTE_KALORE_2026: PacoteEdital = {
  slug: 'kalore-pr-2026',
  cargos: CARGOS_KALORE,
  areaDoCargo: porCodigo(CARGOS_KALORE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_KALORE, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'kalore-',
    chave: 'trilha:leis-kalore',
    titulo: 'Leis de Kaloré',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Univida'],
  edital: EDITAL_PUBLICO_KALORE,
};
