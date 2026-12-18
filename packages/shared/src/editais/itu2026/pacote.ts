/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itu-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ITU } from './cargos.js';
import { EDITAL_PUBLICO_ITU } from './editalPublico.js';

export const PACOTE_ITU_2026: PacoteEdital = {
  slug: 'itu-sp-2026',
  cargos: CARGOS_ITU,
  areaDoCargo: porCodigo(CARGOS_ITU, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ITU, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'itu-',
    chave: 'trilha:leis-itu',
    titulo: 'Leis de Itu',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IGECS'],
  edital: EDITAL_PUBLICO_ITU,
};
