/** Belmonte-SC 2026: o que o comando `concurso:montar` grava no banco. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_BELMONTE, PROVAS_BELMONTE } from './cargos.js';
import { COMUNS_BELMONTE, ESPECIFICOS_BELMONTE } from './textos.gerado.js';
import { EDITAL_PUBLICO_BELMONTE } from './editalPublico.js';

export const MONTAGEM_BELMONTE_2026: MontagemConcurso = {
  slug: 'belmonte-sc-2026',
  nome: 'Concurso e Processo Seletivo da Prefeitura de Belmonte-SC 2026/27',
  banca: 'AMEOSC',
  orgao: 'Prefeitura Municipal de Belmonte',
  municipio: 'Belmonte',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [
    { titulo: 'Concurso Público 009/2026', url: 'https://ameosc.selecao.net.br/informacoes/2567/' },
    { titulo: 'Processo Seletivo 010/2026', url: 'https://ameosc.selecao.net.br/informacoes/2568/' },
  ],
  cargos: CARGOS_BELMONTE.map((c) =>
    montarCargo(c, PROVAS_BELMONTE, COMUNS_BELMONTE[c.codigo]!, ESPECIFICOS_BELMONTE[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_BELMONTE,
};
