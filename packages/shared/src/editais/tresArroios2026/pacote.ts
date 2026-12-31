/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tres-arroios-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_TRES_ARROIOS } from './cargos.js';
import { EDITAL_PUBLICO_TRES_ARROIOS } from './editalPublico.js';

export const PACOTE_TRES_ARROIOS_2026: PacoteEdital = {
  slug: 'tres-arroios-rs-2026',
  cargos: CARGOS_TRES_ARROIOS,
  areaDoCargo: porCodigo(CARGOS_TRES_ARROIOS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_TRES_ARROIOS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'tres-arroios-',
    chave: 'trilha:leis-tres-arroios',
    titulo: 'Leis de Três Arroios',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Fundatec'],
  edital: EDITAL_PUBLICO_TRES_ARROIOS,
};
