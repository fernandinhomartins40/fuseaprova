/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-barbara-do-tugurio-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SANTA_BARBARA_DO_TUGURIO,
  COMUNS_DO_CARGO_SANTA_BARBARA_DO_TUGURIO,
  PROVAS_SANTA_BARBARA_DO_TUGURIO,
} from './cargos.js';
import { EDITAL_PUBLICO_SANTA_BARBARA_DO_TUGURIO } from './editalPublico.js';
import {
  COMUNS_SANTA_BARBARA_DO_TUGURIO,
  ESPECIFICOS_SANTA_BARBARA_DO_TUGURIO,
} from './textos.gerado.js';

export const MONTAGEM_SANTA_BARBARA_DO_TUGURIO_2026: MontagemConcurso = {
  slug: 'santa-barbara-do-tugurio-mg-2026',
  nome: 'Concurso da Prefeitura de Santa Bárbara do Tugúrio-MG 2026/27',
  banca: 'Auctor',
  orgao: 'Prefeitura Municipal de Santa Bárbara do Tugúrio',
  municipio: 'Santa Bárbara do Tugúrio',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-04-25',
  links: [
    {
      titulo: 'Página do concurso na banca, para a inscrição',
      url: 'https://auctorconsultoria.selecao.net.br/informacoes/32/',
    },
  ],
  cargos: CARGOS_SANTA_BARBARA_DO_TUGURIO.map((c) =>
    montarCargo(
      c,
      PROVAS_SANTA_BARBARA_DO_TUGURIO,
      COMUNS_SANTA_BARBARA_DO_TUGURIO[COMUNS_DO_CARGO_SANTA_BARBARA_DO_TUGURIO[c.codigo]!]!,
      ESPECIFICOS_SANTA_BARBARA_DO_TUGURIO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SANTA_BARBARA_DO_TUGURIO,
};
