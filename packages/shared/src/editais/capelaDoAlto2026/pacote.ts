/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/capela-do-alto-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAPELA_DO_ALTO } from './cargos.js';
import { EDITAL_PUBLICO_CAPELA_DO_ALTO } from './editalPublico.js';

export const PACOTE_CAPELA_DO_ALTO_2026: PacoteEdital = {
  slug: 'capela-do-alto-sp-2026',
  cargos: CARGOS_CAPELA_DO_ALTO,
  areaDoCargo: porCodigo(CARGOS_CAPELA_DO_ALTO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAPELA_DO_ALTO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'capela-do-alto-',
    chave: 'trilha:leis-capela-do-alto',
    titulo: 'Leis de Capela do Alto',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Consulpam'],
  edital: EDITAL_PUBLICO_CAPELA_DO_ALTO,
};
