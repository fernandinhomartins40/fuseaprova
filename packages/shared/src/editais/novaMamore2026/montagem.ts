/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/nova-mamore-ro-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_NOVA_MAMORE, COMUNS_DO_CARGO_NOVA_MAMORE, PROVAS_NOVA_MAMORE } from './cargos.js';
import { EDITAL_PUBLICO_NOVA_MAMORE } from './editalPublico.js';
import { COMUNS_NOVA_MAMORE, ESPECIFICOS_NOVA_MAMORE } from './textos.gerado.js';

export const MONTAGEM_NOVA_MAMORE_2026: MontagemConcurso = {
  slug: 'nova-mamore-ro-2026',
  nome: 'Concurso da Prefeitura de Nova Mamoré-RO 2026/27',
  banca: 'IBGP',
  orgao: 'Prefeitura e Câmara Municipal de Nova Mamoré',
  municipio: 'Nova Mamoré',
  uf: 'RO',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    {
      titulo: 'Página do concurso no IBGP',
      url: 'https://novo.ibgpconcursos.com.br/concurso.jsp?cod=819',
    },
  ],
  cargos: CARGOS_NOVA_MAMORE.map((c) =>
    montarCargo(
      c,
      PROVAS_NOVA_MAMORE,
      COMUNS_NOVA_MAMORE[COMUNS_DO_CARGO_NOVA_MAMORE[c.codigo]!]!,
      ESPECIFICOS_NOVA_MAMORE[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_NOVA_MAMORE,
};
