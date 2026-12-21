/**
 * D77: o edital público de Vargem-SC (Edital 001/2026, FEPESE), conferido em 20/12/2026 nos PDFs de
 * dados/editais/vargem-2026/: Tabelas 4.1 a 4.6 (vagas, carga, vencimento e requisitos), item 6.3
 * (taxas), Tabelas 11.3 a 11.5 (prova), itens 12 e 13 (títulos e prática) e Anexo 1 (cronograma), com os
 * Termos de Retificação 01 (Gestor de Recursos Humanos vai para superior incompleto) e 02 (horário do
 * superior, prática do Motorista B e D, datas do resultado dos cargos com prática).
 */
import type { CargoEdital, EditalPublico, FaseEdital, MateriaEdital } from '../editalPublico.js';
import { CARGOS_VARGEM } from './cargos.js';

const SITE = 'https://2026cpvargem.fepese.org.br/';

const m = (nome: string, questoes: number, valor: number): MateriaEdital => ({
  nome,
  questoes,
  valor,
  total: Math.round(questoes * valor * 100) / 100,
});

/** Tabelas 11.3 a 11.5: 5 alternativas, 10 pontos, aprova com 5,00 (item 11.5). */
const SUPERIOR = [
  m('Língua Portuguesa', 5, 0.25),
  m('Conhecimentos Gerais', 5, 0.25),
  m('Noções de Matemática e Informática', 5, 0.25),
  m('Legislação Municipal', 5, 0.25),
  m('Conhecimentos Específicos', 20, 0.25),
];
const MEDIO = [
  m('Língua Portuguesa', 5, 0.35),
  m('Conhecimentos Gerais', 5, 0.3),
  m('Legislação Municipal', 5, 0.3),
  m('Conhecimentos Específicos', 15, 0.35),
];
const FUNDAMENTAL = [
  m('Língua Portuguesa', 5, 0.5),
  m('Higiene e Segurança no Trabalho', 5, 0.5),
  m('Conhecimentos Específicos do Cargo', 10, 0.5),
];

const TAXA = { superior: 'R$ 120,00', medio: 'R$ 100,00', tecnico: 'R$ 100,00', fundamental: 'R$ 80,00' } as const;

const TITULOS: FaseEdital = {
  nome: 'Prova de títulos',
  carater: 'classificatória',
  detalhe: 'Só os cargos do Magistério: pós-graduação (especialização, mestrado e doutorado) na área, entregue até o fim das inscrições (item 12).',
};
const PRATICA: FaseEdital = {
  nome: 'Prova prática',
  carater: 'eliminatória e classificatória',
  detalhe: 'Em Vargem, nas datas prováveis de 6 e 7/03/2027 (item 13.1, Retificação 02).',
};
const MAGISTERIO = new Set([101, 102, 103, 104, 105]);
const COM_PRATICA = new Set([303, 306, 307, 308, 309, 310, 311]);

const MAIS_SM = ' (mais complementação ao salário mínimo)';
const ALFAB = 'Comprovante de conclusão da 4ª série do 1º grau';

