/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/piranguinho-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PIRANGUINHO } from './cargos.js';
import { EDITAL_PUBLICO_PIRANGUINHO } from './editalPublico.js';

export const PACOTE_PIRANGUINHO_2026: PacoteEdital = {
  slug: 'piranguinho-mg-2026',
  cargos: CARGOS_PIRANGUINHO,
  areaDoCargo: porCodigo(CARGOS_PIRANGUINHO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PIRANGUINHO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'piranguinho-',
    chave: 'trilha:leis-piranguinho',
    titulo: 'Leis de Piranguinho',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Gama'],
  edital: EDITAL_PUBLICO_PIRANGUINHO,
};
