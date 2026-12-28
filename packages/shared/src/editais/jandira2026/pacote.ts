/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/jandira-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_JANDIRA } from './cargos.js';
import { EDITAL_PUBLICO_JANDIRA } from './editalPublico.js';

export const PACOTE_JANDIRA_2026: PacoteEdital = {
  slug: 'jandira-sp-2026',
  cargos: CARGOS_JANDIRA,
  areaDoCargo: porCodigo(CARGOS_JANDIRA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_JANDIRA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'jandira-',
    chave: 'trilha:leis-jandira',
    titulo: 'Leis de Jandira',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Vunesp'],
  edital: EDITAL_PUBLICO_JANDIRA,
};
