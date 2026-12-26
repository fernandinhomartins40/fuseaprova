/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sao-goncalo-rj-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SAO_GONCALO, COMUNS_DO_CARGO_SAO_GONCALO, PROVAS_SAO_GONCALO } from './cargos.js';
import { EDITAL_PUBLICO_SAO_GONCALO } from './editalPublico.js';
import { COMUNS_SAO_GONCALO, ESPECIFICOS_SAO_GONCALO } from './textos.gerado.js';

export const MONTAGEM_SAO_GONCALO_2026: MontagemConcurso = {
  slug: 'sao-goncalo-rj-2026',
  nome: 'Concurso da Prefeitura de São Gonçalo-RJ 2026/27',
  banca: 'Selecon',
  orgao: 'Prefeitura Municipal de São Gonçalo',
  municipio: 'São Gonçalo',
  uf: 'RJ',
  ano: 2026,
  dataProva: null,
  links: [
    {
      titulo: 'Página do concurso no Instituto Selecon',
      url: 'https://selecon.selecao.net.br/informacoes/73/',
    },
  ],
  cargos: CARGOS_SAO_GONCALO.map((c) =>
    montarCargo(
      c,
      PROVAS_SAO_GONCALO,
      COMUNS_SAO_GONCALO[COMUNS_DO_CARGO_SAO_GONCALO[c.codigo]!]!,
      ESPECIFICOS_SAO_GONCALO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SAO_GONCALO,
};
