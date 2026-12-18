/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/salto-do-lontra-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SALTO_DO_LONTRA } from './cargos.js';
import { EDITAL_PUBLICO_SALTO_DO_LONTRA } from './editalPublico.js';

export const PACOTE_SALTO_DO_LONTRA_2026: PacoteEdital = {
  slug: 'salto-do-lontra-pr-2026',
  cargos: CARGOS_SALTO_DO_LONTRA,
  areaDoCargo: porCodigo(CARGOS_SALTO_DO_LONTRA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SALTO_DO_LONTRA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'salto-do-lontra-',
    chave: 'trilha:leis-salto-do-lontra',
    titulo: 'Leis de Salto do Lontra',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_SALTO_DO_LONTRA,
};
