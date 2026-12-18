/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-aguas-frias-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMARA_AGUAS_FRIAS, COMUNS_DO_CARGO_CAMARA_AGUAS_FRIAS, PROVAS_CAMARA_AGUAS_FRIAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_AGUAS_FRIAS } from './editalPublico.js';
import { COMUNS_CAMARA_AGUAS_FRIAS, ESPECIFICOS_CAMARA_AGUAS_FRIAS } from './textos.gerado.js';

export const MONTAGEM_CAMARA_AGUAS_FRIAS_2026: MontagemConcurso = {
  slug: 'camara-aguas-frias-sc-2026',
  nome: 'Concurso da Câmara de Águas Frias-SC 2026/27',
  banca: 'FAFIPA',
  orgao: "Câmara Municipal de Águas Frias",
  municipio: "Águas Frias",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso na Fundação FAFIPA", "url": "https://fundacaofafipa.org.br/concurso/4231-concurso-publico-da-camara-municipal-de-aguas-frias-sc"}],
  cargos: CARGOS_CAMARA_AGUAS_FRIAS.map((c) =>
    montarCargo(c, PROVAS_CAMARA_AGUAS_FRIAS, COMUNS_CAMARA_AGUAS_FRIAS[COMUNS_DO_CARGO_CAMARA_AGUAS_FRIAS[c.codigo]!]!, ESPECIFICOS_CAMARA_AGUAS_FRIAS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAMARA_AGUAS_FRIAS,
};
