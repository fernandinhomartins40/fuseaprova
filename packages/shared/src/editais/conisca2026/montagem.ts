/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/conisca-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CONISCA, COMUNS_DO_CARGO_CONISCA, PROVAS_CONISCA } from './cargos.js';
import { EDITAL_PUBLICO_CONISCA } from './editalPublico.js';
import { COMUNS_CONISCA, ESPECIFICOS_CONISCA } from './textos.gerado.js';

export const MONTAGEM_CONISCA_2026: MontagemConcurso = {
  slug: 'conisca-sp-2026',
  nome: 'Seleção Pública do Consórcio CONISCA (Circuito das Águas-SP) 2026/27',
  banca: 'INDEPAC',
  orgao: 'Consórcio Intermunicipal de Saúde do Circuito das Águas (CONISCA), sede em Lindoia-SP',
  municipio: 'Lindoia',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página da seleção no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/130/',
    },
  ],
  cargos: CARGOS_CONISCA.map((c) =>
    montarCargo(
      c,
      PROVAS_CONISCA,
      COMUNS_CONISCA[COMUNS_DO_CARGO_CONISCA[c.codigo]!]!,
      ESPECIFICOS_CONISCA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CONISCA,
};
