/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pinhais-2026-edital-003/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PINHAIS_003, COMUNS_DO_CARGO_PINHAIS_003, PROVAS_PINHAIS_003 } from './cargos.js';
import { EDITAL_PUBLICO_PINHAIS_003 } from './editalPublico.js';
import { COMUNS_PINHAIS_003, ESPECIFICOS_PINHAIS_003 } from './textos.gerado.js';

export const MONTAGEM_PINHAIS_003_2026: MontagemConcurso = {
  slug: 'pinhais-pr-2026-edital-003',
  nome: 'Concurso da Prefeitura de Pinhais-PR 2026/27 (Edital 003)',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Pinhais',
  municipio: 'Pinhais',
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-03-14',
  links: [
    {
      titulo: 'Página do Edital 01.003/2026 na Fundação FAFIPA',
      url: 'https://fundacaofafipa.org.br/concurso/4242-concurso-publico-do-municipio-de-pinhais-pr',
    },
  ],
  cargos: CARGOS_PINHAIS_003.map((c) =>
    montarCargo(
      c,
      PROVAS_PINHAIS_003,
      COMUNS_PINHAIS_003[COMUNS_DO_CARGO_PINHAIS_003[c.codigo]!]!,
      ESPECIFICOS_PINHAIS_003[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PINHAIS_003,
};
