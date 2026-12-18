/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-luzia-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SANTA_LUZIA_MG, COMUNS_DO_CARGO_SANTA_LUZIA_MG, PROVAS_SANTA_LUZIA_MG } from './cargos.js';
import { EDITAL_PUBLICO_SANTA_LUZIA_MG } from './editalPublico.js';
import { COMUNS_SANTA_LUZIA_MG, ESPECIFICOS_SANTA_LUZIA_MG } from './textos.gerado.js';

export const MONTAGEM_SANTA_LUZIA_MG_2026: MontagemConcurso = {
  slug: 'santa-luzia-mg-2026',
  nome: 'Concurso da Prefeitura de Santa Luzia-MG 2026/27',
  banca: 'COTEC/FADENOR',
  orgao: "Prefeitura Municipal de Santa Luzia",
  municipio: "Santa Luzia",
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-03-14',
  links: [{"titulo": "Página do concurso na COTEC/FADENOR", "url": "https://cotec.fadenor.com.br/informacoes/36/"}],
  cargos: CARGOS_SANTA_LUZIA_MG.map((c) =>
    montarCargo(c, PROVAS_SANTA_LUZIA_MG, COMUNS_SANTA_LUZIA_MG[COMUNS_DO_CARGO_SANTA_LUZIA_MG[c.codigo]!]!, ESPECIFICOS_SANTA_LUZIA_MG[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SANTA_LUZIA_MG,
};
