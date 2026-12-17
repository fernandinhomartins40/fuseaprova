/**
 * D77: o edital público de Itapema-SC (Edital 011/2026, FURB), conferido em 17/12/2026 na página
 * oficial da banca: Anexo I (vagas, carga, salário e requisitos), Errata 01 (Arquiteto e Engenheiro
 * Civil), Errata 02 (cadastro de reserva de Veterinário) e as respostas às impugnações (14/12).
 * Os PDFs estão em dados/editais/itapema-2026/.
 */
import type { CargoEdital, EditalPublico, MateriaEdital } from '../editalPublico.js';
import { CARGOS_ITAPEMA } from './cargos.js';

const PAGINA =
  'https://concursos.furb.br/concurso/592-prefeitura-municipal-de-itapema-concurso-publico-edital-no';
const ANEXOS = 'https://anexos-r2.selecao.net.br/uploads/342/concursos/592/anexos/';

/** Quadro da página da FURB e do Anexo I: salário, carga semanal e requisitos de cada código. */
const QUADRO: Record<number, { salario: string; carga: string; requisitos: string[] }> = {
  1222: {
    salario: 'R$ 1.759,54',
    carga: '30 horas',
    requisitos: ['Certificado de conclusão do 5º ano do ensino fundamental (antiga 4ª série).'],
  },
  1141: {
    salario: 'R$ 2.484,37',
    carga: '44 horas',
    requisitos: ['Certificado de conclusão da 4ª série/ano.', 'CNH categoria “D”.'],
  },
  1162: { salario: 'R$ 2.633,00', carga: '40 horas', requisitos: ['Ensino médio completo.'] },
  9010: {
    salario: 'R$ 3.242,02',
    carga: '40 horas',
    requisitos: [
      'Ensino médio completo e residir na área de abrangência.',
      'Vagas por UBS: Dr. Gastão 5, Ilhota 1, Jardim Praia Mar 5, Sertão 2 (Sermep) 5 e Sertãozinho 3 (emprego público).',
    ],
  },
  9011: {
    salario: 'R$ 3.242,02',
    carga: '40 horas',
    requisitos: ['Ensino médio completo (emprego público).'],
  },
  1195: {
    salario: 'R$ 2.881,04',
    carga: '40 horas',
    requisitos: [
      'Ensino médio completo.',
      'Certificado do curso de auxiliar de consultório odontológico e registro no CRO/SC.',
    ],
  },
  1202: {
    salario: 'R$ 2.068,67',
    carga: '20 horas',
    requisitos: [
      'Diploma de conclusão do ensino médio.',
      'Comprovante de matrícula e frequência em curso de graduação em pedagogia ou diploma de técnico em magistério com habilitação em educação infantil.',
      'Atua em creche, creche de verão e educação especial.',
    ],
  },
  1219: {
    salario: 'R$ 3.792,99',
    carga: '44 horas',
    requisitos: [
      'Ensino médio completo.',
      'Formação no curso de Técnico em Proteção e Defesa Civil.',
    ],
  },
  1206: {
    salario: 'R$ 3.056,37',
    carga: '40 horas',
    requisitos: [
      'Ensino médio completo.',
      'Curso técnico em saúde bucal.',
      'Registro no órgão fiscalizador da profissão (CRO/SC).',
    ],
  },
  9037: {
    salario: 'R$ 11.601,00',
    carga: '30 horas',
    requisitos: ['Formação em nível superior em Direito com carteira da OAB (emprego público).'],
  },
  1153: {
    salario: 'R$ 8.686,63',
    carga: '30 horas',
    requisitos: [
      'Graduação em arquitetura e registro no órgão fiscalizador do exercício profissional (Errata 01).',
    ],
  },
  1026: {
    salario: 'R$ 12.308,00',
    carga: '30 horas',
    requisitos: [
      'Graduação em Ciências Contábeis.',
      'Experiência de 3 anos em contabilidade pública.',
      'Registro no órgão fiscalizador do exercício profissional.',
    ],
  },
  1156: {
    salario: 'R$ 8.686,63',
    carga: '30 horas',
    requisitos: [
      'Graduação em Engenharia Civil e registro no órgão fiscalizador do exercício profissional (Errata 01).',
    ],
  },
  1184: {
    salario: 'R$ 8.686,63',
    carga: '30 horas',
    requisitos: [
      'Graduação em Engenharia Sanitária e Ambiental, Farmácia, Bioquímica ou Enfermagem.',
      'Registro no órgão fiscalizador do exercício profissional.',
    ],
  },
  1157: {
    salario: 'R$ 7.134,94',
    carga: '30 horas',
    requisitos: ['Graduação em Fisioterapia e registro no órgão fiscalizador da profissão.'],
  },
  1160: {
    salario: 'R$ 6.274,92',
    carga: '30 horas',
    requisitos: [
      'Graduação em Turismo e Hotelaria.',
      'Conhecimento da língua inglesa e da espanhola.',
    ],
  },
  1194: {
    salario: 'R$ 7.134,94',
    carga: '30 horas',
    requisitos: ['Graduação em Terapia Ocupacional e registro no órgão fiscalizador da profissão.'],
  },
  1161: {
    salario: 'R$ 8.686,63',
    carga: '30 horas',
    requisitos: [
      'Graduação em Medicina Veterinária e registro no órgão fiscalizador do exercício profissional.',
    ],
  },
  1196: {
    salario: 'R$ 2.585,85',
    carga: '20 horas',
    requisitos: ['Diploma de graduação licenciatura em Ciências.'],
  },
  1146: {
    salario: 'R$ 2.585,85',
    carga: '20 horas',
    requisitos: [
      'Diploma de graduação licenciatura em Educação Física.',
      'Registro no órgão da profissão (CREF/SC).',
    ],
  },
  1198: {
    salario: 'R$ 2.585,85',
    carga: '20 horas',
    requisitos: ['Diploma de graduação licenciatura em Letras com habilitação em espanhol.'],
  },
  9021: {
    salario: 'R$ 2.585,85',
    carga: '20 horas',
    requisitos: ['Licenciatura plena com habilitação em Libras (emprego público).'],
  },
};

