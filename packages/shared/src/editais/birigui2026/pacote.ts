/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/birigui-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BIRIGUI } from './cargos.js';
import { EDITAL_PUBLICO_BIRIGUI } from './editalPublico.js';

export const PACOTE_BIRIGUI_2026: PacoteEdital = {
  slug: 'birigui-sp-2026',
  cargos: CARGOS_BIRIGUI,
  areaDoCargo: porCodigo(CARGOS_BIRIGUI, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BIRIGUI, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'birigui-',
    chave: 'trilha:leis-birigui',
    titulo: 'Leis de Birigui',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Access'],
  edital: EDITAL_PUBLICO_BIRIGUI,
};
