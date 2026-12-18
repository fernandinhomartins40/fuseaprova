/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/furb-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_FURB, COMUNS_DO_CARGO_FURB, PROVAS_FURB } from './cargos.js';
import { EDITAL_PUBLICO_FURB } from './editalPublico.js';
import { COMUNS_FURB, ESPECIFICOS_FURB } from './textos.gerado.js';

export const MONTAGEM_FURB_2026: MontagemConcurso = {
  slug: 'furb-sc-2026',
  nome: 'Processo Seletivo da FURB (Universidade Regional de Blumenau) 2026/27',
  banca: 'FURB',
  orgao: 'Fundação Universidade Regional de Blumenau (FURB)',
  municipio: 'Blumenau',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do PSPS 007/2026 na FURB',
      url: 'https://concursos.furb.br/concurso/593-furb-psps-edital-no-0072026',
    },
  ],
  cargos: CARGOS_FURB.map((c) =>
    montarCargo(
      c,
      PROVAS_FURB,
      COMUNS_FURB[COMUNS_DO_CARGO_FURB[c.codigo]!]!,
      ESPECIFICOS_FURB[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_FURB,
};
