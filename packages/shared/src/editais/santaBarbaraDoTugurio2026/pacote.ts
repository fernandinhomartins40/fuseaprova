/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-barbara-do-tugurio-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTA_BARBARA_DO_TUGURIO } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_BARBARA_DO_TUGURIO } from './editalPublico.js';

export const PACOTE_SANTA_BARBARA_DO_TUGURIO_2026: PacoteEdital = {
  slug: 'santa-barbara-do-tugurio-mg-2026',
  cargos: CARGOS_SANTA_BARBARA_DO_TUGURIO,
  areaDoCargo: porCodigo(CARGOS_SANTA_BARBARA_DO_TUGURIO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTA_BARBARA_DO_TUGURIO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santa-barbara-do-tugurio-',
    chave: 'trilha:leis-santa-barbara-do-tugurio',
    titulo: 'Leis de Santa Bárbara do Tugúrio',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Auctor'],
  edital: EDITAL_PUBLICO_SANTA_BARBARA_DO_TUGURIO,
};
