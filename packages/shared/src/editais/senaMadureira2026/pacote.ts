/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sena-madureira-ac-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SENA_MADUREIRA } from './cargos.js';
import { EDITAL_PUBLICO_SENA_MADUREIRA } from './editalPublico.js';

export const PACOTE_SENA_MADUREIRA_2026: PacoteEdital = {
  slug: 'sena-madureira-ac-2026',
  cargos: CARGOS_SENA_MADUREIRA,
  areaDoCargo: porCodigo(CARGOS_SENA_MADUREIRA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SENA_MADUREIRA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sena-madureira-',
    chave: 'trilha:leis-sena-madureira',
    titulo: 'Leis de Sena Madureira',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IDIB'],
  edital: EDITAL_PUBLICO_SENA_MADUREIRA,
};
