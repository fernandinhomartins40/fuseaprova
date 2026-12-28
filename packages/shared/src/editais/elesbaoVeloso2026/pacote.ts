/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/elesbao-veloso-pi-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ELESBAO_VELOSO } from './cargos.js';
import { EDITAL_PUBLICO_ELESBAO_VELOSO } from './editalPublico.js';

export const PACOTE_ELESBAO_VELOSO_2026: PacoteEdital = {
  slug: 'elesbao-veloso-pi-2026',
  cargos: CARGOS_ELESBAO_VELOSO,
  areaDoCargo: porCodigo(CARGOS_ELESBAO_VELOSO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ELESBAO_VELOSO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'elesbao-veloso-',
    chave: 'trilha:leis-elesbao-veloso',
    titulo: 'Leis de Elesbão Veloso',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legatus'],
  edital: EDITAL_PUBLICO_ELESBAO_VELOSO,
};
