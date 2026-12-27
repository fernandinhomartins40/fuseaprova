/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campo-limpo-de-goias-go-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMPO_LIMPO_DE_GOIAS, COMUNS_DO_CARGO_CAMPO_LIMPO_DE_GOIAS, PROVAS_CAMPO_LIMPO_DE_GOIAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMPO_LIMPO_DE_GOIAS } from './editalPublico.js';
import { COMUNS_CAMPO_LIMPO_DE_GOIAS, ESPECIFICOS_CAMPO_LIMPO_DE_GOIAS } from './textos.gerado.js';

export const MONTAGEM_CAMPO_LIMPO_DE_GOIAS_2026: MontagemConcurso = {
  slug: 'campo-limpo-de-goias-go-2026',
  nome: "Concurso da Prefeitura de Campo Limpo de Goiás-GO 2026/27",
  banca: 'Itame',
  orgao: "Prefeitura e Câmara Municipal de Campo Limpo de Goiás",
  municipio: "Campo Limpo de Goiás",
  uf: 'GO',
  ano: 2026,
  dataProva: "2027-03-14",
  links: [{"titulo": "Página do concurso no Itame", "url": "https://itame.selecao.net.br/informacoes/39/"}],
  cargos: CARGOS_CAMPO_LIMPO_DE_GOIAS.map((c) =>
    montarCargo(c, PROVAS_CAMPO_LIMPO_DE_GOIAS, COMUNS_CAMPO_LIMPO_DE_GOIAS[COMUNS_DO_CARGO_CAMPO_LIMPO_DE_GOIAS[c.codigo]!]!, ESPECIFICOS_CAMPO_LIMPO_DE_GOIAS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAMPO_LIMPO_DE_GOIAS,
};
