/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/uniao-pi-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_UNIAO } from './cargos.js';
import { EDITAL_PUBLICO_UNIAO } from './editalPublico.js';

export const PACOTE_UNIAO_2026: PacoteEdital = {
  slug: 'uniao-pi-2026',
  cargos: CARGOS_UNIAO,
  areaDoCargo: porCodigo(CARGOS_UNIAO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_UNIAO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'uniao-',
    chave: 'trilha:leis-uniao',
    titulo: 'Leis de União',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Copese-UFPI'],
  edital: EDITAL_PUBLICO_UNIAO,
};
