/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tijucas-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_TIJUCAS } from './cargos.js';
import { EDITAL_PUBLICO_TIJUCAS } from './editalPublico.js';

export const PACOTE_TIJUCAS_2026: PacoteEdital = {
  slug: 'tijucas-sc-2026',
  cargos: CARGOS_TIJUCAS,
  areaDoCargo: porCodigo(CARGOS_TIJUCAS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_TIJUCAS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'tijucas-',
    chave: 'trilha:leis-tijucas',
    titulo: 'Leis de Tijucas',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Univali'],
  edital: EDITAL_PUBLICO_TIJUCAS,
};
