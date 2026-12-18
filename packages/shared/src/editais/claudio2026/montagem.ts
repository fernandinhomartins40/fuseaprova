/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/claudio-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CLAUDIO, COMUNS_DO_CARGO_CLAUDIO, PROVAS_CLAUDIO } from './cargos.js';
import { EDITAL_PUBLICO_CLAUDIO } from './editalPublico.js';
import { COMUNS_CLAUDIO, ESPECIFICOS_CLAUDIO } from './textos.gerado.js';

export const MONTAGEM_CLAUDIO_2026: MontagemConcurso = {
  slug: 'claudio-mg-2026',
  nome: 'Concurso da Prefeitura de Cláudio-MG 2026/27',
  banca: 'IBGP',
  orgao: "Município de Cláudio",
  municipio: "Cláudio",
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-04-04',
  links: [{"titulo": "Edital 02/2026 no IBGP", "url": "https://www.ibgpconcursos.com.br/concurso.jsp?cod=814"}],
  cargos: CARGOS_CLAUDIO.map((c) =>
    montarCargo(c, PROVAS_CLAUDIO, COMUNS_CLAUDIO[COMUNS_DO_CARGO_CLAUDIO[c.codigo]!]!, ESPECIFICOS_CLAUDIO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CLAUDIO,
};
