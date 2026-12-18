/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vila-flores-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_VILA_FLORES, COMUNS_DO_CARGO_VILA_FLORES, PROVAS_VILA_FLORES } from './cargos.js';
import { EDITAL_PUBLICO_VILA_FLORES } from './editalPublico.js';
import { COMUNS_VILA_FLORES, ESPECIFICOS_VILA_FLORES } from './textos.gerado.js';

export const MONTAGEM_VILA_FLORES_2026: MontagemConcurso = {
  slug: 'vila-flores-rs-2026',
  nome: 'Concurso da Prefeitura de Vila Flores-RS 2026/27',
  banca: 'Legalle',
  orgao: "Município de Vila Flores",
  municipio: "Vila Flores",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-30',
  links: [{"titulo": "Página do concurso na Legalle", "url": "https://portal.editais.legalleconcursos.com.br/edital/ver/2581"}],
  cargos: CARGOS_VILA_FLORES.map((c) =>
    montarCargo(c, PROVAS_VILA_FLORES, COMUNS_VILA_FLORES[COMUNS_DO_CARGO_VILA_FLORES[c.codigo]!]!, ESPECIFICOS_VILA_FLORES[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_VILA_FLORES,
};
