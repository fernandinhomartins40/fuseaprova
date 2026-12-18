/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-luzia-pb-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SANTA_LUZIA_PB, COMUNS_DO_CARGO_SANTA_LUZIA_PB, PROVAS_SANTA_LUZIA_PB } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_LUZIA_PB } from './editalPublico.js';
import { COMUNS_SANTA_LUZIA_PB, ESPECIFICOS_SANTA_LUZIA_PB } from './textos.gerado.js';

export const MONTAGEM_SANTA_LUZIA_PB_2026: MontagemConcurso = {
  slug: 'santa-luzia-pb-2026',
  nome: 'Concurso da Prefeitura de Santa Luzia-PB 2026/27',
  banca: 'EDUCA-PB',
  orgao: "Prefeitura Municipal de Santa Luzia",
  municipio: "Santa Luzia",
  uf: 'PB',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [{"titulo": "Página do concurso na EDUCA", "url": "https://educapb.selecao.net.br/informacoes/9/"}],
  cargos: CARGOS_SANTA_LUZIA_PB.map((c) =>
    montarCargo(c, PROVAS_SANTA_LUZIA_PB, COMUNS_SANTA_LUZIA_PB[COMUNS_DO_CARGO_SANTA_LUZIA_PB[c.codigo]!]!, ESPECIFICOS_SANTA_LUZIA_PB[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SANTA_LUZIA_PB,
};
