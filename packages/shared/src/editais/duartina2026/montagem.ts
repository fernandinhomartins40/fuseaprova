/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/duartina-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_DUARTINA, COMUNS_DO_CARGO_DUARTINA, PROVAS_DUARTINA } from './cargos.js';
import { EDITAL_PUBLICO_DUARTINA } from './editalPublico.js';
import { COMUNS_DUARTINA, ESPECIFICOS_DUARTINA } from './textos.gerado.js';

export const MONTAGEM_DUARTINA_2026: MontagemConcurso = {
  slug: 'duartina-sp-2026',
  nome: 'Concurso da Prefeitura de Duartina-SP 2026/27',
  banca: 'ESDN',
  orgao: 'Prefeitura Municipal de Duartina',
  municipio: 'Duartina',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Edital nº 01/2026 (nível superior) na ESDN',
      url: 'https://portal.selecao.esdnonline.com/edital/ver/4',
    },
  ],
  cargos: CARGOS_DUARTINA.map((c) =>
    montarCargo(
      c,
      PROVAS_DUARTINA,
      COMUNS_DUARTINA[COMUNS_DO_CARGO_DUARTINA[c.codigo]!]!,
      ESPECIFICOS_DUARTINA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_DUARTINA,
};
