/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/cim-amfri-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CIM_AMFRI } from './cargos.js';
import { EDITAL_PUBLICO_CIM_AMFRI } from './editalPublico.js';

export const PACOTE_CIM_AMFRI_2026: PacoteEdital = {
  slug: 'cim-amfri-sc-2026',
  cargos: CARGOS_CIM_AMFRI,
  areaDoCargo: porCodigo(CARGOS_CIM_AMFRI, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CIM_AMFRI, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'itajai-',
    chave: 'trilha:leis-itajai',
    titulo: 'Leis de Itajaí',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['INDEPAC'],
  edital: EDITAL_PUBLICO_CIM_AMFRI,
};
