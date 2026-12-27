/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/paraguacu-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PARAGUACU } from './cargos.js';
import { EDITAL_PUBLICO_PARAGUACU } from './editalPublico.js';

export const PACOTE_PARAGUACU_2026: PacoteEdital = {
  slug: 'paraguacu-mg-2026',
  cargos: CARGOS_PARAGUACU,
  areaDoCargo: porCodigo(CARGOS_PARAGUACU, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PARAGUACU, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'paraguacu-',
    chave: 'trilha:leis-paraguacu',
    titulo: 'Leis de Paraguaçu',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBDO'],
  edital: EDITAL_PUBLICO_PARAGUACU,
};
