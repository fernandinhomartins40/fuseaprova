/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jorge-do-ivai-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SAO_JORGE_DO_IVAI, COMUNS_DO_CARGO_SAO_JORGE_DO_IVAI, PROVAS_SAO_JORGE_DO_IVAI } from './cargos.js';
import { EDITAL_PUBLICO_SAO_JORGE_DO_IVAI } from './editalPublico.js';
import { COMUNS_SAO_JORGE_DO_IVAI, ESPECIFICOS_SAO_JORGE_DO_IVAI } from './textos.gerado.js';

export const MONTAGEM_SAO_JORGE_DO_IVAI_2026: MontagemConcurso = {
  slug: 'sao-jorge-do-ivai-pr-2026',
  nome: 'Concurso da Prefeitura de São Jorge do Ivaí-PR 2026/27',
  banca: 'FAFIPA',
  orgao: "Prefeitura do Município de São Jorge do Ivaí",
  municipio: "São Jorge do Ivaí",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{"titulo": "Página do concurso na Fundação FAFIPA", "url": "https://www.fundacaofafipa.org.br/concurso/4236-concurso-publico-do-municipio-de-sao-jorge-do-ivai-pr"}],
  cargos: CARGOS_SAO_JORGE_DO_IVAI.map((c) =>
    montarCargo(c, PROVAS_SAO_JORGE_DO_IVAI, COMUNS_SAO_JORGE_DO_IVAI[COMUNS_DO_CARGO_SAO_JORGE_DO_IVAI[c.codigo]!]!, ESPECIFICOS_SAO_JORGE_DO_IVAI[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SAO_JORGE_DO_IVAI,
};
