/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vitoria-das-missoes-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_VITORIA_DAS_MISSOES } from './cargos.js';
import { EDITAL_PUBLICO_VITORIA_DAS_MISSOES } from './editalPublico.js';

export const PACOTE_VITORIA_DAS_MISSOES_2026: PacoteEdital = {
  slug: 'vitoria-das-missoes-rs-2026',
  cargos: CARGOS_VITORIA_DAS_MISSOES,
  areaDoCargo: porCodigo(CARGOS_VITORIA_DAS_MISSOES, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_VITORIA_DAS_MISSOES, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'vitoria-das-missoes-',
    chave: 'trilha:leis-vitoria-das-missoes',
    titulo: 'Leis de Vitória das Missões',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Objetiva'],
  edital: EDITAL_PUBLICO_VITORIA_DAS_MISSOES,
};