/** Tabelas 4.1 a 4.6, com a Retificação 01. */
const QUADRO: Record<number, { vagas: string; carga: string; salario: string; requisitos: string[] }> = {
  101: { vagas: '01', carga: '40 horas', salario: 'R$ 5.337,34', requisitos: ['Curso superior na área de atuação, com registro no MEC.'] },
  102: { vagas: '01', carga: '30 horas', salario: 'R$ 3.859,27', requisitos: ['Curso superior na área de atuação, com registro no órgão de classe.'] },
  103: { vagas: '01', carga: '40 horas', salario: 'R$ 5.337,34', requisitos: ['Curso superior na área de atuação, com registro no MEC.'] },
  104: { vagas: '07', carga: '40 horas', salario: 'R$ 3.280,52 (mais complementação ao piso nacional do magistério)', requisitos: ['Licenciatura plena em Pedagogia, com registro no MEC.'] },
  105: { vagas: '01', carga: '20 horas', salario: 'R$ 3.333,79', requisitos: ['Curso superior na área de atuação, com registro no órgão fiscalizador da profissão.'] },
  106: { vagas: '01', carga: '40 horas', salario: 'R$ 5.250,00', requisitos: ['Ciências Contábeis e registro ativo no CRC.'] },
  107: { vagas: '01 + CR', carga: '30 horas', salario: 'R$ 3.296,32', requisitos: ['Curso superior correspondente, com registro no conselho de classe.'] },
  108: { vagas: '01', carga: '40 horas', salario: 'R$ 6.707,61', requisitos: ['Ciências Contábeis, com registro no conselho de classe.'] },
  109: { vagas: '01 + CR', carga: '20 horas', salario: 'R$ 1.922,22', requisitos: ['Educação Física (bacharelado ou licenciatura), com registro no conselho de classe.'] },
  110: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 5.561,64', requisitos: ['Curso superior correspondente, com registro no conselho de classe.'] },
  111: { vagas: '01', carga: '40 horas', salario: 'R$ 9.746,64', requisitos: ['Engenharia Civil, com registro no órgão fiscalizador da profissão.'] },
  112: { vagas: '01', carga: '40 horas', salario: 'R$ 7.320,86', requisitos: ['Curso superior correspondente, com registro no conselho de classe.'] },
  113: { vagas: '01 + CR', carga: '30 horas', salario: 'R$ 6.420,12', requisitos: ['Curso superior correspondente, com registro no conselho de classe.'] },
  114: { vagas: '01', carga: '20 horas', salario: 'R$ 2.635,30', requisitos: ['Curso superior correspondente, com registro no conselho de classe.'] },
  115: { vagas: '01', carga: '40 horas', salario: 'R$ 24.027,75', requisitos: ['Curso superior correspondente, com registro no conselho de classe.'] },
  116: { vagas: '01', carga: '20 horas', salario: 'R$ 3.500,00', requisitos: ['Medicina Veterinária e registro ativo no CRMV.'] },
  117: { vagas: '01', carga: '20 horas', salario: 'R$ 2.572,85', requisitos: ['Curso superior na área de atuação, com registro no órgão de classe.'] },
  118: { vagas: '01', carga: '20 horas', salario: 'R$ 6.500,00', requisitos: ['Direito, registro ativo na OAB e 2 anos de atuação jurídica.'] },
  119: { vagas: '01', carga: '20 horas', salario: 'R$ 3.121,82', requisitos: ['Psicologia e registro ativo no CRP.'] },
  120: { vagas: '01', carga: '40 horas', salario: 'R$ 3.000,00', requisitos: ['Graduação em Engenharia Civil concluída ou em curso.'] },
  121: { vagas: '01', carga: '40 horas', salario: 'R$ 3.000,00', requisitos: ['Graduação em Administração e/ou Recursos Humanos concluída ou em curso (Retificação 01).'] },
  122: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 2.350,00', requisitos: ['Estar cursando o ensino superior.'] },
  123: { vagas: '01', carga: '40 horas', salario: 'R$ 3.500,00', requisitos: ['Estar matriculado e cursando o ensino superior.'] },
  201: { vagas: '01', carga: '40 horas', salario: 'R$ 3.242,00', requisitos: ['Ensino médio completo.', 'Curso de formação inicial de 40 horas, oferecido pelo Município depois da convocação.'] },
  202: { vagas: 'CR', carga: '40 horas', salario: `R$ 1.458,09${MAIS_SM}`, requisitos: ['Ensino médio completo (2º grau).'] },
  203: { vagas: '01 + CR', carga: '40 horas', salario: `R$ 1.458,09${MAIS_SM}`, requisitos: ['Ensino médio completo (2º grau).'] },
  204: { vagas: '02 + CR', carga: '40 horas', salario: 'R$ 1.683,34', requisitos: ['Ensino médio completo (2º grau) e registro no CRO-SC.'] },
  205: { vagas: '01 + CR', carga: '20 horas', salario: 'R$ 729,04', requisitos: ['Ensino médio completo, com boa grafia, boa leitura e capacidade para entrevistas e cadastros.'] },
  206: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 1.621,00', requisitos: ['Ensino médio completo.'] },
  207: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 3.858,05', requisitos: ['Curso técnico de 2º grau, com registro no órgão fiscalizador da profissão.'] },
  208: { vagas: '01', carga: '20 horas', salario: 'R$ 2.000,00', requisitos: ['Ensino médio completo e curso técnico em Eletricidade.'] },
  301: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 1.879,27', requisitos: ['Ensino fundamental completo.'] },
  302: { vagas: '03', carga: '40 horas', salario: 'R$ 1.621,00', requisitos: ['Ensino fundamental completo, 18 anos e curso de monitor de transporte escolar.'] },
  303: { vagas: '01', carga: '40 horas', salario: 'R$ 2.500,00', requisitos: ['Ensino fundamental completo.'] },
  304: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 1.621,00', requisitos: ['Ensino fundamental completo, 21 anos e curso específico.'] },
  305: { vagas: '02', carga: '40 horas', salario: 'R$ 1.621,00', requisitos: ['Ensino fundamental completo.'] },
  306: { vagas: '05 + CR (3 em Obras, 2 em Administração)', carga: '40 horas', salario: `R$ 1.458,09${MAIS_SM}`, requisitos: ['Alfabetizado.'] },
  307: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 2.405,14', requisitos: [`${ALFAB} e CNH categoria B.`] },
  308: { vagas: '10 + CR (4 em Obras, 4 em Educação, 2 em Saúde)', carga: '40 horas', salario: 'R$ 1.663,28', requisitos: [`${ALFAB} e CNH categoria D.`] },
  309: { vagas: '02 + CR', carga: '40 horas', salario: 'R$ 1.663,28', requisitos: [`${ALFAB} e CNH categoria B.`] },
  310: { vagas: '06 + CR', carga: '40 horas', salario: 'R$ 2.837,90', requisitos: [`${ALFAB} e CNH categoria D.`] },
  311: { vagas: '01 + CR', carga: '40 horas', salario: 'R$ 1.663,28', requisitos: [`${ALFAB} e CNH categoria B.`] },
};

