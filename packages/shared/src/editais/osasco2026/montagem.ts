/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/osasco-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_OSASCO, COMUNS_DO_CARGO_OSASCO, PROVAS_OSASCO } from './cargos.js';
import { EDITAL_PUBLICO_OSASCO } from './editalPublico.js';
import { COMUNS_OSASCO, ESPECIFICOS_OSASCO } from './textos.gerado.js';

export const MONTAGEM_OSASCO_2026: MontagemConcurso = {
  slug: 'osasco-sp-2026',
  nome: 'Prefeitura de Osasco',
  banca: 'Vunesp',
  orgao: 'Prefeitura do Município de Osasco',
  municipio: 'Osasco',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-03-07',
  links: [
    {
      titulo: 'Edital nº 003/2026 na Imprensa Oficial (IOMO 3129, páginas 91 a 137)',
      url: 'https://osasco.sp.gov.br/wp-content/uploads/2026/11/iomo-3129.pdf',
    },
  ],
  cargos: CARGOS_OSASCO.map((c) =>
    montarCargo(
      c,
      PROVAS_OSASCO,
      COMUNS_OSASCO[COMUNS_DO_CARGO_OSASCO[c.codigo]!]!,
      ESPECIFICOS_OSASCO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_OSASCO,
};
