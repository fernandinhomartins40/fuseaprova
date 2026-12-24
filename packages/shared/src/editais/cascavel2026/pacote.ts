/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/cascavel-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CASCAVEL } from './cargos.js';
import { EDITAL_PUBLICO_CASCAVEL } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_CASCAVEL } from './autorais.js';
import { TEMAS_DO_EDITAL_CASCAVEL } from './temas.js';

export const PACOTE_CASCAVEL_2026: PacoteEdital = {
  slug: 'cascavel-pr-2026',
  cargos: CARGOS_CASCAVEL,
  areaDoCargo: porCodigo(CARGOS_CASCAVEL, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CASCAVEL, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_CASCAVEL,
  unidadeLeisLocais: {
    prefixo: 'cascavel-',
    chave: 'trilha:leis-cascavel',
    titulo: 'Leis de Cascavel',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_CASCAVEL,
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_CASCAVEL,
};
