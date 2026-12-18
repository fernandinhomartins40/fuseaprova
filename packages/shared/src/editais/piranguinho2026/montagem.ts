/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/piranguinho-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PIRANGUINHO, COMUNS_DO_CARGO_PIRANGUINHO, PROVAS_PIRANGUINHO } from './cargos.js';
import { EDITAL_PUBLICO_PIRANGUINHO } from './editalPublico.js';
import { COMUNS_PIRANGUINHO, ESPECIFICOS_PIRANGUINHO } from './textos.gerado.js';

export const MONTAGEM_PIRANGUINHO_2026: MontagemConcurso = {
  slug: 'piranguinho-mg-2026',
  nome: 'Concurso da Prefeitura de Piranguinho-MG 2026/27',
  banca: 'Gama',
  orgao: 'Prefeitura Municipal de Piranguinho',
  municipio: 'Piranguinho',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-03-14',
  links: [
    {
      titulo: 'Página do processo seletivo na Gama Consultoria',
      url: 'https://gama.selecao.net.br/informacoes/42/',
    },
  ],
  cargos: CARGOS_PIRANGUINHO.map((c) =>
    montarCargo(
      c,
      PROVAS_PIRANGUINHO,
      COMUNS_PIRANGUINHO[COMUNS_DO_CARGO_PIRANGUINHO[c.codigo]!]!,
      ESPECIFICOS_PIRANGUINHO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PIRANGUINHO,
};
