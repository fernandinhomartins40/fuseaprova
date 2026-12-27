/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/senges-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SENGES, COMUNS_DO_CARGO_SENGES, PROVAS_SENGES } from './cargos.js';
import { EDITAL_PUBLICO_SENGES } from './editalPublico.js';
import { COMUNS_SENGES, ESPECIFICOS_SENGES } from './textos.gerado.js';

export const MONTAGEM_SENGES_2026: MontagemConcurso = {
  slug: 'senges-pr-2026',
  nome: 'Concurso da Prefeitura de Sengés-PR 2026/27',
  banca: 'UniFil',
  orgao: "Prefeitura do Município de Sengés",
  municipio: "Sengés",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso no Instituto UniFil", "url": "https://main.institutounifil.com.br/concurso/198"}, {"titulo": "Concursos no portal da Prefeitura de Sengés", "url": "https://www.senges.pr.gov.br/portal/concursos/"}],
  cargos: CARGOS_SENGES.map((c) =>
    montarCargo(c, PROVAS_SENGES, COMUNS_SENGES[COMUNS_DO_CARGO_SENGES[c.codigo]!]!, ESPECIFICOS_SENGES[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SENGES,
};
