/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/simoes-filho-ba-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMARA_SIMOES_FILHO, COMUNS_DO_CARGO_CAMARA_SIMOES_FILHO, PROVAS_CAMARA_SIMOES_FILHO } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_SIMOES_FILHO } from './editalPublico.js';
import { COMUNS_CAMARA_SIMOES_FILHO, ESPECIFICOS_CAMARA_SIMOES_FILHO } from './textos.gerado.js';

export const MONTAGEM_CAMARA_SIMOES_FILHO_2026: MontagemConcurso = {
  slug: 'simoes-filho-ba-2026',
  nome: 'Concurso da Câmara de Simões Filho-BA 2026/27',
  banca: 'Consulplan',
  orgao: "Câmara Municipal de Simões Filho",
  municipio: "Simões Filho",
  uf: 'BA',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [{"titulo": "Página do concurso no Instituto Consulplan", "url": "https://www.institutoconsulplan.org.br/cmsf2026"}],
  cargos: CARGOS_CAMARA_SIMOES_FILHO.map((c) =>
    montarCargo(c, PROVAS_CAMARA_SIMOES_FILHO, COMUNS_CAMARA_SIMOES_FILHO[COMUNS_DO_CARGO_CAMARA_SIMOES_FILHO[c.codigo]!]!, ESPECIFICOS_CAMARA_SIMOES_FILHO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAMARA_SIMOES_FILHO,
};
