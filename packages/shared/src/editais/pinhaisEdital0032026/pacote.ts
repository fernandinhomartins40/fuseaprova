/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pinhais-2026-edital-003/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PINHAIS_003 } from './cargos.js';
import { EDITAL_PUBLICO_PINHAIS_003 } from './editalPublico.js';

export const PACOTE_PINHAIS_003_2026: PacoteEdital = {
  slug: 'pinhais-pr-2026-edital-003',
  cargos: CARGOS_PINHAIS_003,
  areaDoCargo: porCodigo(CARGOS_PINHAIS_003, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PINHAIS_003, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'pinhais-',
    chave: 'trilha:leis-pinhais',
    titulo: 'Leis de Pinhais',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_PINHAIS_003,
};
