/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vera-cruz-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_VERA_CRUZ } from './cargos.js';
import { EDITAL_PUBLICO_VERA_CRUZ } from './editalPublico.js';

export const PACOTE_VERA_CRUZ_2026: PacoteEdital = {
  slug: 'vera-cruz-rs-2026',
  cargos: CARGOS_VERA_CRUZ,
  areaDoCargo: porCodigo(CARGOS_VERA_CRUZ, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_VERA_CRUZ, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'vera-cruz-',
    chave: 'trilha:leis-vera-cruz',
    titulo: 'Leis de Vera Cruz',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Instituto Legalle'],
  edital: EDITAL_PUBLICO_VERA_CRUZ,
};
