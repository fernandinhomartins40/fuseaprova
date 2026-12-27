/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-cuiaba-mt-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_CAMARA_CUIABA,
  COMUNS_DO_CARGO_CAMARA_CUIABA,
  PROVAS_CAMARA_CUIABA,
} from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_CUIABA } from './editalPublico.js';
import { COMUNS_CAMARA_CUIABA, ESPECIFICOS_CAMARA_CUIABA } from './textos.gerado.js';

export const MONTAGEM_CAMARA_CUIABA_2026: MontagemConcurso = {
  slug: 'camara-cuiaba-mt-2026',
  nome: 'Concurso da Câmara de Cuiabá-MT 2026/27',
  banca: 'Selecon',
  orgao: 'Câmara Municipal de Cuiabá',
  municipio: 'Cuiabá',
  uf: 'MT',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    {
      titulo: 'Página do concurso no Selecon',
      url: 'https://selecon-mt.selecao.net.br/informacoes/102/',
    },
  ],
  cargos: CARGOS_CAMARA_CUIABA.map((c) =>
    montarCargo(
      c,
      PROVAS_CAMARA_CUIABA,
      COMUNS_CAMARA_CUIABA[COMUNS_DO_CARGO_CAMARA_CUIABA[c.codigo]!]!,
      ESPECIFICOS_CAMARA_CUIABA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CAMARA_CUIABA,
};
