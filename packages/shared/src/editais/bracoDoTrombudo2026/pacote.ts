/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/braco-do-trombudo-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BRACO_DO_TROMBUDO } from './cargos.js';
import { EDITAL_PUBLICO_BRACO_DO_TROMBUDO } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_BRACO_DO_TROMBUDO } from './autorais.js';
import { TEMAS_DO_EDITAL_BRACO_DO_TROMBUDO } from './temas.js';

export const PACOTE_BRACO_DO_TROMBUDO_2026: PacoteEdital = {
  slug: 'braco-do-trombudo-sc-2026',
  cargos: CARGOS_BRACO_DO_TROMBUDO,
  areaDoCargo: porCodigo(CARGOS_BRACO_DO_TROMBUDO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BRACO_DO_TROMBUDO, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_BRACO_DO_TROMBUDO,
  unidadeLeisLocais: {
    prefixo: 'braco-do-trombudo-',
    chave: 'trilha:leis-braco-do-trombudo',
    titulo: 'Leis de Braço do Trombudo',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_BRACO_DO_TROMBUDO,
  bancasDoConcurso: ['Actio'],
  edital: EDITAL_PUBLICO_BRACO_DO_TROMBUDO,
};
