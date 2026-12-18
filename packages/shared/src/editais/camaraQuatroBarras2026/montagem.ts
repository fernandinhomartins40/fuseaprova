/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-quatro-barras-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMARA_QUATRO_BARRAS, COMUNS_DO_CARGO_CAMARA_QUATRO_BARRAS, PROVAS_CAMARA_QUATRO_BARRAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_QUATRO_BARRAS } from './editalPublico.js';
import { COMUNS_CAMARA_QUATRO_BARRAS, ESPECIFICOS_CAMARA_QUATRO_BARRAS } from './textos.gerado.js';

export const MONTAGEM_CAMARA_QUATRO_BARRAS_2026: MontagemConcurso = {
  slug: 'camara-quatro-barras-pr-2026',
  nome: 'Concurso da Câmara de Quatro Barras-PR 2026/27',
  banca: 'Consulpam',
  orgao: "Câmara Municipal de Quatro Barras",
  municipio: "Quatro Barras",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso no Instituto Consulpam", "url": "https://www.consulpam.com.br/index.php?menu=concursos&acao=ver&id=887"}],
  cargos: CARGOS_CAMARA_QUATRO_BARRAS.map((c) =>
    montarCargo(c, PROVAS_CAMARA_QUATRO_BARRAS, COMUNS_CAMARA_QUATRO_BARRAS[COMUNS_DO_CARGO_CAMARA_QUATRO_BARRAS[c.codigo]!]!, ESPECIFICOS_CAMARA_QUATRO_BARRAS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAMARA_QUATRO_BARRAS,
};
