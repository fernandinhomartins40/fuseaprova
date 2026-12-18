/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/senges-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SENGES } from './cargos.js';
import { EDITAL_PUBLICO_SENGES } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_SENGES, TEMAS_DO_EDITAL_SENGES } from './autorais.js';

export const PACOTE_SENGES_2026: PacoteEdital = {
  slug: 'senges-pr-2026',
  cargos: CARGOS_SENGES,
  areaDoCargo: porCodigo(CARGOS_SENGES, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SENGES, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_SENGES,
  unidadeLeisLocais: {
    prefixo: 'senges-',
    chave: 'trilha:leis-senges',
    titulo: 'Leis de Sengés',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_SENGES,
  bancasDoConcurso: ['UniFil'],
  edital: EDITAL_PUBLICO_SENGES,
};
