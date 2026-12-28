/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/novo-sao-joaquim-mt-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_NOVO_SAO_JOAQUIM } from './cargos.js';
import { EDITAL_PUBLICO_NOVO_SAO_JOAQUIM } from './editalPublico.js';

export const PACOTE_NOVO_SAO_JOAQUIM_2026: PacoteEdital = {
  slug: 'novo-sao-joaquim-mt-2026',
  cargos: CARGOS_NOVO_SAO_JOAQUIM,
  areaDoCargo: porCodigo(CARGOS_NOVO_SAO_JOAQUIM, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_NOVO_SAO_JOAQUIM, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'novo-sao-joaquim-',
    chave: 'trilha:leis-novo-sao-joaquim',
    titulo: 'Leis de Novo São Joaquim',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_NOVO_SAO_JOAQUIM,
};
