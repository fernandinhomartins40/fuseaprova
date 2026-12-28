/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jose-do-divino-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SAO_JOSE_DO_DIVINO,
  COMUNS_DO_CARGO_SAO_JOSE_DO_DIVINO,
  PROVAS_SAO_JOSE_DO_DIVINO,
} from './cargos.js';
import { EDITAL_PUBLICO_SAO_JOSE_DO_DIVINO } from './editalPublico.js';
import { COMUNS_SAO_JOSE_DO_DIVINO, ESPECIFICOS_SAO_JOSE_DO_DIVINO } from './textos.gerado.js';

export const MONTAGEM_SAO_JOSE_DO_DIVINO_2026: MontagemConcurso = {
  slug: 'sao-jose-do-divino-mg-2026',
  nome: 'Concurso da Prefeitura de São José do Divino-MG 2026/27',
  banca: 'IDEAP',
  orgao: 'Prefeitura Municipal de São José do Divino',
  municipio: 'São José do Divino',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-03-14',
  links: [
    {
      titulo: 'Página do concurso na Prefeitura',
      url: 'https://www.saojosedodivino.mg.gov.br/noticias/concurso-publico-no0012026',
    },
  ],
  cargos: CARGOS_SAO_JOSE_DO_DIVINO.map((c) =>
    montarCargo(
      c,
      PROVAS_SAO_JOSE_DO_DIVINO,
      COMUNS_SAO_JOSE_DO_DIVINO[COMUNS_DO_CARGO_SAO_JOSE_DO_DIVINO[c.codigo]!]!,
      ESPECIFICOS_SAO_JOSE_DO_DIVINO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SAO_JOSE_DO_DIVINO,
};
