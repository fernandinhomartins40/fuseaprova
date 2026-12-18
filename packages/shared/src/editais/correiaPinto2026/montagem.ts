/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/correia-pinto-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CORREIA_PINTO, COMUNS_DO_CARGO_CORREIA_PINTO, PROVAS_CORREIA_PINTO } from './cargos.js';
import { EDITAL_PUBLICO_CORREIA_PINTO } from './editalPublico.js';
import { COMUNS_CORREIA_PINTO, ESPECIFICOS_CORREIA_PINTO } from './textos.gerado.js';

export const MONTAGEM_CORREIA_PINTO_2026: MontagemConcurso = {
  slug: 'correia-pinto-sc-2026',
  nome: 'Concurso da Prefeitura de Correia Pinto-SC 2026/27',
  banca: 'Legalle',
  orgao: "Prefeitura Municipal de Correia Pinto",
  municipio: "Correia Pinto",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-30',
  links: [{"titulo": "Página do concurso na Legalle", "url": "https://portal.editais.legalleconcursos.com.br/edital/ver/2573"}],
  cargos: CARGOS_CORREIA_PINTO.map((c) =>
    montarCargo(c, PROVAS_CORREIA_PINTO, COMUNS_CORREIA_PINTO[COMUNS_DO_CARGO_CORREIA_PINTO[c.codigo]!]!, ESPECIFICOS_CORREIA_PINTO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CORREIA_PINTO,
};
