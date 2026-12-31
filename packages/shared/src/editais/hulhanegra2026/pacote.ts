/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/hulha-negra-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_HULHA_NEGRA } from './cargos.js';
import { EDITAL_PUBLICO_HULHA_NEGRA } from './editalPublico.js';

export const PACOTE_HULHA_NEGRA_2026: PacoteEdital = {
  slug: 'hulha-negra-rs-2026',
  cargos: CARGOS_HULHA_NEGRA,
  areaDoCargo: porCodigo(CARGOS_HULHA_NEGRA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_HULHA_NEGRA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'hulha-negra-',
    chave: 'trilha:leis-hulha-negra',
    titulo: 'Leis de Hulha Negra',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Fundatec'],
  edital: EDITAL_PUBLICO_HULHA_NEGRA,
};
