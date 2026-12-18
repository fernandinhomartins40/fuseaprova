/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/piraquara-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PIRAQUARA, COMUNS_DO_CARGO_PIRAQUARA, PROVAS_PIRAQUARA } from './cargos.js';
import { EDITAL_PUBLICO_PIRAQUARA } from './editalPublico.js';
import { COMUNS_PIRAQUARA, ESPECIFICOS_PIRAQUARA } from './textos.gerado.js';

export const MONTAGEM_PIRAQUARA_2026: MontagemConcurso = {
  slug: 'piraquara-pr-2026',
  nome: 'Concurso da Prefeitura de Piraquara-PR 2026/27',
  banca: 'Instituto Univida',
  orgao: "Prefeitura Municipal de Piraquara",
  municipio: "Piraquara",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso no Instituto Univida", "url": "https://www.institutounivida.org.br/concurso/piraquara2026"}],
  cargos: CARGOS_PIRAQUARA.map((c) =>
    montarCargo(c, PROVAS_PIRAQUARA, COMUNS_PIRAQUARA[COMUNS_DO_CARGO_PIRAQUARA[c.codigo]!]!, ESPECIFICOS_PIRAQUARA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_PIRAQUARA,
};