const MEDICO = [
  'Graduação em Medicina e registro no CRM/SC.',
  'Comprovação de residência ou especialização na área.',
  'Registro de qualificação de especialista (RQE).',
];
for (const codigo of [1231, 1234, 1235, 1239, 1240]) {
  QUADRO[codigo] = { salario: 'R$ 9.603,43', carga: '20 horas', requisitos: MEDICO };
}

const TAXA = { fundamental: 'R$ 60,00', medio: 'R$ 100,00', superior: 'R$ 150,00' } as const;
const TECNICOS = new Set([1219, 1206]);

const TITULOS = {
  nome: 'Prova de títulos',
  carater: 'facultativa e classificatória',
  detalhe: 'Só nível superior: vale de 0 a 1,00 ponto, somado à nota de quem passou na objetiva.',
};

const cargos: CargoEdital[] = CARGOS_ITAPEMA.map((c) => {
  const q = QUADRO[c.codigo];
  if (!q) throw new Error(`Itapema: cargo ${c.codigo} sem quadro no edital público.`);
  return {
    codigo: String(c.codigo),
    nome: c.nome,
    nivel: TECNICOS.has(c.codigo) ? 'tecnico' : c.nivel,
    vagas: `${String(c.vagas).padStart(2, '0')} + CR`,
    salario: q.salario,
    carga: q.carga,
    taxa: TAXA[c.nivel],
    requisitos: q.requisitos,
    fases: c.nivel === 'superior' ? [TITULOS] : [],
  };
});

const m = (nome: string, questoes: number, valor: number): MateriaEdital => ({
  nome,
  questoes,
  valor,
  total: Math.round(questoes * valor * 100) / 100,
});

const MEDIO: MateriaEdital[] = [
  m('Língua Portuguesa', 5, 0.3),
  m('Raciocínio Lógico e Matemático', 5, 0.3),
  m('Informática Básica', 5, 0.2),
  m('Conhecimentos Gerais', 5, 0.2),
  m('Conhecimentos Específicos', 10, 0.5),
];

