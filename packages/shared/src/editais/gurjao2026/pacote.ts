/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gurjao-pb-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_GURJAO } from './cargos.js';
import { EDITAL_PUBLICO_GURJAO } from './editalPublico.js';

export const PACOTE_GURJAO_2026: PacoteEdital = {
  slug: 'gurjao-pb-2026',
  cargos: CARGOS_GURJAO,
  areaDoCargo: porCodigo(CARGOS_GURJAO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_GURJAO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'gurjao-',
    chave: 'trilha:leis-gurjao',
    titulo: 'Leis de Gurjão',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Objetiva'],
  edital: EDITAL_PUBLICO_GURJAO,
};
