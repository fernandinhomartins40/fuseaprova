/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/claudio-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CLAUDIO } from './cargos.js';
import { EDITAL_PUBLICO_CLAUDIO } from './editalPublico.js';

export const PACOTE_CLAUDIO_2026: PacoteEdital = {
  slug: 'claudio-mg-2026',
  cargos: CARGOS_CLAUDIO,
  areaDoCargo: porCodigo(CARGOS_CLAUDIO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CLAUDIO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'claudio-',
    chave: 'trilha:leis-claudio',
    titulo: 'Leis de Cláudio',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_CLAUDIO,
};
