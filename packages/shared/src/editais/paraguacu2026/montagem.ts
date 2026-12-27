/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/paraguacu-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PARAGUACU, COMUNS_DO_CARGO_PARAGUACU, PROVAS_PARAGUACU } from './cargos.js';
import { EDITAL_PUBLICO_PARAGUACU } from './editalPublico.js';
import { COMUNS_PARAGUACU, ESPECIFICOS_PARAGUACU } from './textos.gerado.js';

export const MONTAGEM_PARAGUACU_2026: MontagemConcurso = {
  slug: 'paraguacu-mg-2026',
  nome: 'Concurso da Prefeitura de Paraguaçu-MG 2026/27',
  banca: 'IBDO',
  orgao: 'Prefeitura Municipal de Paraguaçu',
  municipio: 'Paraguaçu',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso no IBDO Projetos',
      url: 'https://concursos.ibdoprojetos.org.br/informacoes/109/',
    },
  ],
  cargos: CARGOS_PARAGUACU.map((c) =>
    montarCargo(
      c,
      PROVAS_PARAGUACU,
      COMUNS_PARAGUACU[COMUNS_DO_CARGO_PARAGUACU[c.codigo]!]!,
      ESPECIFICOS_PARAGUACU[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PARAGUACU,
};
