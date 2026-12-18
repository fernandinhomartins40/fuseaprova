/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sao-goncalo-rj-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SAO_GONCALO } from './cargos.js';
import { EDITAL_PUBLICO_SAO_GONCALO } from './editalPublico.js';

export const PACOTE_SAO_GONCALO_2026: PacoteEdital = {
  slug: 'sao-goncalo-rj-2026',
  cargos: CARGOS_SAO_GONCALO,
  areaDoCargo: porCodigo(CARGOS_SAO_GONCALO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SAO_GONCALO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sao-goncalo-',
    chave: 'trilha:leis-sao-goncalo',
    titulo: 'Leis de São Gonçalo',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Selecon'],
  edital: EDITAL_PUBLICO_SAO_GONCALO,
};
