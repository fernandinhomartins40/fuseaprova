/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/kalore-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_KALORE, COMUNS_DO_CARGO_KALORE, PROVAS_KALORE } from './cargos.js';
import { EDITAL_PUBLICO_KALORE } from './editalPublico.js';
import { COMUNS_KALORE, ESPECIFICOS_KALORE } from './textos.gerado.js';

export const MONTAGEM_KALORE_2026: MontagemConcurso = {
  slug: 'kalore-pr-2026',
  nome: 'Concurso da Prefeitura de Kaloré-PR 2026/27',
  banca: 'Univida',
  orgao: 'Prefeitura Municipal de Kaloré',
  municipio: 'Kaloré',
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso no Instituto Univida',
      url: 'https://www.institutounivida.org.br/concurso/kalorepref2026',
    },
  ],
  cargos: CARGOS_KALORE.map((c) =>
    montarCargo(
      c,
      PROVAS_KALORE,
      COMUNS_KALORE[COMUNS_DO_CARGO_KALORE[c.codigo]!]!,
      ESPECIFICOS_KALORE[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_KALORE,
};
