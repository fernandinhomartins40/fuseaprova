/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/barra-do-garcas-mt-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BARRA_DO_GARCAS } from './cargos.js';
import { EDITAL_PUBLICO_BARRA_DO_GARCAS } from './editalPublico.js';

export const PACOTE_BARRA_DO_GARCAS_2026: PacoteEdital = {
  slug: 'barra-do-garcas-mt-2026',
  cargos: CARGOS_BARRA_DO_GARCAS,
  areaDoCargo: porCodigo(CARGOS_BARRA_DO_GARCAS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BARRA_DO_GARCAS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'barra-do-garcas-',
    chave: 'trilha:leis-barra-do-garcas',
    titulo: 'Leis de Barra do Garças',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Selecon'],
  edital: EDITAL_PUBLICO_BARRA_DO_GARCAS,
};
