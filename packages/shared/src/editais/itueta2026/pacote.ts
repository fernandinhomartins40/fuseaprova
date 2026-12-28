/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itueta-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ITUETA } from './cargos.js';
import { EDITAL_PUBLICO_ITUETA } from './editalPublico.js';

export const PACOTE_ITUETA_2026: PacoteEdital = {
  slug: 'itueta-mg-2026',
  cargos: CARGOS_ITUETA,
  areaDoCargo: porCodigo(CARGOS_ITUETA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ITUETA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'itueta-',
    chave: 'trilha:leis-itueta',
    titulo: 'Leis de Itueta',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_ITUETA,
};
