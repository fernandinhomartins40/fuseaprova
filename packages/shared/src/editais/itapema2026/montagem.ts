/** Itapema-SC 2026: o que o comando `concurso:montar` grava no banco (concurso e cargos do edital). */
import type { Escolaridade } from '../../dominio.js';
import type { CargoDaMontagem, MontagemConcurso } from '../montagens.js';
import {
  AREA_DO_CARGO_ITAPEMA,
  CARGOS_ITAPEMA,
  PROVA_POR_NIVEL_ITAPEMA,
  type CargoItapema,
} from './cargos.js';
import { COMUNS_ITAPEMA, ESPECIFICOS_ITAPEMA } from './textos.gerado.js';

/** Cargos de nível médio que são de técnico. */
const TECNICOS = new Set([1219, 1206]);

function cargo(c: CargoItapema): CargoDaMontagem {
  const p = PROVA_POR_NIVEL_ITAPEMA[c.nivel];
  const escolaridade: Escolaridade = TECNICOS.has(c.codigo) ? 'tecnico' : c.nivel;
  return {
    nome: c.nome,
    area: AREA_DO_CARGO_ITAPEMA[c.codigo]!,
    escolaridade,
    vagas: c.vagas,
    distribuicao: {
      portugues: p.portugues.questoes,
      matematica: p.matematica.questoes,
      gerais: p.gerais.questoes,
      especificos: p.especificos.questoes,
      pesos: {
        portugues: p.portugues.peso,
        matematica: p.matematica.peso,
        gerais: p.gerais.peso,
        especificos: p.especificos.peso,
      },
    },
    conteudoProgramatico: [
      `Conhecimentos Específicos: ${ESPECIFICOS_ITAPEMA[c.codigo]}`,
      ...Object.entries(COMUNS_ITAPEMA[c.nivel]).map(([nome, texto]) => `${nome}: ${texto}`),
    ].join('\n\n'),
  };
}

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
};
