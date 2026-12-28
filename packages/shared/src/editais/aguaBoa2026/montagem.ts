/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/agua-boa-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_AGUA_BOA, COMUNS_DO_CARGO_AGUA_BOA, PROVAS_AGUA_BOA } from './cargos.js';
import { EDITAL_PUBLICO_AGUA_BOA } from './editalPublico.js';
import { COMUNS_AGUA_BOA, ESPECIFICOS_AGUA_BOA } from './textos.gerado.js';

export const MONTAGEM_AGUA_BOA_2026: MontagemConcurso = {
  slug: 'agua-boa-mg-2026',
  nome: 'Concurso da Prefeitura de Água Boa-MG 2026/27',
  banca: 'IBGP',
  orgao: "Prefeitura Municipal de Água Boa",
  municipio: "Água Boa",
  uf: 'MG',
  ano: 2026,
  dataProva: "2027-03-21",
  links: [{"titulo": "Página do concurso no IBGP", "url": "https://novo.ibgpconcursos.com.br/concurso.jsp?cod=775"}],
  cargos: CARGOS_AGUA_BOA.map((c) =>
    montarCargo(c, PROVAS_AGUA_BOA, COMUNS_AGUA_BOA[COMUNS_DO_CARGO_AGUA_BOA[c.codigo]!]!, ESPECIFICOS_AGUA_BOA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_AGUA_BOA,
};
