/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pinhais-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PINHAIS, COMUNS_DO_CARGO_PINHAIS, PROVAS_PINHAIS } from './cargos.js';
import { EDITAL_PUBLICO_PINHAIS } from './editalPublico.js';
import { COMUNS_PINHAIS, ESPECIFICOS_PINHAIS } from './textos.gerado.js';

export const MONTAGEM_PINHAIS_2026: MontagemConcurso = {
  slug: 'pinhais-pr-2026',
  nome: 'Concurso da Prefeitura de Pinhais-PR 2026/27',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Pinhais',
  municipio: 'Pinhais',
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-24',
  links: [
    {
      titulo: 'Página do Edital 01.002/2026 na Fundação FAFIPA',
      url: 'https://fundacaofafipa.org.br/concurso/4241-concurso-publico-do-municipio-de-pinhais-pr',
    },
  ],
  cargos: CARGOS_PINHAIS.map((c) =>
    montarCargo(
      c,
      PROVAS_PINHAIS,
      COMUNS_PINHAIS[COMUNS_DO_CARGO_PINHAIS[c.codigo]!]!,
      ESPECIFICOS_PINHAIS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PINHAIS,
};
