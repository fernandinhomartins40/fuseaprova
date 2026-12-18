/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/uniao-do-oeste-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_UNIAO_DO_OESTE, COMUNS_DO_CARGO_UNIAO_DO_OESTE, PROVAS_UNIAO_DO_OESTE } from './cargos.js';
import { EDITAL_PUBLICO_UNIAO_DO_OESTE } from './editalPublico.js';
import { COMUNS_UNIAO_DO_OESTE, ESPECIFICOS_UNIAO_DO_OESTE } from './textos.gerado.js';

export const MONTAGEM_UNIAO_DO_OESTE_2026: MontagemConcurso = {
  slug: 'uniao-do-oeste-sc-2026',
  nome: 'Concurso da Prefeitura de União do Oeste-SC 2026/27',
  banca: 'Instituto Fucap',
  orgao: "Prefeitura Municipal de União do Oeste",
  municipio: "União do Oeste",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [{"titulo": "Página do concurso no Instituto Fucap", "url": "https://institutofucap.selecao.net.br/concurso/212-concurso-publico-0012026-municipio-de-uniao-do-oeste"}],
  cargos: CARGOS_UNIAO_DO_OESTE.map((c) =>
    montarCargo(c, PROVAS_UNIAO_DO_OESTE, COMUNS_UNIAO_DO_OESTE[COMUNS_DO_CARGO_UNIAO_DO_OESTE[c.codigo]!]!, ESPECIFICOS_UNIAO_DO_OESTE[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_UNIAO_DO_OESTE,
};
