/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/baia-da-traicao-pb-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_BAIA_DA_TRAICAO,
  COMUNS_DO_CARGO_BAIA_DA_TRAICAO,
  PROVAS_BAIA_DA_TRAICAO,
} from './cargos.js';
import { EDITAL_PUBLICO_BAIA_DA_TRAICAO } from './editalPublico.js';
import { COMUNS_BAIA_DA_TRAICAO, ESPECIFICOS_BAIA_DA_TRAICAO } from './textos.gerado.js';

export const MONTAGEM_BAIA_DA_TRAICAO_2026: MontagemConcurso = {
  slug: 'baia-da-traicao-pb-2026',
  nome: 'Concurso da Prefeitura de Baía da Traição-PB 2026/27',
  banca: 'EDUCA',
  orgao: 'Prefeitura Municipal de Baía da Traição',
  municipio: 'Baía da Traição',
  uf: 'PB',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [
    {
      titulo: 'Página do concurso no Instituto EDUCA',
      url: 'https://educapb.selecao.net.br/informacoes/8/',
    },
  ],
  cargos: CARGOS_BAIA_DA_TRAICAO.map((c) =>
    montarCargo(
      c,
      PROVAS_BAIA_DA_TRAICAO,
      COMUNS_BAIA_DA_TRAICAO[COMUNS_DO_CARGO_BAIA_DA_TRAICAO[c.codigo]!]!,
      ESPECIFICOS_BAIA_DA_TRAICAO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_BAIA_DA_TRAICAO,
};
