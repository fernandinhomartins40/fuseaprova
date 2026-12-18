/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/mesopolis-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_MESOPOLIS, COMUNS_DO_CARGO_MESOPOLIS, PROVAS_MESOPOLIS } from './cargos.js';
import { EDITAL_PUBLICO_MESOPOLIS } from './editalPublico.js';
import { COMUNS_MESOPOLIS, ESPECIFICOS_MESOPOLIS } from './textos.gerado.js';

export const MONTAGEM_MESOPOLIS_2026: MontagemConcurso = {
  slug: 'mesopolis-sp-2026',
  nome: 'Concurso da Prefeitura de Mesópolis-SP 2026/27',
  banca: 'Gama',
  orgao: 'Prefeitura Municipal de Mesópolis',
  municipio: 'Mesópolis',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso na Gama Consultoria',
      url: 'https://gama.selecao.net.br/informacoes/44/',
    },
  ],
  cargos: CARGOS_MESOPOLIS.map((c) =>
    montarCargo(
      c,
      PROVAS_MESOPOLIS,
      COMUNS_MESOPOLIS[COMUNS_DO_CARGO_MESOPOLIS[c.codigo]!]!,
      ESPECIFICOS_MESOPOLIS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_MESOPOLIS,
};
