/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vitoria-das-missoes-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_VITORIA_DAS_MISSOES, COMUNS_DO_CARGO_VITORIA_DAS_MISSOES, PROVAS_VITORIA_DAS_MISSOES } from './cargos.js';
import { EDITAL_PUBLICO_VITORIA_DAS_MISSOES } from './editalPublico.js';
import { COMUNS_VITORIA_DAS_MISSOES, ESPECIFICOS_VITORIA_DAS_MISSOES } from './textos.gerado.js';

export const MONTAGEM_VITORIA_DAS_MISSOES_2026: MontagemConcurso = {
  slug: 'vitoria-das-missoes-rs-2026',
  nome: 'Concurso da Prefeitura de Vitória das Missões-RS 2026/27',
  banca: 'Objetiva',
  orgao: "Município de Vitória das Missões",
  municipio: "Vitória das Missões",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [{"titulo": "Página do concurso no Instituto Objetiva", "url": "https://concursos.objetivas.com.br/informacoes/2636/"}],
  cargos: CARGOS_VITORIA_DAS_MISSOES.map((c) =>
    montarCargo(c, PROVAS_VITORIA_DAS_MISSOES, COMUNS_VITORIA_DAS_MISSOES[COMUNS_DO_CARGO_VITORIA_DAS_MISSOES[c.codigo]!]!, ESPECIFICOS_VITORIA_DAS_MISSOES[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_VITORIA_DAS_MISSOES,
};
