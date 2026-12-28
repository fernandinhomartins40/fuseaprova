/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/patis-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PATIS } from './cargos.js';
import { EDITAL_PUBLICO_PATIS } from './editalPublico.js';

export const PACOTE_PATIS_2026: PacoteEdital = {
  slug: 'patis-mg-2026',
  cargos: CARGOS_PATIS,
  areaDoCargo: porCodigo(CARGOS_PATIS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PATIS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'patis-',
    chave: 'trilha:leis-patis',
    titulo: 'Leis de Patis',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Cotec-Fadenor'],
  edital: EDITAL_PUBLICO_PATIS,
};
