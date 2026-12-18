/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/lagoa-santa-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_LAGOA_SANTA } from './cargos.js';
import { EDITAL_PUBLICO_LAGOA_SANTA } from './editalPublico.js';

export const PACOTE_LAGOA_SANTA_2026: PacoteEdital = {
  slug: 'lagoa-santa-mg-2026',
  cargos: CARGOS_LAGOA_SANTA,
  areaDoCargo: porCodigo(CARGOS_LAGOA_SANTA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_LAGOA_SANTA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'lagoa-santa-',
    chave: 'trilha:leis-lagoa-santa',
    titulo: 'Leis de Lagoa Santa',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_LAGOA_SANTA,
};
