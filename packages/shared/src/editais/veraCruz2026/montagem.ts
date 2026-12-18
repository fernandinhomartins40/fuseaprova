/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vera-cruz-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_VERA_CRUZ, COMUNS_DO_CARGO_VERA_CRUZ, PROVAS_VERA_CRUZ } from './cargos.js';
import { EDITAL_PUBLICO_VERA_CRUZ } from './editalPublico.js';
import { COMUNS_VERA_CRUZ, ESPECIFICOS_VERA_CRUZ } from './textos.gerado.js';

export const MONTAGEM_VERA_CRUZ_2026: MontagemConcurso = {
  slug: 'vera-cruz-rs-2026',
  nome: 'Concurso da Prefeitura de Vera Cruz-RS 2026/27',
  banca: 'Instituto Legalle',
  orgao: "Município de Vera Cruz",
  municipio: "Vera Cruz",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{"titulo": "Página do concurso no Instituto Legalle", "url": "https://portal.institutolegalle.org.br/edital/ver/93"}],
  cargos: CARGOS_VERA_CRUZ.map((c) =>
    montarCargo(c, PROVAS_VERA_CRUZ, COMUNS_VERA_CRUZ[COMUNS_DO_CARGO_VERA_CRUZ[c.codigo]!]!, ESPECIFICOS_VERA_CRUZ[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_VERA_CRUZ,
};
