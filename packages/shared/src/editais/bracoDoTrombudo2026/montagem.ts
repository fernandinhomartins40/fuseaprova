/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/braco-do-trombudo-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_BRACO_DO_TROMBUDO, COMUNS_DO_CARGO_BRACO_DO_TROMBUDO, PROVAS_BRACO_DO_TROMBUDO } from './cargos.js';
import { EDITAL_PUBLICO_BRACO_DO_TROMBUDO } from './editalPublico.js';
import { COMUNS_BRACO_DO_TROMBUDO, ESPECIFICOS_BRACO_DO_TROMBUDO } from './textos.gerado.js';

export const MONTAGEM_BRACO_DO_TROMBUDO_2026: MontagemConcurso = {
  slug: 'braco-do-trombudo-sc-2026',
  nome: 'Concurso da Prefeitura de Braço do Trombudo-SC 2026/27',
  banca: 'Actio',
  orgao: "Município de Braço do Trombudo",
  municipio: "Braço do Trombudo",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [{"titulo": "Página do concurso na Actio", "url": "https://portal.actio.srv.br/edital/ver/124"}],
  cargos: CARGOS_BRACO_DO_TROMBUDO.map((c) =>
    montarCargo(c, PROVAS_BRACO_DO_TROMBUDO, COMUNS_BRACO_DO_TROMBUDO[COMUNS_DO_CARGO_BRACO_DO_TROMBUDO[c.codigo]!]!, ESPECIFICOS_BRACO_DO_TROMBUDO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_BRACO_DO_TROMBUDO,
};
