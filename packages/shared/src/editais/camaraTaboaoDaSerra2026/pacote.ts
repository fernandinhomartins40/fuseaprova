/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-taboao-da-serra-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_TABOAO_DA_SERRA } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_TABOAO_DA_SERRA } from './editalPublico.js';

export const PACOTE_CAMARA_TABOAO_DA_SERRA_2026: PacoteEdital = {
  slug: 'camara-taboao-da-serra-sp-2026',
  cargos: CARGOS_CAMARA_TABOAO_DA_SERRA,
  areaDoCargo: porCodigo(CARGOS_CAMARA_TABOAO_DA_SERRA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_TABOAO_DA_SERRA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'taboao-da-serra-',
    chave: 'trilha:leis-taboao-da-serra',
    titulo: 'Leis de Taboão da Serra',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Avança SP'],
  edital: EDITAL_PUBLICO_CAMARA_TABOAO_DA_SERRA,
};
