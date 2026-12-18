/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/curitibanos-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CURITIBANOS } from './cargos.js';
import { EDITAL_PUBLICO_CURITIBANOS } from './editalPublico.js';

export const PACOTE_CURITIBANOS_2026: PacoteEdital = {
  slug: 'curitibanos-sc-2026',
  cargos: CARGOS_CURITIBANOS,
  areaDoCargo: porCodigo(CARGOS_CURITIBANOS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CURITIBANOS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'curitibanos-',
    chave: 'trilha:leis-curitibanos',
    titulo: 'Leis de Curitibanos',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_CURITIBANOS,
};
