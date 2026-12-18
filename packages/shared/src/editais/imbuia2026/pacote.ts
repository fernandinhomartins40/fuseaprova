/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/imbuia-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_IMBUIA } from './cargos.js';
import { EDITAL_PUBLICO_IMBUIA } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_IMBUIA } from './autorais.js';
import { TEMAS_DO_EDITAL_IMBUIA } from './temas.js';

export const PACOTE_IMBUIA_2026: PacoteEdital = {
  slug: 'imbuia-sc-2026',
  cargos: CARGOS_IMBUIA,
  areaDoCargo: porCodigo(CARGOS_IMBUIA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_IMBUIA, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_IMBUIA,
  unidadeLeisLocais: {
    prefixo: 'imbuia-',
    chave: 'trilha:leis-imbuia',
    titulo: 'Leis de Imbuia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_IMBUIA,
  bancasDoConcurso: ['SC Treinamentos'],
  edital: EDITAL_PUBLICO_IMBUIA,
};
