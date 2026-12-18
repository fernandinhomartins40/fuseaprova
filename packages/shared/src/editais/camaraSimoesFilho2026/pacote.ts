/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/simoes-filho-ba-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_SIMOES_FILHO } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_SIMOES_FILHO } from './editalPublico.js';

export const PACOTE_CAMARA_SIMOES_FILHO_2026: PacoteEdital = {
  slug: 'simoes-filho-ba-2026',
  cargos: CARGOS_CAMARA_SIMOES_FILHO,
  areaDoCargo: porCodigo(CARGOS_CAMARA_SIMOES_FILHO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_SIMOES_FILHO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'simoes-filho-',
    chave: 'trilha:leis-simoes-filho',
    titulo: 'Leis de Simões Filho',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Consulplan'],
  edital: EDITAL_PUBLICO_CAMARA_SIMOES_FILHO,
};
