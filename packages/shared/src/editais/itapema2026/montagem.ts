/** Itapema-SC 2026: o que o comando `concurso:montar` grava no banco (concurso e cargos do edital). */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  AREA_DO_CARGO_ITAPEMA,
  CARGOS_ITAPEMA,
  PROVA_POR_NIVEL_ITAPEMA,
  type CargoItapema,
} from './cargos.js';
import { COMUNS_ITAPEMA, ESPECIFICOS_ITAPEMA } from './textos.gerado.js';
import { EDITAL_PUBLICO_ITAPEMA } from './editalPublico.js';

/** Cargos de nível médio que são de técnico. */
const TECNICOS = new Set([1219, 1206]);

const cargo = (c: CargoItapema) =>
  montarCargo(
    {
      ...c,
      area: AREA_DO_CARGO_ITAPEMA[c.codigo]!,
      escolaridade: TECNICOS.has(c.codigo) ? 'tecnico' : c.nivel,
      prova: c.nivel,
    },
    PROVA_POR_NIVEL_ITAPEMA,
    COMUNS_ITAPEMA[c.nivel],
    ESPECIFICOS_ITAPEMA[c.codigo]!,
  );

export const MONTAGEM_ITAPEMA_2026: MontagemConcurso = {
  slug: 'itapema-sc-2026',
  nome: 'Concurso da Prefeitura de Itapema-SC 2026/27',
  banca: 'FURB',
  orgao: 'Prefeitura Municipal de Itapema',
  municipio: 'Itapema',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    {
      titulo: 'Página do concurso na FURB',
      url: 'https://concursos.furb.br/concurso/592-prefeitura-municipal-de-itapema-concurso-publico-edital-no',
    },
  ],
  cargos: CARGOS_ITAPEMA.map(cargo),
  edital: EDITAL_PUBLICO_ITAPEMA,
};
