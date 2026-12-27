/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/corumbaiba-go-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CORUMBAIBA, COMUNS_DO_CARGO_CORUMBAIBA, PROVAS_CORUMBAIBA } from './cargos.js';
import { EDITAL_PUBLICO_CORUMBAIBA } from './editalPublico.js';
import { COMUNS_CORUMBAIBA, ESPECIFICOS_CORUMBAIBA } from './textos.gerado.js';

export const MONTAGEM_CORUMBAIBA_2026: MontagemConcurso = {
  slug: 'corumbaiba-go-2026',
  nome: "Concurso da Prefeitura de Corumbaíba-GO 2026/27",
  banca: 'Itame',
  orgao: "Prefeitura Municipal de Corumbaíba",
  municipio: "Corumbaíba",
  uf: 'GO',
  ano: 2026,
  dataProva: "2027-03-07",
  links: [{"titulo": "Página do concurso no Itame", "url": "https://itame.selecao.net.br/informacoes/40/"}],
  cargos: CARGOS_CORUMBAIBA.map((c) =>
    montarCargo(c, PROVAS_CORUMBAIBA, COMUNS_CORUMBAIBA[COMUNS_DO_CARGO_CORUMBAIBA[c.codigo]!]!, ESPECIFICOS_CORUMBAIBA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CORUMBAIBA,
};
