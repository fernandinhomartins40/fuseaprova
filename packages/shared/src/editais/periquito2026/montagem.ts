/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/periquito-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PERIQUITO, COMUNS_DO_CARGO_PERIQUITO, PROVAS_PERIQUITO } from './cargos.js';
import { EDITAL_PUBLICO_PERIQUITO } from './editalPublico.js';
import { COMUNS_PERIQUITO, ESPECIFICOS_PERIQUITO } from './textos.gerado.js';

export const MONTAGEM_PERIQUITO_2026: MontagemConcurso = {
  slug: 'periquito-mg-2026',
  nome: 'Concurso da Prefeitura de Periquito-MG 2026/27',
  banca: 'IBGP',
  orgao: 'Prefeitura Municipal de Periquito',
  municipio: 'Periquito',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-04-25',
  links: [
    {
      titulo: 'Página do concurso no IBGP',
      url: 'https://novo.ibgpconcursos.com.br/concurso.jsp?cod=820',
    },
  ],
  cargos: CARGOS_PERIQUITO.map((c) =>
    montarCargo(
      c,
      PROVAS_PERIQUITO,
      COMUNS_PERIQUITO[COMUNS_DO_CARGO_PERIQUITO[c.codigo]!]!,
      ESPECIFICOS_PERIQUITO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PERIQUITO,
};
