/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gramado-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_GRAMADO, COMUNS_DO_CARGO_GRAMADO, PROVAS_GRAMADO } from './cargos.js';
import { EDITAL_PUBLICO_GRAMADO } from './editalPublico.js';
import { COMUNS_GRAMADO, ESPECIFICOS_GRAMADO } from './textos.gerado.js';

export const MONTAGEM_GRAMADO_2026: MontagemConcurso = {
  slug: 'gramado-rs-2026',
  nome: "Concurso da Prefeitura de Gramado-RS 2026/27",
  banca: 'Consulplan',
  orgao: "Prefeitura Municipal de Gramado",
  municipio: "Gramado",
  uf: 'RS',
  ano: 2026,
  dataProva: "2027-03-07",
  links: [{"titulo": "Página do concurso no Instituto Consulplan", "url": "https://www.institutoconsulplan.org.br/pref-gramado2026"}],
  cargos: CARGOS_GRAMADO.map((c) =>
    montarCargo(c, PROVAS_GRAMADO, COMUNS_GRAMADO[COMUNS_DO_CARGO_GRAMADO[c.codigo]!]!, ESPECIFICOS_GRAMADO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_GRAMADO,
};
