/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/imbuia-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_IMBUIA } from './cargos.js';
import { EDITAL_PUBLICO_IMBUIA } from './editalPublico.js';

export const PACOTE_IMBUIA_2026: PacoteEdital = {
  slug: 'imbuia-sc-2026',
  cargos: CARGOS_IMBUIA,
  areaDoCargo: porCodigo(CARGOS_IMBUIA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_IMBUIA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'imbuia-',
    chave: 'trilha:leis-imbuia',
    titulo: 'Leis de Imbuia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['SC Treinamentos'],
  edital: EDITAL_PUBLICO_IMBUIA,
};
