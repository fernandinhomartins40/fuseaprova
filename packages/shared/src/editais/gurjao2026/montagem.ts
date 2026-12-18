/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gurjao-pb-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_GURJAO, COMUNS_DO_CARGO_GURJAO, PROVAS_GURJAO } from './cargos.js';
import { EDITAL_PUBLICO_GURJAO } from './editalPublico.js';
import { COMUNS_GURJAO, ESPECIFICOS_GURJAO } from './textos.gerado.js';

export const MONTAGEM_GURJAO_2026: MontagemConcurso = {
  slug: 'gurjao-pb-2026',
  nome: 'Concurso da Prefeitura de Gurjão-PB 2026/27',
  banca: 'Objetiva',
  orgao: 'Prefeitura Municipal de Gurjão',
  municipio: 'Gurjão',
  uf: 'PB',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    {
      titulo: 'Página do concurso no Instituto Objetiva',
      url: 'https://objetivas.selecao.net.br/informacoes/2595/',
    },
  ],
  cargos: CARGOS_GURJAO.map((c) =>
    montarCargo(
      c,
      PROVAS_GURJAO,
      COMUNS_GURJAO[COMUNS_DO_CARGO_GURJAO[c.codigo]!]!,
      ESPECIFICOS_GURJAO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_GURJAO,
};
