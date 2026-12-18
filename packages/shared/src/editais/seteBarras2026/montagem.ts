/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sete-barras-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SETE_BARRAS, COMUNS_DO_CARGO_SETE_BARRAS, PROVAS_SETE_BARRAS } from './cargos.js';
import { EDITAL_PUBLICO_SETE_BARRAS } from './editalPublico.js';
import { COMUNS_SETE_BARRAS, ESPECIFICOS_SETE_BARRAS } from './textos.gerado.js';

export const MONTAGEM_SETE_BARRAS_2026: MontagemConcurso = {
  slug: 'sete-barras-sp-2026',
  nome: 'Concurso da Prefeitura de Sete Barras-SP 2026/27',
  banca: 'INDEPAC',
  orgao: 'Prefeitura Municipal de Sete Barras',
  municipio: 'Sete Barras',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-10',
  links: [
    {
      titulo: 'Página do concurso no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/127/',
    },
  ],
  cargos: CARGOS_SETE_BARRAS.map((c) =>
    montarCargo(
      c,
      PROVAS_SETE_BARRAS,
      COMUNS_SETE_BARRAS[COMUNS_DO_CARGO_SETE_BARRAS[c.codigo]!]!,
      ESPECIFICOS_SETE_BARRAS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SETE_BARRAS,
};
