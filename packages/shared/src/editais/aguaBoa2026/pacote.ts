/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/agua-boa-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_AGUA_BOA } from './cargos.js';
import { EDITAL_PUBLICO_AGUA_BOA } from './editalPublico.js';

export const PACOTE_AGUA_BOA_2026: PacoteEdital = {
  slug: 'agua-boa-mg-2026',
  cargos: CARGOS_AGUA_BOA,
  areaDoCargo: porCodigo(CARGOS_AGUA_BOA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_AGUA_BOA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'agua-boa-',
    chave: 'trilha:leis-agua-boa',
    titulo: 'Leis de Água Boa',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_AGUA_BOA,
};
