/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-luzia-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTA_LUZIA_MG } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_LUZIA_MG } from './editalPublico.js';

export const PACOTE_SANTA_LUZIA_MG_2026: PacoteEdital = {
  slug: 'santa-luzia-mg-2026',
  cargos: CARGOS_SANTA_LUZIA_MG,
  areaDoCargo: porCodigo(CARGOS_SANTA_LUZIA_MG, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTA_LUZIA_MG, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santa-luzia-',
    chave: 'trilha:leis-santa-luzia',
    titulo: 'Leis de Santa Luzia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['COTEC/FADENOR'],
  edital: EDITAL_PUBLICO_SANTA_LUZIA_MG,
};
