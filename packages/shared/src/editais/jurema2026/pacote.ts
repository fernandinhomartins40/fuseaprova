/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/jurema-pe-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_JUREMA } from './cargos.js';
import { EDITAL_PUBLICO_JUREMA } from './editalPublico.js';

export const PACOTE_JUREMA_2026: PacoteEdital = {
  slug: 'jurema-pe-2026',
  cargos: CARGOS_JUREMA,
  areaDoCargo: porCodigo(CARGOS_JUREMA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_JUREMA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'jurema-',
    chave: 'trilha:leis-jurema',
    titulo: 'Leis de Jurema',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FACET'],
  edital: EDITAL_PUBLICO_JUREMA,
};
