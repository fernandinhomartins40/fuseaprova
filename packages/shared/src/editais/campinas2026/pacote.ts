/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campinas-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMPINAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMPINAS } from './editalPublico.js';

export const PACOTE_CAMPINAS_2026: PacoteEdital = {
  slug: 'campinas-sp-2026',
  cargos: CARGOS_CAMPINAS,
  areaDoCargo: porCodigo(CARGOS_CAMPINAS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMPINAS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'campinas-',
    chave: 'trilha:leis-campinas',
    titulo: 'Leis de Campinas',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Vunesp'],
  edital: EDITAL_PUBLICO_CAMPINAS,
};
