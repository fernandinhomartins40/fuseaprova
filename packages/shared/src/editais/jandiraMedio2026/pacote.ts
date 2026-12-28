/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/jandira-sp-2026-medio/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_JANDIRA_MEDIO } from './cargos.js';
import { EDITAL_PUBLICO_JANDIRA_MEDIO } from './editalPublico.js';

export const PACOTE_JANDIRA_MEDIO_2026: PacoteEdital = {
  slug: 'jandira-sp-2026-medio',
  cargos: CARGOS_JANDIRA_MEDIO,
  areaDoCargo: porCodigo(CARGOS_JANDIRA_MEDIO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_JANDIRA_MEDIO, 'profissoes'),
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
  edital: EDITAL_PUBLICO_JANDIRA_MEDIO,
};
