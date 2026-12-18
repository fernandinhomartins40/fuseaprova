/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/conisca-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CONISCA } from './cargos.js';
import { EDITAL_PUBLICO_CONISCA } from './editalPublico.js';

export const PACOTE_CONISCA_2026: PacoteEdital = {
  slug: 'conisca-sp-2026',
  cargos: CARGOS_CONISCA,
  areaDoCargo: porCodigo(CARGOS_CONISCA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CONISCA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'lindoia-',
    chave: 'trilha:leis-lindoia',
    titulo: 'Leis de Lindoia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['INDEPAC'],
  edital: EDITAL_PUBLICO_CONISCA,
};
