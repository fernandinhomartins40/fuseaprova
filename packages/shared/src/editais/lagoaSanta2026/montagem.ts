/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/lagoa-santa-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_LAGOA_SANTA, COMUNS_DO_CARGO_LAGOA_SANTA, PROVAS_LAGOA_SANTA } from './cargos.js';
import { EDITAL_PUBLICO_LAGOA_SANTA } from './editalPublico.js';
import { COMUNS_LAGOA_SANTA, ESPECIFICOS_LAGOA_SANTA } from './textos.gerado.js';

export const MONTAGEM_LAGOA_SANTA_2026: MontagemConcurso = {
  slug: 'lagoa-santa-mg-2026',
  nome: 'Concurso da Prefeitura de Lagoa Santa-MG 2026/27',
  banca: 'IBGP',
  orgao: "Município de Lagoa Santa",
  municipio: "Lagoa Santa",
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [{"titulo": "Página do concurso no IBGP", "url": "https://www.ibgpconcursos.com.br/concurso.jsp?cod=791"}],
  cargos: CARGOS_LAGOA_SANTA.map((c) =>
    montarCargo(c, PROVAS_LAGOA_SANTA, COMUNS_LAGOA_SANTA[COMUNS_DO_CARGO_LAGOA_SANTA[c.codigo]!]!, ESPECIFICOS_LAGOA_SANTA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_LAGOA_SANTA,
};
