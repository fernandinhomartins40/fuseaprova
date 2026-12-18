/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-pinhao-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_PINHAO } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_PINHAO } from './editalPublico.js';

export const PACOTE_CAMARA_PINHAO_2026: PacoteEdital = {
  slug: 'camara-pinhao-pr-2026',
  cargos: CARGOS_CAMARA_PINHAO,
  areaDoCargo: porCodigo(CARGOS_CAMARA_PINHAO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_PINHAO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'pinhao-',
    chave: 'trilha:leis-pinhao',
    titulo: 'Leis de Pinhão',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['OMNI'],
  edital: EDITAL_PUBLICO_CAMARA_PINHAO,
};
