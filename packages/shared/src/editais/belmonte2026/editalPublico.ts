/**
 * D77: o edital público de Belmonte-SC (AMEOSC): Concurso Público 009/2026 e Processo Seletivo 010/2026,
 * com prova no mesmo dia. Conferido em 20/12/2026 nos PDFs de dados/editais/belmonte-2026/: Quadros I a
 * III do item 2 (vagas, vencimento, carga, requisitos e taxa), item 9 (prova objetiva), itens 10 e 11
 * (prática e títulos) e Anexo I (cronograma). Até 20/12 não havia retificação publicada.
 */
import type { CargoEdital, EditalPublico, FaseEdital, MateriaEdital } from '../editalPublico.js';
import { CARGOS_BELMONTE } from './cargos.js';

const CONCURSO = 'https://ameosc.selecao.net.br/informacoes/2567/';
const SELETIVO = 'https://ameosc.selecao.net.br/informacoes/2568/';

const m = (nome: string, questoes: number, valor: number): MateriaEdital => ({
  nome,
  questoes,
  valor,
  total: Math.round(questoes * valor * 100) / 100,
});

/** Item 9 de cada edital: Específicos, Português e Gerais, com 4 alternativas. */
const MATERIAS = {
  concurso: [m('Conhecimentos Específicos', 20, 0.35), m('Língua Portuguesa', 10, 0.2), m('Conhecimentos Gerais', 5, 0.2)],
  operador: [m('Conhecimentos Específicos', 20, 0.1), m('Língua Portuguesa', 10, 0.07), m('Conhecimentos Gerais', 5, 0.06)],
  professor: [m('Conhecimentos Específicos', 20, 0.25), m('Língua Portuguesa', 10, 0.2), m('Conhecimentos Gerais', 5, 0.2)],
  seletivo: [m('Conhecimentos Específicos', 14, 0.5), m('Língua Portuguesa', 3, 0.5), m('Conhecimentos Gerais', 3, 0.5)],
} as const;

const NOTA = {
  concurso: 'Passa quem somar 5,00 ou mais, de 10, na objetiva (item 9.9.2).',
  operador: 'Objetiva vale 3,00 (mínimo 1,00) e a prática vale 7,00 (mínimo 3,00); a nota final é a soma (itens 9.10.2 e 10.1.2).',
  professor: 'Objetiva vale 8,00 (mínimo 4,00) e os títulos somam até 2,00 para quem passou (itens 9.11 e 11).',
  seletivo: 'Passa quem somar 4,00 ou mais, de 10, na objetiva (item 9.9.2 do Processo Seletivo).',
} as const;

const PRATICA: FaseEdital = {
  nome: 'Prova prática',
  carater: 'eliminatória e classificatória',
  detalhe: 'No mesmo dia da objetiva, vale de 0 a 7,00; elimina quem tirar menos de 3,00 (item 10).',
};
const TITULOS: FaseEdital = {
  nome: 'Prova de títulos',
  carater: 'classificatória',
  detalhe: 'Mestrado (1,30) e especialização (0,70) na área ou em Educação, até 2,00 pontos (item 11).',
};

/** Quadros do item 2 de cada edital. */
const QUADRO: Record<number, { salario: string; carga: string; taxa: string; requisitos: string[] }> = {
  101: {
    salario: 'R$ 5.937,60',
    carga: '40 horas',
    taxa: 'R$ 150,00',
    requisitos: ['Ensino superior específico e registro no órgão fiscalizador da profissão.'],
  },
  102: {
    salario: 'R$ 5.130,63 (referência de 40 horas)',
    carga: '10, 20, 30 ou 40 horas',
    taxa: 'R$ 150,00',
    requisitos: ['Ensino superior em Educação Física, com registro no órgão fiscalizador da profissão.'],
  },
  103: {
    salario: 'R$ 2.350,00 (referência de 40 horas)',
    carga: '20 ou 40 horas',
    taxa: 'R$ 110,00',
    requisitos: [
      'Ensino médio completo.',
      'Curso específico na área de educação especial com carga horária mínima de 180 horas e participação com formação continuada.',
    ],
  },
  104: {
    salario: 'R$ 4.134,13',
    carga: '40 horas',
    taxa: 'R$ 110,00',
    requisitos: ['Ensino médio completo e curso técnico específico na área.'],
  },
  105: {
    salario: 'R$ 2.326,68',
    carga: '40 horas',
    taxa: 'R$ 100,00',
    requisitos: ['Ensino fundamental completo.'],
  },
  106: {
    salario: 'R$ 2.656,59',
    carga: '40 horas',
    taxa: 'R$ 100,00',
    requisitos: ['Ensino fundamental completo, curso específico na área e CNH categoria C.'],
  },
  201: {
    salario: 'R$ 5.654,81',
    carga: '30 horas',
    taxa: 'R$ 100,00',
    requisitos: [
      'Ensino superior específico e registro no órgão fiscalizador da profissão.',
      'Contrato temporário de até 1 ano (Processo Seletivo 010/2026).',
    ],
  },
  202: {
    salario: 'R$ 3.242,00',
    carga: '40 horas',
    taxa: 'R$ 80,00',
    requisitos: [
      'Ensino médio completo.',
      'Residir no Município de Belmonte desde a publicação do edital (Lei 11.350/2006, art. 6º).',
      'Curso de formação inicial de 40 horas, oferecido pelo Município depois do ingresso.',
      'Contrato temporário de até 1 ano (Processo Seletivo 010/2026).',
    ],
  },
};

