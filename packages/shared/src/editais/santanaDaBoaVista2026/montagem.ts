/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santana-da-boa-vista-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SANTANA_DA_BOA_VISTA, COMUNS_DO_CARGO_SANTANA_DA_BOA_VISTA, PROVAS_SANTANA_DA_BOA_VISTA } from './cargos.js';
import { EDITAL_PUBLICO_SANTANA_DA_BOA_VISTA } from './editalPublico.js';
import { COMUNS_SANTANA_DA_BOA_VISTA, ESPECIFICOS_SANTANA_DA_BOA_VISTA } from './textos.gerado.js';

export const MONTAGEM_SANTANA_DA_BOA_VISTA_2026: MontagemConcurso = {
  slug: 'santana-da-boa-vista-rs-2026',
  nome: 'Concurso da Prefeitura de Santana da Boa Vista-RS 2026/27',
  banca: 'Consesp',
  orgao: "Município de Santana da Boa Vista",
  municipio: "Santana da Boa Vista",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Notícia e arquivos no site da Prefeitura", "url": "https://www.santanadaboavista.rs.gov.br/noticia/visualizar/id/1713/?concurso-publico-no-0012026.html"}],
  cargos: CARGOS_SANTANA_DA_BOA_VISTA.map((c) =>
    montarCargo(c, PROVAS_SANTANA_DA_BOA_VISTA, COMUNS_SANTANA_DA_BOA_VISTA[COMUNS_DO_CARGO_SANTANA_DA_BOA_VISTA[c.codigo]!]!, ESPECIFICOS_SANTANA_DA_BOA_VISTA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SANTANA_DA_BOA_VISTA,
};
