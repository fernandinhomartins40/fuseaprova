/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jorge-do-ivai-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SAO_JORGE_DO_IVAI } from './cargos.js';
import { EDITAL_PUBLICO_SAO_JORGE_DO_IVAI } from './editalPublico.js';

export const PACOTE_SAO_JORGE_DO_IVAI_2026: PacoteEdital = {
  slug: 'sao-jorge-do-ivai-pr-2026',
  cargos: CARGOS_SAO_JORGE_DO_IVAI,
  areaDoCargo: porCodigo(CARGOS_SAO_JORGE_DO_IVAI, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SAO_JORGE_DO_IVAI, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sao-jorge-do-ivai-',
    chave: 'trilha:leis-sao-jorge-do-ivai',
    titulo: 'Leis de São Jorge do Ivaí',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_SAO_JORGE_DO_IVAI,
};