const cargos: CargoEdital[] = CARGOS_BELMONTE.map((c) => {
  const q = QUADRO[c.codigo];
  if (!q) throw new Error(`Belmonte: cargo ${c.codigo} sem quadro no edital público.`);
  return {
    codigo: String(c.codigo),
    nome: c.nome,
    nivel: c.escolaridade,
    vagas: c.vagas ? `${String(c.vagas).padStart(2, '0')} + CR` : 'CR',
    salario: q.salario,
    carga: q.carga,
    taxa: q.taxa,
    requisitos: q.requisitos,
    fases: c.prova === 'operador' ? [PRATICA] : c.prova === 'professor' ? [TITULOS] : [],
    notaMinima: NOTA[c.prova],
    materias: [...MATERIAS[c.prova]],
  };
});

export const EDITAL_PUBLICO_BELMONTE: EditalPublico = {
  orgao: 'Prefeitura Municipal de Belmonte',
  numero: 'Concurso Público nº 009/2026 e Processo Seletivo nº 010/2026',
  banca: 'AMEOSC',
  publicacao: '2026-12-02',
  regime: 'Estatutário, com RGPS; o Processo Seletivo contrata por até 1 ano',
  validade: 'Concurso: 2 anos, prorrogável uma vez; Processo Seletivo: 1 ano, prorrogável uma vez (item 1.8)',
  links: [
    { titulo: 'Concurso Público 009/2026 na AMEOSC', url: CONCURSO },
    { titulo: 'Processo Seletivo 010/2026 na AMEOSC', url: SELETIVO },
    { titulo: 'Site da Prefeitura de Belmonte', url: 'https://belmonte.sc.gov.br/' },
  ],
  cronograma: [
    { inicio: '2026-12-02', texto: 'Publicação dos editais' },
    { inicio: '2026-12-02', fim: '2026-12-14', texto: 'Pedido de isenção da taxa' },
    { inicio: '2026-12-02', fim: '2027-01-04', texto: 'Inscrições (e títulos do Professor de Educação Física)' },
    { inicio: '2027-01-05', texto: 'Último dia para pagar a taxa' },
    { inicio: '2027-01-11', texto: 'Inscrições homologadas (definitivo)' },
    { inicio: '2027-01-12', texto: 'Ensalamento (local da prova)' },
    { inicio: '2027-01-17', texto: 'Prova objetiva e prova prática' },
    { inicio: '2027-01-18', texto: 'Gabarito preliminar e cadernos de prova' },
    { inicio: '2027-02-01', texto: 'Gabarito definitivo' },
  ],
  inscricoes: { inicio: '2026-12-02', fim: '2027-01-04' },
  cargos,
  provas: [
    { nivel: 'superior', materias: [...MATERIAS.concurso] },
    { nivel: 'tecnico', materias: [...MATERIAS.concurso] },
    { nivel: 'medio', materias: [...MATERIAS.concurso] },
    { nivel: 'fundamental', materias: [...MATERIAS.concurso] },
  ],
  notaMinima:
    'Concurso: 35 questões de 4 alternativas, das 9h às 12h. Processo Seletivo: 20 questões, das 9h às 11h30. Cada cargo mostra a nota mínima dele.',
  retificacoes: [],
};
