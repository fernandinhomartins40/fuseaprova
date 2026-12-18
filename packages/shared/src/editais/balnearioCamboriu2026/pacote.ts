/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/balneario-camboriu-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BALNEARIO_CAMBORIU } from './cargos.js';
import { EDITAL_PUBLICO_BALNEARIO_CAMBORIU } from './editalPublico.js';

export const PACOTE_BALNEARIO_CAMBORIU_2026: PacoteEdital = {
  slug: 'balneario-camboriu-sc-2026',
  cargos: CARGOS_BALNEARIO_CAMBORIU,
  areaDoCargo: porCodigo(CARGOS_BALNEARIO_CAMBORIU, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BALNEARIO_CAMBORIU, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'balneario-camboriu-',
    chave: 'trilha:leis-balneario-camboriu',
    titulo: 'Leis de Balneário Camboriú',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FURB'],
  edital: EDITAL_PUBLICO_BALNEARIO_CAMBORIU,
};
