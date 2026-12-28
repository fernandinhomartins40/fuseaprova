/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itueta-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_ITUETA, COMUNS_DO_CARGO_ITUETA, PROVAS_ITUETA } from './cargos.js';
import { EDITAL_PUBLICO_ITUETA } from './editalPublico.js';
import { COMUNS_ITUETA, ESPECIFICOS_ITUETA } from './textos.gerado.js';

export const MONTAGEM_ITUETA_2026: MontagemConcurso = {
  slug: 'itueta-mg-2026',
  nome: 'Concurso da Prefeitura de Itueta-MG 2026/27',
  banca: 'IBGP',
  orgao: "Prefeitura Municipal de Itueta",
  municipio: "Itueta",
  uf: 'MG',
  ano: 2026,
  dataProva: "2027-03-28",
  links: [{"titulo": "Página do concurso no IBGP", "url": "https://novo.ibgpconcursos.com.br/concurso.jsp?cod=806"}],
  cargos: CARGOS_ITUETA.map((c) =>
    montarCargo(c, PROVAS_ITUETA, COMUNS_ITUETA[COMUNS_DO_CARGO_ITUETA[c.codigo]!]!, ESPECIFICOS_ITUETA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_ITUETA,
};