export const EDITAL_PUBLICO_ITAPEMA: EditalPublico = {
  orgao: 'Prefeitura Municipal de Itapema',
  numero: 'Concurso Público, Edital nº 011/2026',
  banca: 'FURB',
  publicacao: '2026-12-02',
  regime: 'Celetista (item 1.2)',
  validade: '2 anos a partir da homologação, prorrogável uma vez por igual período (item 1.4.2)',
  links: [
    { titulo: 'Página do concurso na FURB', url: PAGINA },
    {
      titulo: 'Edital nº 011/2026 (com anexos)',
      url: `${ANEXOS}d5dac62b-72a8-45fe-9878-df7a85eb5756.pdf`,
    },
    { titulo: 'Errata nº 01', url: `${ANEXOS}92730d29-7b5c-44ac-a53a-40be44378ecd.pdf` },
    {
      titulo: 'Respostas às impugnações',
      url: `${ANEXOS}fd6cc12e-e7b5-4ed5-a346-3172f8e6cf82.pdf`,
    },
    { titulo: 'Errata nº 02', url: `${ANEXOS}86cc798e-864a-4b9e-b656-f8e2acbe668a.pdf` },
  ],
  cronograma: [
    { inicio: '2026-12-02', texto: 'Publicação do edital' },
    { inicio: '2026-12-15', fim: '2026-12-21', texto: 'Pedido de isenção da taxa' },
    { inicio: '2026-12-15', fim: '2027-01-21', texto: 'Inscrições' },
    { inicio: '2027-01-11', texto: 'Resultado dos pedidos de isenção' },
    { inicio: '2027-01-22', texto: 'Último dia para pagar a taxa' },
    { inicio: '2027-02-05', texto: 'Homologação das inscrições' },
    {
      inicio: '2027-02-10',
      fim: '2027-02-19',
      texto: 'Entrega dos títulos (só nível superior)',
    },
    { inicio: '2027-02-11', texto: 'Locais e salas da prova' },
    {
      inicio: '2027-02-21',
      texto: 'Prova objetiva em Itapema (superior às 8h15, demais às 14h15)',
    },
    { inicio: '2027-02-22', texto: 'Gabarito preliminar e cadernos de prova' },
    { inicio: '2027-03-09', texto: 'Resultado da prova objetiva e gabarito oficial' },
    { inicio: '2027-03-19', texto: 'Resultado final' },
  ],
  inscricoes: { inicio: '2026-12-15', fim: '2027-01-21' },
  cargos,
  provas: [
    {
      nivel: 'fundamental',
      materias: [
        m('Língua Portuguesa', 7, 0.4),
        m('Raciocínio Lógico e Matemático', 5, 0.4),
        m('Conhecimentos Gerais', 5, 0.4),
        m('Conhecimentos Específicos', 8, 0.4),
      ],
    },
    { nivel: 'medio', materias: MEDIO },
    { nivel: 'tecnico', materias: MEDIO },
    {
      nivel: 'superior',
      materias: [
        m('Língua Portuguesa', 10, 0.2),
        m('Raciocínio Lógico e Matemático', 5, 0.2),
        m('Informática Básica', 5, 0.1),
        m('Conhecimentos Gerais', 5, 0.1),
        m('Conhecimentos Específicos', 15, 0.4),
      ],
    },
  ],
  notaMinima:
    'Passa na objetiva quem tirar 5,00 ou mais, de 10 (item 7.3.1). Conhecimentos Gerais cobra a Lei Orgânica de Itapema (Lei 517/1990).',
  retificacoes: [
    {
      data: '2026-12-03',
      titulo: 'Errata nº 01: Arquiteto e Engenheiro Civil',
      resumo:
        'Inclui os cargos de Arquiteto e Engenheiro Civil (1 vaga + cadastro de reserva cada), com atribuições e conteúdo. O total passou de 75 para 77 vagas.',
      url: `${ANEXOS}92730d29-7b5c-44ac-a53a-40be44378ecd.pdf`,
    },
    {
      data: '2026-12-14',
      titulo: 'Respostas às impugnações',
      resumo:
        'Só um pedido foi aceito: o cadastro de reserva para Veterinário. Os pedidos contra os requisitos de Contador e de Fiscal de Vigilância Sanitária foram negados.',
      url: `${ANEXOS}fd6cc12e-e7b5-4ed5-a346-3172f8e6cf82.pdf`,
    },
    {
      data: '2026-12-14',
      titulo: 'Errata nº 02: Veterinário',
      resumo: 'Veterinário passa a ter 1 vaga + cadastro de reserva.',
      url: `${ANEXOS}86cc798e-864a-4b9e-b656-f8e2acbe668a.pdf`,
    },
  ],
};
