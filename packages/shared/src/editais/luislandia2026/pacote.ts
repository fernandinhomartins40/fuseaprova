/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/luislandia-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_LUISLANDIA } from './cargos.js';
import { EDITAL_PUBLICO_LUISLANDIA } from './editalPublico.js';

export const PACOTE_LUISLANDIA_2026: PacoteEdital = {
  slug: 'luislandia-mg-2026',
  cargos: CARGOS_LUISLANDIA,
  areaDoCargo: porCodigo(CARGOS_LUISLANDIA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_LUISLANDIA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'luislandia-',
    chave: 'trilha:leis-luislandia',
    titulo: 'Leis de Luislândia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Cotec-Fadenor'],
  edital: EDITAL_PUBLICO_LUISLANDIA,
};
