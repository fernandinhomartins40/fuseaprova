/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-pinhao-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMARA_PINHAO, COMUNS_DO_CARGO_CAMARA_PINHAO, PROVAS_CAMARA_PINHAO } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_PINHAO } from './editalPublico.js';
import { COMUNS_CAMARA_PINHAO, ESPECIFICOS_CAMARA_PINHAO } from './textos.gerado.js';

export const MONTAGEM_CAMARA_PINHAO_2026: MontagemConcurso = {
  slug: 'camara-pinhao-pr-2026',
  nome: 'Concurso da Câmara de Pinhão-PR 2026/27',
  banca: 'OMNI',
  orgao: "Câmara Municipal de Pinhão",
  municipio: "Pinhão",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [{"titulo": "Página do concurso no Instituto OMNI", "url": "https://omniinstituto.org.br/informacoes/59/"}],
  cargos: CARGOS_CAMARA_PINHAO.map((c) =>
    montarCargo(c, PROVAS_CAMARA_PINHAO, COMUNS_CAMARA_PINHAO[COMUNS_DO_CARGO_CAMARA_PINHAO[c.codigo]!]!, ESPECIFICOS_CAMARA_PINHAO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAMARA_PINHAO,
};
