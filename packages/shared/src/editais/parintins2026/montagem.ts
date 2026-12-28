/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/parintins-am-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PARINTINS, COMUNS_DO_CARGO_PARINTINS, PROVAS_PARINTINS } from './cargos.js';
import { EDITAL_PUBLICO_PARINTINS } from './editalPublico.js';
import { COMUNS_PARINTINS, ESPECIFICOS_PARINTINS } from './textos.gerado.js';

export const MONTAGEM_PARINTINS_2026: MontagemConcurso = {
  slug: 'parintins-am-2026',
  nome: 'Concurso da Prefeitura de Parintins-AM 2026/27',
  banca: 'FGV',
  orgao: 'Prefeitura Municipal de Parintins',
  municipio: 'Parintins',
  uf: 'AM',
  ano: 2026,
  dataProva: '2027-05-16',
  links: [
    {
      titulo: 'Página do concurso na FGV',
      url: 'https://conhecimento.fgv.br/concursos/prefparintins',
    },
  ],
  cargos: CARGOS_PARINTINS.map((c) =>
    montarCargo(
      c,
      PROVAS_PARINTINS,
      COMUNS_PARINTINS[COMUNS_DO_CARGO_PARINTINS[c.codigo]!]!,
      ESPECIFICOS_PARINTINS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PARINTINS,
};
