/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paraiso-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PARAISO, COMUNS_DO_CARGO_PARAISO, PROVAS_PARAISO } from './cargos.js';
import { EDITAL_PUBLICO_PARAISO } from './editalPublico.js';
import { COMUNS_PARAISO, ESPECIFICOS_PARAISO } from './textos.gerado.js';

export const MONTAGEM_PARAISO_2026: MontagemConcurso = {
  slug: 'paraiso-sp-2026',
  nome: 'Concurso da Prefeitura de Paraíso-SP 2026/27',
  banca: 'GL Consultoria',
  orgao: "Prefeitura Municipal de Paraíso",
  municipio: "Paraíso",
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [{"titulo": "Página do concurso na GL Consultoria", "url": "https://portal.glconsultoria.com.br/edital/ver/358"}],
  cargos: CARGOS_PARAISO.map((c) =>
    montarCargo(c, PROVAS_PARAISO, COMUNS_PARAISO[COMUNS_DO_CARGO_PARAISO[c.codigo]!]!, ESPECIFICOS_PARAISO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_PARAISO,
};
