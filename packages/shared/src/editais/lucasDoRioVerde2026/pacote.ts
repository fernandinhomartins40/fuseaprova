/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/lucas-do-rio-verde-mt-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_LUCAS_DO_RIO_VERDE } from './cargos.js';
import { EDITAL_PUBLICO_LUCAS_DO_RIO_VERDE } from './editalPublico.js';

export const PACOTE_LUCAS_DO_RIO_VERDE_2026: PacoteEdital = {
  slug: 'lucas-do-rio-verde-mt-2026',
  cargos: CARGOS_LUCAS_DO_RIO_VERDE,
  areaDoCargo: porCodigo(CARGOS_LUCAS_DO_RIO_VERDE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_LUCAS_DO_RIO_VERDE, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'lucas-do-rio-verde-',
    chave: 'trilha:leis-lucas-do-rio-verde',
    titulo: 'Leis de Lucas do Rio Verde',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Selecon'],
  edital: EDITAL_PUBLICO_LUCAS_DO_RIO_VERDE,
};
