/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/custodia-pe-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CUSTODIA, COMUNS_DO_CARGO_CUSTODIA, PROVAS_CUSTODIA } from './cargos.js';
import { EDITAL_PUBLICO_CUSTODIA } from './editalPublico.js';
import { COMUNS_CUSTODIA, ESPECIFICOS_CUSTODIA } from './textos.gerado.js';

export const MONTAGEM_CUSTODIA_2026: MontagemConcurso = {
  slug: 'custodia-pe-2026',
  nome: 'Concurso da Prefeitura de Custódia-PE 2026/27',
  banca: 'Igeduc',
  orgao: 'Prefeitura Municipal de Custódia',
  municipio: 'Custódia',
  uf: 'PE',
  ano: 2026,
  dataProva: '2027-01-24',
  links: [
    {
      titulo: 'Página do concurso no Instituto Igeduc',
      url: 'https://igeduc.selecao.net.br/informacoes/192/',
    },
  ],
  cargos: CARGOS_CUSTODIA.map((c) =>
    montarCargo(
      c,
      PROVAS_CUSTODIA,
      COMUNS_CUSTODIA[COMUNS_DO_CARGO_CUSTODIA[c.codigo]!]!,
      ESPECIFICOS_CUSTODIA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CUSTODIA,
};
