/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/irapua-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_IRAPUA, COMUNS_DO_CARGO_IRAPUA, PROVAS_IRAPUA } from './cargos.js';
import { EDITAL_PUBLICO_IRAPUA } from './editalPublico.js';
import { COMUNS_IRAPUA, ESPECIFICOS_IRAPUA } from './textos.gerado.js';

export const MONTAGEM_IRAPUA_2026: MontagemConcurso = {
  slug: 'irapua-sp-2026',
  nome: 'Processo Seletivo da Prefeitura de Irapuã-SP 2026/27',
  banca: 'INDEPAC',
  orgao: 'Prefeitura Municipal de Irapuã',
  municipio: 'Irapuã',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [
    {
      titulo: 'Página do processo seletivo no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/129/',
    },
  ],
  cargos: CARGOS_IRAPUA.map((c) =>
    montarCargo(
      c,
      PROVAS_IRAPUA,
      COMUNS_IRAPUA[COMUNS_DO_CARGO_IRAPUA[c.codigo]!]!,
      ESPECIFICOS_IRAPUA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_IRAPUA,
};
