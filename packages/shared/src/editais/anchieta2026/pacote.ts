/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/anchieta-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ANCHIETA } from './cargos.js';
import { EDITAL_PUBLICO_ANCHIETA } from './editalPublico.js';

export const PACOTE_ANCHIETA_2026: PacoteEdital = {
  slug: 'anchieta-sc-2026',
  cargos: CARGOS_ANCHIETA,
  areaDoCargo: porCodigo(CARGOS_ANCHIETA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ANCHIETA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'anchieta-',
    chave: 'trilha:leis-anchieta',
    titulo: 'Leis de Anchieta',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['AMEOSC'],
  edital: EDITAL_PUBLICO_ANCHIETA,
};
