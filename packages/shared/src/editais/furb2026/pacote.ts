/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/furb-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_FURB } from './cargos.js';
import { EDITAL_PUBLICO_FURB } from './editalPublico.js';

export const PACOTE_FURB_2026: PacoteEdital = {
  slug: 'furb-sc-2026',
  cargos: CARGOS_FURB,
  areaDoCargo: porCodigo(CARGOS_FURB, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_FURB, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'blumenau-',
    chave: 'trilha:leis-blumenau',
    titulo: 'Leis de Blumenau',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FURB'],
  edital: EDITAL_PUBLICO_FURB,
};
