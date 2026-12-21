/** Vargem-SC 2026: o que o comando `concurso:montar` grava no banco. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_VARGEM, PROVAS_VARGEM } from './cargos.js';
import { COMUNS_VARGEM, ESPECIFICOS_VARGEM } from './textos.gerado.js';
import { EDITAL_PUBLICO_VARGEM } from './editalPublico.js';

export const MONTAGEM_VARGEM_2026: MontagemConcurso = {
  slug: 'vargem-sc-2026',
  nome: 'Concurso da Prefeitura de Vargem-SC 2026/27',
  banca: 'FEPESE',
  orgao: 'Prefeitura Municipal de Vargem',
  municipio: 'Vargem',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{ titulo: 'Página do concurso na FEPESE', url: 'https://2026cpvargem.fepese.org.br/' }],
  cargos: CARGOS_VARGEM.map((c) =>
    montarCargo(c, PROVAS_VARGEM, COMUNS_VARGEM[c.codigo]!, ESPECIFICOS_VARGEM[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_VARGEM,
};
