/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jose-dos-pinhais-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SAO_JOSE_DOS_PINHAIS, COMUNS_DO_CARGO_SAO_JOSE_DOS_PINHAIS, PROVAS_SAO_JOSE_DOS_PINHAIS } from './cargos.js';
import { EDITAL_PUBLICO_SAO_JOSE_DOS_PINHAIS } from './editalPublico.js';
import { COMUNS_SAO_JOSE_DOS_PINHAIS, ESPECIFICOS_SAO_JOSE_DOS_PINHAIS } from './textos.gerado.js';

export const MONTAGEM_SAO_JOSE_DOS_PINHAIS_2026: MontagemConcurso = {
  slug: 'sao-jose-dos-pinhais-pr-2026',
  nome: 'Concurso da Prefeitura de São José dos Pinhais-PR 2026/27',
  banca: 'AOCP',
  orgao: "Prefeitura Municipal de São José dos Pinhais",
  municipio: "São José dos Pinhais",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-04-04',
  links: [{"titulo": "Inscrições abertas no Instituto AOCP", "url": "https://www.institutoaocp.org.br/concursos/status/inscricoes-abertas"}],
  cargos: CARGOS_SAO_JOSE_DOS_PINHAIS.map((c) =>
    montarCargo(c, PROVAS_SAO_JOSE_DOS_PINHAIS, COMUNS_SAO_JOSE_DOS_PINHAIS[COMUNS_DO_CARGO_SAO_JOSE_DOS_PINHAIS[c.codigo]!]!, ESPECIFICOS_SAO_JOSE_DOS_PINHAIS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SAO_JOSE_DOS_PINHAIS,
};
