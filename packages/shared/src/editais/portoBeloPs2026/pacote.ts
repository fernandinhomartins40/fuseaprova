/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/porto-belo-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PORTO_BELO_PS } from './cargos.js';
import { EDITAL_PUBLICO_PORTO_BELO_PS } from './editalPublico.js';

export const PACOTE_PORTO_BELO_PS_2026: PacoteEdital = {
  slug: 'porto-belo-sc-2026-ps',
  cargos: CARGOS_PORTO_BELO_PS,
  areaDoCargo: porCodigo(CARGOS_PORTO_BELO_PS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PORTO_BELO_PS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'porto-belo-',
    chave: 'trilha:leis-porto-belo',
    titulo: 'Leis de Porto Belo',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FURB'],
  edital: EDITAL_PUBLICO_PORTO_BELO_PS,
};
