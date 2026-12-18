/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/baia-da-traicao-pb-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BAIA_DA_TRAICAO } from './cargos.js';
import { EDITAL_PUBLICO_BAIA_DA_TRAICAO } from './editalPublico.js';

export const PACOTE_BAIA_DA_TRAICAO_2026: PacoteEdital = {
  slug: 'baia-da-traicao-pb-2026',
  cargos: CARGOS_BAIA_DA_TRAICAO,
  areaDoCargo: porCodigo(CARGOS_BAIA_DA_TRAICAO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BAIA_DA_TRAICAO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'baia-da-traicao-',
    chave: 'trilha:leis-baia-da-traicao',
    titulo: 'Leis de Baía da Traição',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['EDUCA'],
  edital: EDITAL_PUBLICO_BAIA_DA_TRAICAO,
};
