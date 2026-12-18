/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/barra-do-garcas-mt-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_BARRA_DO_GARCAS, COMUNS_DO_CARGO_BARRA_DO_GARCAS, PROVAS_BARRA_DO_GARCAS } from './cargos.js';
import { EDITAL_PUBLICO_BARRA_DO_GARCAS } from './editalPublico.js';
import { COMUNS_BARRA_DO_GARCAS, ESPECIFICOS_BARRA_DO_GARCAS } from './textos.gerado.js';

export const MONTAGEM_BARRA_DO_GARCAS_2026: MontagemConcurso = {
  slug: 'barra-do-garcas-mt-2026',
  nome: 'Concurso da Prefeitura de Barra do Garças-MT 2026/27',
  banca: 'Selecon',
  orgao: "Prefeitura Municipal de Barra do Garças",
  municipio: "Barra do Garças",
  uf: 'MT',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Edital nº 001/2026 (Educação) na Selecon", "url": "https://selecon-mt.selecao.net.br/informacoes/105/"}],
  cargos: CARGOS_BARRA_DO_GARCAS.map((c) =>
    montarCargo(c, PROVAS_BARRA_DO_GARCAS, COMUNS_BARRA_DO_GARCAS[COMUNS_DO_CARGO_BARRA_DO_GARCAS[c.codigo]!]!, ESPECIFICOS_BARRA_DO_GARCAS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_BARRA_DO_GARCAS,
};
