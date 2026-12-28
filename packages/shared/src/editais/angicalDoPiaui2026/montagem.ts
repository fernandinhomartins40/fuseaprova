/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/angical-do-piaui-pi-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_ANGICAL_DO_PIAUI,
  COMUNS_DO_CARGO_ANGICAL_DO_PIAUI,
  PROVAS_ANGICAL_DO_PIAUI,
} from './cargos.js';
import { EDITAL_PUBLICO_ANGICAL_DO_PIAUI } from './editalPublico.js';
import { COMUNS_ANGICAL_DO_PIAUI, ESPECIFICOS_ANGICAL_DO_PIAUI } from './textos.gerado.js';

export const MONTAGEM_ANGICAL_DO_PIAUI_2026: MontagemConcurso = {
  slug: 'angical-do-piaui-pi-2026',
  nome: 'Concurso da Prefeitura de Angical do Piauí-PI 2026/27',
  banca: 'Legatus',
  orgao: 'Prefeitura Municipal de Angical do Piauí',
  municipio: 'Angical do Piauí',
  uf: 'PI',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso no Instituto Legatus',
      url: 'https://www.legatus.org.br/concursos/167/municipio-de-angical-do-piaui-concurso-publico/',
    },
  ],
  cargos: CARGOS_ANGICAL_DO_PIAUI.map((c) =>
    montarCargo(
      c,
      PROVAS_ANGICAL_DO_PIAUI,
      COMUNS_ANGICAL_DO_PIAUI[COMUNS_DO_CARGO_ANGICAL_DO_PIAUI[c.codigo]!]!,
      ESPECIFICOS_ANGICAL_DO_PIAUI[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_ANGICAL_DO_PIAUI,
};
