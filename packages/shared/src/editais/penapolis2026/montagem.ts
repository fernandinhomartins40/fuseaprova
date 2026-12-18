/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/penapolis-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PENAPOLIS, COMUNS_DO_CARGO_PENAPOLIS, PROVAS_PENAPOLIS } from './cargos.js';
import { EDITAL_PUBLICO_PENAPOLIS } from './editalPublico.js';
import { COMUNS_PENAPOLIS, ESPECIFICOS_PENAPOLIS } from './textos.gerado.js';

export const MONTAGEM_PENAPOLIS_2026: MontagemConcurso = {
  slug: 'penapolis-sp-2026',
  nome: 'Concurso da Prefeitura de Penápolis-SP 2026/27',
  banca: 'GL Consultoria',
  orgao: "Prefeitura Municipal de Penápolis",
  municipio: "Penápolis",
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-24',
  links: [{"titulo": "Página do concurso na GL Consultoria", "url": "https://portal.glconsultoria.com.br/edital/ver/355"}],
  cargos: CARGOS_PENAPOLIS.map((c) =>
    montarCargo(c, PROVAS_PENAPOLIS, COMUNS_PENAPOLIS[COMUNS_DO_CARGO_PENAPOLIS[c.codigo]!]!, ESPECIFICOS_PENAPOLIS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_PENAPOLIS,
};
