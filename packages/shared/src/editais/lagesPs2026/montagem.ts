/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/lages-sc-2026-ps/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_LAGES_PS, COMUNS_DO_CARGO_LAGES_PS, PROVAS_LAGES_PS } from './cargos.js';
import { EDITAL_PUBLICO_LAGES_PS } from './editalPublico.js';
import { COMUNS_LAGES_PS, ESPECIFICOS_LAGES_PS } from './textos.gerado.js';

export const MONTAGEM_LAGES_PS_2026: MontagemConcurso = {
  slug: 'lages-sc-2026-ps',
  nome: 'Processo Seletivo da Prefeitura de Lages-SC 2026/27',
  banca: 'IBAM',
  orgao: 'Prefeitura Municipal de Lages',
  municipio: 'Lages',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do processo seletivo no IBAM',
      url: 'https://www.ibam-concursos.org.br/documento.asp?cod=388',
    },
  ],
  cargos: CARGOS_LAGES_PS.map((c) =>
    montarCargo(
      c,
      PROVAS_LAGES_PS,
      COMUNS_LAGES_PS[COMUNS_DO_CARGO_LAGES_PS[c.codigo]!]!,
      ESPECIFICOS_LAGES_PS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_LAGES_PS,
};
