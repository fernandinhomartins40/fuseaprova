/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/parnaiba-pi-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PARNAIBA } from './cargos.js';
import { EDITAL_PUBLICO_PARNAIBA } from './editalPublico.js';

export const PACOTE_PARNAIBA_2026: PacoteEdital = {
  slug: 'parnaiba-pi-2026',
  cargos: CARGOS_PARNAIBA,
  areaDoCargo: porCodigo(CARGOS_PARNAIBA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PARNAIBA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'parnaiba-',
    chave: 'trilha:leis-parnaiba',
    titulo: 'Leis de Parnaíba',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Igeduc'],
  edital: EDITAL_PUBLICO_PARNAIBA,
};
