/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/nova-mamore-ro-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_NOVA_MAMORE } from './cargos.js';
import { EDITAL_PUBLICO_NOVA_MAMORE } from './editalPublico.js';

export const PACOTE_NOVA_MAMORE_2026: PacoteEdital = {
  slug: 'nova-mamore-ro-2026',
  cargos: CARGOS_NOVA_MAMORE,
  areaDoCargo: porCodigo(CARGOS_NOVA_MAMORE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_NOVA_MAMORE, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'nova-mamore-',
    chave: 'trilha:leis-nova-mamore',
    titulo: 'Leis de Nova Mamoré',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_NOVA_MAMORE,
};
