/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/costa-rica-ms-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_COSTA_RICA } from './cargos.js';
import { EDITAL_PUBLICO_COSTA_RICA } from './editalPublico.js';

export const PACOTE_COSTA_RICA_2026: PacoteEdital = {
  slug: 'costa-rica-ms-2026',
  cargos: CARGOS_COSTA_RICA,
  areaDoCargo: porCodigo(CARGOS_COSTA_RICA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_COSTA_RICA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'costa-rica-',
    chave: 'trilha:leis-costa-rica',
    titulo: 'Leis de Costa Rica',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Inep Brasil'],
  edital: EDITAL_PUBLICO_COSTA_RICA,
};
