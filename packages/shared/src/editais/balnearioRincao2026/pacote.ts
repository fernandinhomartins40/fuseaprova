/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/balneario-rincao-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BALNEARIO_RINCAO } from './cargos.js';
import { EDITAL_PUBLICO_BALNEARIO_RINCAO } from './editalPublico.js';

export const PACOTE_BALNEARIO_RINCAO_2026: PacoteEdital = {
  slug: 'balneario-rincao-sc-2026',
  cargos: CARGOS_BALNEARIO_RINCAO,
  areaDoCargo: porCodigo(CARGOS_BALNEARIO_RINCAO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BALNEARIO_RINCAO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'balneario-rincao-',
    chave: 'trilha:leis-balneario-rincao',
    titulo: 'Leis de Balneário Rincão',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legalle'],
  edital: EDITAL_PUBLICO_BALNEARIO_RINCAO,
};
