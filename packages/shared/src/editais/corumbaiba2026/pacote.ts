/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/corumbaiba-go-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { ASSUNTOS_AUTORAIS_CORUMBAIBA } from './autorais.js';
import { CARGOS_CORUMBAIBA } from './cargos.js';
import { EDITAL_PUBLICO_CORUMBAIBA } from './editalPublico.js';

export const PACOTE_CORUMBAIBA_2026: PacoteEdital = {
  slug: 'corumbaiba-go-2026',
  cargos: CARGOS_CORUMBAIBA,
  areaDoCargo: porCodigo(CARGOS_CORUMBAIBA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CORUMBAIBA, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_CORUMBAIBA,
  unidadeLeisLocais: {
    prefixo: 'corumbaiba-',
    chave: 'trilha:leis-corumbaiba',
    titulo: 'Leis de Corumbaíba',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Itame'],
  edital: EDITAL_PUBLICO_CORUMBAIBA,
};
