/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aparecida-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_APARECIDA } from './cargos.js';
import { EDITAL_PUBLICO_APARECIDA } from './editalPublico.js';

export const PACOTE_APARECIDA_2026: PacoteEdital = {
  slug: 'aparecida-sp-2026',
  cargos: CARGOS_APARECIDA,
  areaDoCargo: porCodigo(CARGOS_APARECIDA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_APARECIDA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'aparecida-',
    chave: 'trilha:leis-aparecida',
    titulo: 'Leis de Aparecida',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Avança SP'],
  edital: EDITAL_PUBLICO_APARECIDA,
};
