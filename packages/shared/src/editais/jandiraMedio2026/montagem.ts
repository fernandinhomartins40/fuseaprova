/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/jandira-sp-2026-medio/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_JANDIRA_MEDIO, COMUNS_DO_CARGO_JANDIRA_MEDIO, PROVAS_JANDIRA_MEDIO } from './cargos.js';
import { EDITAL_PUBLICO_JANDIRA_MEDIO } from './editalPublico.js';
import { COMUNS_JANDIRA_MEDIO, ESPECIFICOS_JANDIRA_MEDIO } from './textos.gerado.js';

export const MONTAGEM_JANDIRA_MEDIO_2026: MontagemConcurso = {
  slug: 'jandira-sp-2026-medio',
  nome: "Concurso da Prefeitura de Jandira-SP 2026/27 (nível médio)",
  banca: 'Vunesp',
  orgao: "Prefeitura Municipal de Jandira",
  municipio: "Jandira",
  uf: 'SP',
  ano: 2026,
  dataProva: "2027-02-28",
  links: [{"titulo": "Concurso nº 1/2026 na Vunesp (cargos gerais)", "url": "https://www.vunesp.com.br/PJAN2601"}],
  cargos: CARGOS_JANDIRA_MEDIO.map((c) =>
    montarCargo(c, PROVAS_JANDIRA_MEDIO, COMUNS_JANDIRA_MEDIO[COMUNS_DO_CARGO_JANDIRA_MEDIO[c.codigo]!]!, ESPECIFICOS_JANDIRA_MEDIO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_JANDIRA_MEDIO,
};
