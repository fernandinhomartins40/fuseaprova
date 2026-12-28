/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/novo-sao-joaquim-mt-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_NOVO_SAO_JOAQUIM, COMUNS_DO_CARGO_NOVO_SAO_JOAQUIM, PROVAS_NOVO_SAO_JOAQUIM } from './cargos.js';
import { EDITAL_PUBLICO_NOVO_SAO_JOAQUIM } from './editalPublico.js';
import { COMUNS_NOVO_SAO_JOAQUIM, ESPECIFICOS_NOVO_SAO_JOAQUIM } from './textos.gerado.js';

export const MONTAGEM_NOVO_SAO_JOAQUIM_2026: MontagemConcurso = {
  slug: 'novo-sao-joaquim-mt-2026',
  nome: 'Concurso da Prefeitura de Novo São Joaquim-MT 2026/27',
  banca: 'IBGP',
  orgao: "Prefeitura Municipal de Novo São Joaquim",
  municipio: "Novo São Joaquim",
  uf: 'MT',
  ano: 2026,
  dataProva: "2027-02-21",
  links: [{"titulo": "Página do concurso no IBGP", "url": "https://novo.ibgpconcursos.com.br/concurso.jsp?cod=765"}],
  cargos: CARGOS_NOVO_SAO_JOAQUIM.map((c) =>
    montarCargo(c, PROVAS_NOVO_SAO_JOAQUIM, COMUNS_NOVO_SAO_JOAQUIM[COMUNS_DO_CARGO_NOVO_SAO_JOAQUIM[c.codigo]!]!, ESPECIFICOS_NOVO_SAO_JOAQUIM[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_NOVO_SAO_JOAQUIM,
};
