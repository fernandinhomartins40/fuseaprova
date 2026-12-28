/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/jandira-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_JANDIRA, COMUNS_DO_CARGO_JANDIRA, PROVAS_JANDIRA } from './cargos.js';
import { EDITAL_PUBLICO_JANDIRA } from './editalPublico.js';
import { COMUNS_JANDIRA, ESPECIFICOS_JANDIRA } from './textos.gerado.js';

export const MONTAGEM_JANDIRA_2026: MontagemConcurso = {
  slug: 'jandira-sp-2026',
  nome: "Concurso da Prefeitura de Jandira-SP 2026/27 (fundamental e superior)",
  banca: 'Vunesp',
  orgao: "Prefeitura Municipal de Jandira",
  municipio: "Jandira",
  uf: 'SP',
  ano: 2026,
  dataProva: "2027-02-21",
  links: [{"titulo": "Concurso nº 1/2026 na Vunesp (cargos gerais)", "url": "https://www.vunesp.com.br/PJAN2601"}],
  cargos: CARGOS_JANDIRA.map((c) =>
    montarCargo(c, PROVAS_JANDIRA, COMUNS_JANDIRA[COMUNS_DO_CARGO_JANDIRA[c.codigo]!]!, ESPECIFICOS_JANDIRA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_JANDIRA,
};
