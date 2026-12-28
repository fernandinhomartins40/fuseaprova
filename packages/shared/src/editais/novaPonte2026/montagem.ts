/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/nova-ponte-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_NOVA_PONTE, COMUNS_DO_CARGO_NOVA_PONTE, PROVAS_NOVA_PONTE } from './cargos.js';
import { EDITAL_PUBLICO_NOVA_PONTE } from './editalPublico.js';
import { COMUNS_NOVA_PONTE, ESPECIFICOS_NOVA_PONTE } from './textos.gerado.js';

export const MONTAGEM_NOVA_PONTE_2026: MontagemConcurso = {
  slug: 'nova-ponte-mg-2026',
  nome: 'Concurso da Prefeitura de Nova Ponte-MG 2026/27',
  banca: 'APTA',
  orgao: 'Prefeitura Municipal de Nova Ponte',
  municipio: 'Nova Ponte',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-03-21',
  links: [
    {
      titulo: 'Edital nº 02/2026 no site da Prefeitura',
      url: 'https://www.novaponte.mg.gov.br/media/documentos/CONCURSO_P%C3%9ABLICO_02-2026.pdf',
    },
  ],
  cargos: CARGOS_NOVA_PONTE.map((c) =>
    montarCargo(
      c,
      PROVAS_NOVA_PONTE,
      COMUNS_NOVA_PONTE[COMUNS_DO_CARGO_NOVA_PONTE[c.codigo]!]!,
      ESPECIFICOS_NOVA_PONTE[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_NOVA_PONTE,
};
