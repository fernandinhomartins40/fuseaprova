/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paraiso-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PARAISO } from './cargos.js';
import { EDITAL_PUBLICO_PARAISO } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_PARAISO, TEMAS_DO_EDITAL_PARAISO } from './autorais.js';

export const PACOTE_PARAISO_2026: PacoteEdital = {
  slug: 'paraiso-sp-2026',
  cargos: CARGOS_PARAISO,
  areaDoCargo: porCodigo(CARGOS_PARAISO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PARAISO, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_PARAISO,
  unidadeLeisLocais: {
    prefixo: 'paraiso-',
    chave: 'trilha:leis-paraiso',
    titulo: 'Leis de Paraíso',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_PARAISO,
  bancasDoConcurso: ['GL Consultoria'],
  edital: EDITAL_PUBLICO_PARAISO,
};
