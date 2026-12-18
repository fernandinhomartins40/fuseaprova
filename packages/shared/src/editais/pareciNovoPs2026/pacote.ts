/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pareci-novo-rs-2026-ps/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PARECI_NOVO_PS } from './cargos.js';
import { EDITAL_PUBLICO_PARECI_NOVO_PS } from './editalPublico.js';

export const PACOTE_PARECI_NOVO_PS_2026: PacoteEdital = {
  slug: 'pareci-novo-rs-2026-ps',
  cargos: CARGOS_PARECI_NOVO_PS,
  areaDoCargo: porCodigo(CARGOS_PARECI_NOVO_PS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PARECI_NOVO_PS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'pareci-novo-',
    chave: 'trilha:leis-pareci-novo',
    titulo: 'Leis de Pareci Novo',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Objetiva'],
  edital: EDITAL_PUBLICO_PARECI_NOVO_PS,
};
