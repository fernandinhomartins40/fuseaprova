/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/cascavel-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CASCAVEL, COMUNS_DO_CARGO_CASCAVEL, PROVAS_CASCAVEL } from './cargos.js';
import { EDITAL_PUBLICO_CASCAVEL } from './editalPublico.js';
import { COMUNS_CASCAVEL, ESPECIFICOS_CASCAVEL } from './textos.gerado.js';

export const MONTAGEM_CASCAVEL_2026: MontagemConcurso = {
  slug: 'cascavel-pr-2026',
  nome: 'Concurso da Prefeitura de Cascavel-PR 2026/27',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Cascavel',
  municipio: 'Cascavel',
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso na Fundação FAFIPA',
      url: 'https://fafipa.selecao.net.br/concurso/4247-concurso-publico-do-municipio-de-cascavel-pr',
    },
  ],
  cargos: CARGOS_CASCAVEL.map((c) =>
    montarCargo(
      c,
      PROVAS_CASCAVEL,
      COMUNS_CASCAVEL[COMUNS_DO_CARGO_CASCAVEL[c.codigo]!]!,
      ESPECIFICOS_CASCAVEL[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CASCAVEL,
};
