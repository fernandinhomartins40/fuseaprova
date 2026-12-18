/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/uniao-do-oeste-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_UNIAO_DO_OESTE } from './cargos.js';
import { EDITAL_PUBLICO_UNIAO_DO_OESTE } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_UNIAO_DO_OESTE, TEMAS_DO_EDITAL_UNIAO_DO_OESTE } from './autorais.js';

export const PACOTE_UNIAO_DO_OESTE_2026: PacoteEdital = {
  slug: 'uniao-do-oeste-sc-2026',
  cargos: CARGOS_UNIAO_DO_OESTE,
  areaDoCargo: porCodigo(CARGOS_UNIAO_DO_OESTE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_UNIAO_DO_OESTE, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_UNIAO_DO_OESTE,
  unidadeLeisLocais: {
    prefixo: 'uniao-do-oeste-',
    chave: 'trilha:leis-uniao-do-oeste',
    titulo: 'Leis de União do Oeste',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_UNIAO_DO_OESTE,
  bancasDoConcurso: ['Fucap'],
  edital: EDITAL_PUBLICO_UNIAO_DO_OESTE,
};