const cargos: CargoEdital[] = CARGOS_VARGEM.map((c) => {
  const q = QUADRO[c.codigo];
  if (!q) throw new Error(`Vargem: cargo ${c.codigo} sem quadro no edital público.`);
  return {
    codigo: String(c.codigo),
    nome: c.nome,
    nivel: c.escolaridade,
    vagas: q.vagas,
    salario: q.salario,
    carga: q.carga,
    taxa: TAXA[c.escolaridade],
    requisitos: q.requisitos,
    fases: MAGISTERIO.has(c.codigo) ? [TITULOS] : COM_PRATICA.has(c.codigo) ? [PRATICA] : [],
  };
});

export const EDITAL_PUBLICO_VARGEM: EditalPublico = {
  orgao: 'Prefeitura Municipal de Vargem',
  numero: 'Concurso Público, Edital nº 001/2026',
  banca: 'FEPESE',
  publicacao: '2026-11-27',
  validade: '2 anos, prorrogável uma vez por igual período (item 1.6)',
  links: [{ titulo: 'Site do concurso na FEPESE (edital e retificações)', url: SITE }],
  cronograma: [
    { inicio: '2026-11-27', texto: 'Publicação do edital' },
    { inicio: '2026-11-27', fim: '2026-12-04', texto: 'Pedido de isenção da taxa' },
    { inicio: '2026-11-27', fim: '2026-12-28', texto: 'Inscrições (e títulos do Magistério)' },
    { inicio: '2027-01-06', texto: 'Homologação das inscrições' },
    { inicio: '2027-01-25', texto: 'Locais de prova' },
    { inicio: '2027-01-31', texto: 'Prova objetiva (superior das 14h às 17h30)' },
    { inicio: '2027-01-31', texto: 'Caderno de provas e gabarito preliminar' },
    { inicio: '2027-02-12', texto: 'Gabarito definitivo e resultado da objetiva' },
    { inicio: '2027-03-05', texto: 'Resultado final dos cargos sem prova prática', provavel: true },
    { inicio: '2027-03-06', fim: '2027-03-07', texto: 'Prova prática', provavel: true },
    { inicio: '2027-04-05', texto: 'Resultado final dos cargos com prova prática', provavel: true },
  ],
  inscricoes: { inicio: '2026-11-27', fim: '2026-12-28' },
  cargos,
  provas: [
    { nivel: 'superior', materias: SUPERIOR },
    { nivel: 'medio', materias: MEDIO },
    { nivel: 'tecnico', materias: MEDIO },
    { nivel: 'fundamental', materias: FUNDAMENTAL },
  ],
  notaMinima:
    'Passa na objetiva quem tirar 5,00 ou mais, de 10 (item 11.5). Questões de 5 alternativas; Legislação Municipal cai no superior e no médio.',
  retificacoes: [
    {
      data: '2026-11-30',
      titulo: 'Termo de Retificação nº 01: Gestor de Recursos Humanos',
      resumo: 'O cargo passa a aceitar quem está cursando Administração ou Recursos Humanos (vai para a tabela de superior incompleto).',
      url: SITE,
    },
    {
      data: '2026-12-02',
      titulo: 'Termo de Retificação nº 02: horário, prática e resultado',
      resumo:
        'Prova do superior das 14h às 17h30; prática também para Motorista B e D, em 6 e 7/03/2027; resultado final dos cargos com prática em 05/04/2027.',
      url: SITE,
    },
  ],
};
