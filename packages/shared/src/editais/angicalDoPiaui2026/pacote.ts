/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/angical-do-piaui-pi-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ANGICAL_DO_PIAUI } from './cargos.js';
import { EDITAL_PUBLICO_ANGICAL_DO_PIAUI } from './editalPublico.js';

export const PACOTE_ANGICAL_DO_PIAUI_2026: PacoteEdital = {
  slug: 'angical-do-piaui-pi-2026',
  cargos: CARGOS_ANGICAL_DO_PIAUI,
  areaDoCargo: porCodigo(CARGOS_ANGICAL_DO_PIAUI, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ANGICAL_DO_PIAUI, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'angical-do-piaui-',
    chave: 'trilha:leis-angical-do-piaui',
    titulo: 'Leis de Angical do Piauí',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legatus'],
  edital: EDITAL_PUBLICO_ANGICAL_DO_PIAUI,
};
