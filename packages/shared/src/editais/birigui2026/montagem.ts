/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/birigui-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_BIRIGUI, COMUNS_DO_CARGO_BIRIGUI, PROVAS_BIRIGUI } from './cargos.js';
import { EDITAL_PUBLICO_BIRIGUI } from './editalPublico.js';
import { COMUNS_BIRIGUI, ESPECIFICOS_BIRIGUI } from './textos.gerado.js';

export const MONTAGEM_BIRIGUI_2026: MontagemConcurso = {
  slug: 'birigui-sp-2026',
  nome: 'Concurso da Prefeitura de Birigui-SP 2026/27',
  banca: 'Access',
  orgao: 'Prefeitura Municipal de Birigui',
  municipio: 'Birigui',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso no Instituto Access',
      url: 'https://concursos.access.org.br/informacoes/191/',
    },
  ],
  cargos: CARGOS_BIRIGUI.map((c) =>
    montarCargo(
      c,
      PROVAS_BIRIGUI,
      COMUNS_BIRIGUI[COMUNS_DO_CARGO_BIRIGUI[c.codigo]!]!,
      ESPECIFICOS_BIRIGUI[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_BIRIGUI,
};
