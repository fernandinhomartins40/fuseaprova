/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-rita-de-jacutinga-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SANTA_RITA_DE_JACUTINGA, COMUNS_DO_CARGO_SANTA_RITA_DE_JACUTINGA, PROVAS_SANTA_RITA_DE_JACUTINGA } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_RITA_DE_JACUTINGA } from './editalPublico.js';
import { COMUNS_SANTA_RITA_DE_JACUTINGA, ESPECIFICOS_SANTA_RITA_DE_JACUTINGA } from './textos.gerado.js';

export const MONTAGEM_SANTA_RITA_DE_JACUTINGA_2026: MontagemConcurso = {
  slug: 'santa-rita-de-jacutinga-mg-2026',
  nome: 'Concurso da Prefeitura de Santa Rita de Jacutinga-MG 2026/27',
  banca: 'IBGP',
  orgao: "Prefeitura Municipal de Santa Rita de Jacutinga",
  municipio: "Santa Rita de Jacutinga",
  uf: 'MG',
  ano: 2026,
  dataProva: "2027-02-14",
  links: [{"titulo": "Página do concurso no IBGP", "url": "https://novo.ibgpconcursos.com.br/concurso.jsp?cod=802"}],
  cargos: CARGOS_SANTA_RITA_DE_JACUTINGA.map((c) =>
    montarCargo(c, PROVAS_SANTA_RITA_DE_JACUTINGA, COMUNS_SANTA_RITA_DE_JACUTINGA[COMUNS_DO_CARGO_SANTA_RITA_DE_JACUTINGA[c.codigo]!]!, ESPECIFICOS_SANTA_RITA_DE_JACUTINGA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SANTA_RITA_DE_JACUTINGA,
};
