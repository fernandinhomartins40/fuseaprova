/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/major-gercino-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_MAJOR_GERCINO } from './cargos.js';
import { EDITAL_PUBLICO_MAJOR_GERCINO } from './editalPublico.js';

export const PACOTE_MAJOR_GERCINO_2026: PacoteEdital = {
  slug: 'major-gercino-sc-2026',
  cargos: CARGOS_MAJOR_GERCINO,
  areaDoCargo: porCodigo(CARGOS_MAJOR_GERCINO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_MAJOR_GERCINO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'major-gercino-',
    chave: 'trilha:leis-major-gercino',
    titulo: 'Leis de Major Gercino',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FURB'],
  edital: EDITAL_PUBLICO_MAJOR_GERCINO,
};
