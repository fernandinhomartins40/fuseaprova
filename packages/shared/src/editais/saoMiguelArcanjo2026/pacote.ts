/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-miguel-arcanjo-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SAO_MIGUEL_ARCANJO } from './cargos.js';
import { EDITAL_PUBLICO_SAO_MIGUEL_ARCANJO } from './editalPublico.js';

export const PACOTE_SAO_MIGUEL_ARCANJO_2026: PacoteEdital = {
  slug: 'sao-miguel-arcanjo-sp-2026',
  cargos: CARGOS_SAO_MIGUEL_ARCANJO,
  areaDoCargo: porCodigo(CARGOS_SAO_MIGUEL_ARCANJO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SAO_MIGUEL_ARCANJO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sao-miguel-arcanjo-',
    chave: 'trilha:leis-sao-miguel-arcanjo',
    titulo: 'Leis de São Miguel Arcanjo',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Avança SP'],
  edital: EDITAL_PUBLICO_SAO_MIGUEL_ARCANJO,
};
