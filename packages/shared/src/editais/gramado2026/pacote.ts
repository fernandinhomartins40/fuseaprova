/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gramado-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_GRAMADO } from './cargos.js';
import { EDITAL_PUBLICO_GRAMADO } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_GRAMADO } from './autorais.js';

export const PACOTE_GRAMADO_2026: PacoteEdital = {
  slug: 'gramado-rs-2026',
  cargos: CARGOS_GRAMADO,
  areaDoCargo: porCodigo(CARGOS_GRAMADO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_GRAMADO, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_GRAMADO,
  unidadeLeisLocais: {
    prefixo: 'gramado-',
    chave: 'trilha:leis-gramado',
    titulo: 'Leis de Gramado',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Consulplan'],
  edital: EDITAL_PUBLICO_GRAMADO,
};
