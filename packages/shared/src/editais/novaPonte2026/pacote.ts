/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/nova-ponte-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_NOVA_PONTE } from './cargos.js';
import { EDITAL_PUBLICO_NOVA_PONTE } from './editalPublico.js';

export const PACOTE_NOVA_PONTE_2026: PacoteEdital = {
  slug: 'nova-ponte-mg-2026',
  cargos: CARGOS_NOVA_PONTE,
  areaDoCargo: porCodigo(CARGOS_NOVA_PONTE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_NOVA_PONTE, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'nova-ponte-',
    chave: 'trilha:leis-nova-ponte',
    titulo: 'Leis de Nova Ponte',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['APTA'],
  edital: EDITAL_PUBLICO_NOVA_PONTE,
};
