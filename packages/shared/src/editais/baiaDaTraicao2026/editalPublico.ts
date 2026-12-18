/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/baia-da-traicao-pb-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Baía da Traição-PB (EDUCA), conferido nos PDFs de dados/editais/baia-da-traicao-pb-2026/. */
export const EDITAL_PUBLICO_BAIA_DA_TRAICAO: EditalPublico = {
  orgao: 'Prefeitura Municipal de Baía da Traição',
  numero: 'Concurso Público de Provas e Títulos, Edital Normativo nº 01/2026',
  banca: 'EDUCA',
  publicacao: '2026-11-09',
  regime: 'Cargos de provimento efetivo (item 2.1).',
  links: [
    {
      titulo: 'Página do concurso no Instituto EDUCA',
      url: 'https://educapb.selecao.net.br/informacoes/8/',
    },
    {
      titulo: 'Edital Normativo nº 01/2026 (abertura)',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/e4923f1d-e2eb-43b3-8727-353fa575809c.pdf',
    },
    {
      titulo: 'Conteúdo Programático (Anexo II)',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/b5d30b37-bd10-480b-a289-bf1a6e625d1b.pdf',
    },
    {
      titulo: 'Atribuições dos cargos',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/b97bc095-3b2b-4c84-9cf7-f257ca100fd7.pdf',
    },
    {
      titulo: 'Edital Normativo nº 02/2026 (retificação)',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/bc1cad3a-e1a3-401a-80b2-3095f100757b.pdf',
    },
    {
      titulo: 'Edital Normativo nº 03/2026 (retificação)',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/23872552-5865-4641-ab40-3426927bddff.pdf',
    },
    {
      titulo: 'Edital Normativo nº 04/2026 (retificação, edital consolidado)',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/f1a9370e-7a01-4f27-ab35-a6264bb17770.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-17',
      fim: '2026-12-16',
      texto: 'Inscrições',
    },
    {
      inicio: '2026-11-17',
      fim: '2026-11-24',
      texto: 'Solicitação de isenção da taxa de inscrição',
    },
    {
      inicio: '2026-12-08',
      texto: 'Resultado preliminar das isenções',
    },
    {
      inicio: '2026-12-18',
      texto: 'Relação das inscrições homologadas',
    },
    {
      inicio: '2027-01-17',
      texto: 'Provas objetivas: nível básico e médio de manhã, superior à tarde',
      provavel: true,
    },
    {
      inicio: '2027-01-20',
      texto: 'Gabarito preliminar',
      provavel: true,
    },
    {
      inicio: '2027-02-10',
      texto: 'Gabarito definitivo e resultado preliminar das objetivas',
      provavel: true,
    },
    {
      inicio: '2027-02-25',
      fim: '2027-02-26',
      texto: 'Entrega dos documentos da prova de títulos',
      provavel: true,
    },
    {
      inicio: '2027-02-28',
      texto: 'Provas práticas',
      provavel: true,
    },
    {
      inicio: '2027-03-30',
      texto: 'Início do curso de formação de Agente de Trânsito',
      provavel: true,
    },
    {
      inicio: '2027-03-31',
      texto: 'Resultado final (exceto Agente de Trânsito)',
      provavel: true,
    },
  ],
  inscricoes: {
    inicio: '2026-11-17',
    fim: '2026-12-16',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Motorista B',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40 h',
      taxa: 'R$ 70,00',
      requisitos: ['Ensino Fundamental Completo + CNH Categoria B'],
      vagas: '11',
      fases: [
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe: 'Direção veicular (cap. 10).',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Motorista D',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40 h',
      taxa: 'R$ 70,00',
      requisitos: ['Ensino Fundamental Completo + CNH Categoria D'],
      vagas: '11 (10 + 01 PcD)',
      fases: [
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe: 'Direção veicular (cap. 10).',
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Agente Administrativo',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: ['Ensino Médio Completo'],
      vagas: '07 (06 + 01 PcD)',
      fases: [],
    },
    {
      codigo: '4',
      nome: 'Agente de Vigilância Sanitária',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: ['Ensino Médio Completo'],
      vagas: '02',
      fases: [],
    },
    {
      codigo: '5',
      nome: 'Agente Comunitário de Saúde',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: [
        'Ensino Médio Completo, curso de formação inicial de no mínimo 40 horas e residir na área da comunidade em que atuar desde a publicação do edital',
      ],
      vagas: '13 (por microárea)',
      fases: [],
    },
    {
      codigo: '6',
      nome: 'Agente de Combate às Endemias',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: ['Ensino Médio Completo + curso de formação inicial de no mínimo quarenta horas'],
      vagas: '03',
      fases: [],
    },
    {
      codigo: '7',
      nome: 'Agente de Trânsito',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: ['Ensino Médio Completo e CNH Categoria B'],
      vagas: '03',
      fases: [
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
        },
        {
          nome: 'Curso de formação',
          carater: 'eliminatório e classificatório',
          detalhe: 'Mínimo de 200 horas-aula (cap. 12, incluído pelo Edital nº 04/2026).',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Técnico em Saúde Bucal',
      nivel: 'tecnico',
      salario: 'R$ 1.621,00',
      carga: '20 h',
      taxa: 'R$ 90,00',
      requisitos: ['Curso Técnico de Nível Médio em Saúde Bucal'],
      vagas: '05 (04 + 01 cota indígena)',
      fases: [],
    },
    {
      codigo: '9',
      nome: 'Técnico em Enfermagem',
      nivel: 'tecnico',
      salario: 'R$ 1.621,00 + complementação da Lei Federal nº 14.434/2022',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: ['Curso Técnico de Nível Médio em Enfermagem'],
      vagas: '12 (10 + 01 cota indígena + 01 PcD)',
      fases: [],
    },
    {
      codigo: '10',
      nome: 'Técnico em Laboratório',
      nivel: 'tecnico',
      salario: 'R$ 1.621,00',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: ['Curso Técnico de Nível Médio em Laboratório'],
      vagas: '01',
      fases: [],
    },
    {
      codigo: '11',
      nome: 'Recepcionista',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40 h',
      taxa: 'R$ 90,00',
      requisitos: ['Ensino Médio Completo'],
      vagas: '08 (07 + 01 PcD)',
      fases: [],
    },
    {
      codigo: '12',
      nome: 'Assistente Social',
      nivel: 'superior',
      salario: 'R$ 1.800,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Serviço Social e registro no Conselho Competente'],
      vagas: '02',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Enfermeiro',
      nivel: 'superior',
      salario: 'R$ 1.800,00 + complementação da Lei Federal nº 14.434/2022',
      carga: '40 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Enfermagem e registro no Conselho Competente'],
      vagas: '12 (10 + 01 cota indígena + 01 PcD)',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Farmacêutico',
      nivel: 'superior',
      salario: 'R$ 1.850,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Farmácia e registro no Conselho Competente'],
      vagas: '02',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Fisioterapeuta',
      nivel: 'superior',
      salario: 'R$ 1.800,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Fisioterapia e registro no Conselho Competente'],
      vagas: '06',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Fiscal de Tributos',
      nivel: 'superior',
      salario: 'R$ 1.621,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: [
        'Curso de Nível superior completo, registro no Conselho competente e CNH Categoria B',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Fonoaudiólogo',
      nivel: 'superior',
      salario: 'R$ 1.850,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Fonoaudiologia e registro no Conselho Competente'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Nutricionista',
      nivel: 'superior',
      salario: 'R$ 1.850,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Nutrição e registro no Conselho Competente'],
      vagas: '02',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Médico Clínico Geral',
      nivel: 'superior',
      salario: 'R$ 10.000,00',
      carga: '40 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Medicina e registro no Conselho Competente'],
      vagas: '03',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Médico Plantonista',
      nivel: 'superior',
      salario: 'R$ 1.000,00 por plantão de 24 h',
      carga: 'Plantão de 24 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Medicina e registro no Conselho Competente'],
      vagas: '02',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Odontólogo',
      nivel: 'superior',
      salario: 'R$ 3.145,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Odontologia e registro no Conselho Competente'],
      vagas: '07 (05 + 01 cota indígena + 01 PcD)',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Psicólogo',
      nivel: 'superior',
      salario: 'R$ 1.850,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Psicologia e registro no Conselho Competente'],
      vagas: '02',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Terapeuta Ocupacional',
      nivel: 'superior',
      salario: 'R$ 1.800,00',
      carga: '20 h',
      taxa: 'R$ 110,00',
      requisitos: ['Curso Superior em Terapia Ocupacional e registro no Conselho Competente'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
        },
      ],
    },
  ],
  provas: [
    {
      nivel: 'fundamental',
      materias: [
        {
          nome: 'Português',
          questoes: 15,
          valor: 2.0,
          total: 30.0,
        },
        {
          nome: 'Matemática',
          questoes: 10,
          valor: 1.0,
          total: 10.0,
        },
        {
          nome: 'Conhecimentos Específicos e Gerais',
          questoes: 15,
          valor: 4.0,
          total: 60.0,
        },
      ],
    },
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Português',
          questoes: 15,
          valor: 2.0,
          total: 30.0,
        },
        {
          nome: 'Informática',
          questoes: 5,
          valor: 1.0,
          total: 5.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 1.0,
          total: 5.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 15,
          valor: 4.0,
          total: 60.0,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Português',
          questoes: 10,
          valor: 2.0,
          total: 20.0,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.0,
          total: 10.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 10,
          valor: 1.0,
          total: 10.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 3.0,
          total: 60.0,
        },
      ],
    },
  ],
  notaMinima:
    'Nota igual ou superior a 50% dos pontos da prova objetiva (item 11); Agente de Trânsito também precisa de APTO na prova prática e no curso de formação.',
  retificacoes: [
    {
      data: '2026-11-10',
      titulo: 'Edital Normativo nº 02/2026 – Retificação',
      resumo:
        'Motorista B: a vaga da cota indígena passa para a ampla concorrência (11 vagas); "Enfermeiro UBS" passa a "Enfermeiro"; Odontólogo: 05 vagas de ampla concorrência + 01 da cota indígena + 01 PcD.',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/bc1cad3a-e1a3-401a-80b2-3095f100757b.pdf',
    },
    {
      data: '2026-11-11',
      titulo: 'Edital Normativo nº 03/2026 – Retificação',
      resumo: 'Técnico em Saúde Bucal: jornada de 40 h para 20 h.',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/23872552-5865-4641-ab40-3426927bddff.pdf',
    },
    {
      data: '2026-11-17',
      titulo: 'Edital Normativo nº 04/2026 – Retificação',
      resumo:
        'Agente de Trânsito passa a ter prova prática e curso de formação (mínimo de 200 horas-aula), ambos eliminatórios; cronograma retificado.',
      url: 'https://anexos-r2.selecao.net.br/uploads/871/concursos/8/anexos/f1a9370e-7a01-4f27-ab35-a6264bb17770.pdf',
    },
  ],
};
