/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-luzia-pb-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTA_LUZIA_PB } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_LUZIA_PB } from './editalPublico.js';

export const PACOTE_SANTA_LUZIA_PB_2026: PacoteEdital = {
  slug: 'santa-luzia-pb-2026',
  cargos: CARGOS_SANTA_LUZIA_PB,
  areaDoCargo: porCodigo(CARGOS_SANTA_LUZIA_PB, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTA_LUZIA_PB, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santa-luzia-',
    chave: 'trilha:leis-santa-luzia',
    titulo: 'Leis de Santa Luzia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['EDUCA-PB'],
  edital: EDITAL_PUBLICO_SANTA_LUZIA_PB,
};
