/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/caparao-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAPARAO, COMUNS_DO_CARGO_CAPARAO, PROVAS_CAPARAO } from './cargos.js';
import { EDITAL_PUBLICO_CAPARAO } from './editalPublico.js';
import { COMUNS_CAPARAO, ESPECIFICOS_CAPARAO } from './textos.gerado.js';

export const MONTAGEM_CAPARAO_2026: MontagemConcurso = {
  slug: 'caparao-mg-2026',
  nome: 'Concurso da Prefeitura de Caparaó-MG 2026/27',
  banca: 'IBGP',
  orgao: "Prefeitura Municipal de Caparaó",
  municipio: "Caparaó",
  uf: 'MG',
  ano: 2026,
  dataProva: "2027-04-25",
  links: [{"titulo": "Página do concurso no IBGP", "url": "https://novo.ibgpconcursos.com.br/concurso.jsp?cod=774"}],
  cargos: CARGOS_CAPARAO.map((c) =>
    montarCargo(c, PROVAS_CAPARAO, COMUNS_CAPARAO[COMUNS_DO_CARGO_CAPARAO[c.codigo]!]!, ESPECIFICOS_CAPARAO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAPARAO,
};
