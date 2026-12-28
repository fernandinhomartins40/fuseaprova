/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jose-do-divino-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SAO_JOSE_DO_DIVINO } from './cargos.js';
import { EDITAL_PUBLICO_SAO_JOSE_DO_DIVINO } from './editalPublico.js';

export const PACOTE_SAO_JOSE_DO_DIVINO_2026: PacoteEdital = {
  slug: 'sao-jose-do-divino-mg-2026',
  cargos: CARGOS_SAO_JOSE_DO_DIVINO,
  areaDoCargo: porCodigo(CARGOS_SAO_JOSE_DO_DIVINO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SAO_JOSE_DO_DIVINO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sao-jose-do-divino-',
    chave: 'trilha:leis-sao-jose-do-divino',
    titulo: 'Leis de São José do Divino',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IDEAP'],
  edital: EDITAL_PUBLICO_SAO_JOSE_DO_DIVINO,
};
