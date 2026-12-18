/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itu-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_ITU, COMUNS_DO_CARGO_ITU, PROVAS_ITU } from './cargos.js';
import { EDITAL_PUBLICO_ITU } from './editalPublico.js';
import { COMUNS_ITU, ESPECIFICOS_ITU } from './textos.gerado.js';

export const MONTAGEM_ITU_2026: MontagemConcurso = {
  slug: 'itu-sp-2026',
  nome: 'Concurso da Prefeitura de Itu-SP 2026/27',
  banca: 'IGECS',
  orgao: "Prefeitura da Estância Turística de Itu",
  municipio: "Itu",
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-03-21',
  links: [{"titulo": "Publicações do concurso no IGECS", "url": "https://www.igecs.org.br/concursos/publicacoes/MTc=/OTQ="}],
  cargos: CARGOS_ITU.map((c) =>
    montarCargo(c, PROVAS_ITU, COMUNS_ITU[COMUNS_DO_CARGO_ITU[c.codigo]!]!, ESPECIFICOS_ITU[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_ITU,
};
