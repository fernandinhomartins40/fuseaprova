/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/santana-do-acarau-ce-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTANA_DO_ACARAU } from './cargos.js';
import { EDITAL_PUBLICO_SANTANA_DO_ACARAU } from './editalPublico.js';

export const PACOTE_SANTANA_DO_ACARAU_2026: PacoteEdital = {
  slug: 'santana-do-acarau-ce-2026',
  cargos: CARGOS_SANTANA_DO_ACARAU,
  areaDoCargo: porCodigo(CARGOS_SANTANA_DO_ACARAU, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTANA_DO_ACARAU, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santana-do-acarau-',
    chave: 'trilha:leis-santana-do-acarau',
    titulo: 'Leis de Santana do Acaraú',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Objetiva'],
  edital: EDITAL_PUBLICO_SANTANA_DO_ACARAU,
};
