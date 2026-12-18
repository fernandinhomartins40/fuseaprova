/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/extrema-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_EXTREMA } from './cargos.js';
import { EDITAL_PUBLICO_EXTREMA } from './editalPublico.js';

export const PACOTE_EXTREMA_2026: PacoteEdital = {
  slug: 'extrema-mg-2026',
  cargos: CARGOS_EXTREMA,
  areaDoCargo: porCodigo(CARGOS_EXTREMA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_EXTREMA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'extrema-',
    chave: 'trilha:leis-extrema',
    titulo: 'Leis de Extrema',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Consulplan'],
  edital: EDITAL_PUBLICO_EXTREMA,
};
