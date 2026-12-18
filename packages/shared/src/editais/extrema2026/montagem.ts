/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/extrema-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_EXTREMA, COMUNS_DO_CARGO_EXTREMA, PROVAS_EXTREMA } from './cargos.js';
import { EDITAL_PUBLICO_EXTREMA } from './editalPublico.js';
import { COMUNS_EXTREMA, ESPECIFICOS_EXTREMA } from './textos.gerado.js';

export const MONTAGEM_EXTREMA_2026: MontagemConcurso = {
  slug: 'extrema-mg-2026',
  nome: 'Concurso da Prefeitura de Extrema-MG 2026/27',
  banca: 'Consulplan',
  orgao: "Prefeitura Municipal de Extrema",
  municipio: "Extrema",
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-04-18',
  links: [{"titulo": "Página do concurso no Instituto Consulplan", "url": "https://www.institutoconsulplan.org.br/pref-extrema2026"}],
  cargos: CARGOS_EXTREMA.map((c) =>
    montarCargo(c, PROVAS_EXTREMA, COMUNS_EXTREMA[COMUNS_DO_CARGO_EXTREMA[c.codigo]!]!, ESPECIFICOS_EXTREMA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_EXTREMA,
};
