/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/penapolis-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PENAPOLIS } from './cargos.js';
import { EDITAL_PUBLICO_PENAPOLIS } from './editalPublico.js';

export const PACOTE_PENAPOLIS_2026: PacoteEdital = {
  slug: 'penapolis-sp-2026',
  cargos: CARGOS_PENAPOLIS,
  areaDoCargo: porCodigo(CARGOS_PENAPOLIS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PENAPOLIS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'penapolis-',
    chave: 'trilha:leis-penapolis',
    titulo: 'Leis de Penápolis',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['GL Consultoria'],
  edital: EDITAL_PUBLICO_PENAPOLIS,
};
