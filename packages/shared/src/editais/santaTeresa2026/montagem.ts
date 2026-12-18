/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/santa-teresa-es-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SANTA_TERESA,
  COMUNS_DO_CARGO_SANTA_TERESA,
  PROVAS_SANTA_TERESA,
} from './cargos.js';
import { EDITAL_PUBLICO_SANTA_TERESA } from './editalPublico.js';
import { COMUNS_SANTA_TERESA, ESPECIFICOS_SANTA_TERESA } from './textos.gerado.js';

export const MONTAGEM_SANTA_TERESA_2026: MontagemConcurso = {
  slug: 'santa-teresa-es-2026',
  nome: 'Concurso da Prefeitura de Santa Teresa-ES 2026/27',
  banca: 'Access',
  orgao: 'Prefeitura Municipal de Santa Teresa',
  municipio: 'Santa Teresa',
  uf: 'ES',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso no Instituto Access',
      url: 'https://concursos.access.org.br/informacoes/194/',
    },
  ],
  cargos: CARGOS_SANTA_TERESA.map((c) =>
    montarCargo(
      c,
      PROVAS_SANTA_TERESA,
      COMUNS_SANTA_TERESA[COMUNS_DO_CARGO_SANTA_TERESA[c.codigo]!]!,
      ESPECIFICOS_SANTA_TERESA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SANTA_TERESA,
};
