/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sapucaia-do-sul-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SAPUCAIA_DO_SUL, COMUNS_DO_CARGO_SAPUCAIA_DO_SUL, PROVAS_SAPUCAIA_DO_SUL } from './cargos.js';
import { EDITAL_PUBLICO_SAPUCAIA_DO_SUL } from './editalPublico.js';
import { COMUNS_SAPUCAIA_DO_SUL, ESPECIFICOS_SAPUCAIA_DO_SUL } from './textos.gerado.js';

export const MONTAGEM_SAPUCAIA_DO_SUL_2026: MontagemConcurso = {
  slug: 'sapucaia-do-sul-rs-2026',
  nome: 'Concurso da Prefeitura de Sapucaia do Sul-RS 2026/27',
  banca: 'INQC',
  orgao: "Prefeitura Municipal de Sapucaia do Sul",
  municipio: "Sapucaia do Sul",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [{"titulo": "Página do concurso no INQC", "url": "https://ps-adm-785.selecao.net.br/informacoes/12/"}],
  cargos: CARGOS_SAPUCAIA_DO_SUL.map((c) =>
    montarCargo(c, PROVAS_SAPUCAIA_DO_SUL, COMUNS_SAPUCAIA_DO_SUL[COMUNS_DO_CARGO_SAPUCAIA_DO_SUL[c.codigo]!]!, ESPECIFICOS_SAPUCAIA_DO_SUL[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SAPUCAIA_DO_SUL,
};
