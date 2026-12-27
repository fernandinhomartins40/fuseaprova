/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/silvania-go-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SILVANIA } from './cargos.js';
import { EDITAL_PUBLICO_SILVANIA } from './editalPublico.js';

export const PACOTE_SILVANIA_2026: PacoteEdital = {
  slug: 'silvania-go-2026',
  cargos: CARGOS_SILVANIA,
  areaDoCargo: porCodigo(CARGOS_SILVANIA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SILVANIA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'silvania-',
    chave: 'trilha:leis-silvania',
    titulo: 'Leis de Silvânia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Fundação Aroeira'],
  edital: EDITAL_PUBLICO_SILVANIA,
};
