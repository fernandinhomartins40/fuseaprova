/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campo-limpo-de-goias-go-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMPO_LIMPO_DE_GOIAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMPO_LIMPO_DE_GOIAS } from './editalPublico.js';

export const PACOTE_CAMPO_LIMPO_DE_GOIAS_2026: PacoteEdital = {
  slug: 'campo-limpo-de-goias-go-2026',
  cargos: CARGOS_CAMPO_LIMPO_DE_GOIAS,
  areaDoCargo: porCodigo(CARGOS_CAMPO_LIMPO_DE_GOIAS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMPO_LIMPO_DE_GOIAS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'campo-limpo-de-goias-',
    chave: 'trilha:leis-campo-limpo-de-goias',
    titulo: 'Leis de Campo Limpo de Goiás',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Itame'],
  edital: EDITAL_PUBLICO_CAMPO_LIMPO_DE_GOIAS,
};
