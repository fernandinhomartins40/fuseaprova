/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-petrolina-pe-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_PETROLINA } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_PETROLINA } from './editalPublico.js';

export const PACOTE_CAMARA_PETROLINA_2026: PacoteEdital = {
  slug: 'camara-petrolina-pe-2026',
  cargos: CARGOS_CAMARA_PETROLINA,
  areaDoCargo: porCodigo(CARGOS_CAMARA_PETROLINA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_PETROLINA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'petrolina-',
    chave: 'trilha:leis-petrolina',
    titulo: 'Leis de Petrolina',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Idecan'],
  edital: EDITAL_PUBLICO_CAMARA_PETROLINA,
};
