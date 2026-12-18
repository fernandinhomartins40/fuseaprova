/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/pareci-novo-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PARECI_NOVO } from './cargos.js';
import { EDITAL_PUBLICO_PARECI_NOVO } from './editalPublico.js';

export const PACOTE_PARECI_NOVO_2026: PacoteEdital = {
  slug: 'pareci-novo-rs-2026',
  cargos: CARGOS_PARECI_NOVO,
  areaDoCargo: porCodigo(CARGOS_PARECI_NOVO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PARECI_NOVO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'pareci-novo-',
    chave: 'trilha:leis-pareci-novo',
    titulo: 'Leis de Pareci Novo',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Instituto Objetiva'],
  edital: EDITAL_PUBLICO_PARECI_NOVO,
};
