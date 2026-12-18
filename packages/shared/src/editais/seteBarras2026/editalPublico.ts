/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sete-barras-sp-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Sete Barras-SP (INDEPAC), conferido nos PDFs de dados/editais/sete-barras-sp-2026/. */
export const EDITAL_PUBLICO_SETE_BARRAS: EditalPublico = {
  orgao: 'Prefeitura Municipal de Sete Barras',
  numero: 'Concurso Público, Edital nº 01/2026',
  banca: 'INDEPAC',
  publicacao: '2026-11-23',
  regime: 'Estatutário (item 1.1).',
  validade:
    '2 (dois) anos, prorrogável por mais 2 (dois) anos, a contar da homologação (item 1.1).',
  links: [
    {
      titulo: 'Página do concurso no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/127/',
    },
    {
      titulo: 'Edital de Abertura retificado (Edital nº 01/2026)',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/127/anexos/cb1f6134-9efa-4bd6-ada9-fa81d60ff964.pdf',
    },
    {
      titulo: 'Retificação nº 01 do Edital de Abertura',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/127/anexos/b985b170-f3eb-43f0-bcf1-3c9c819b11a2.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-27',
      fim: '2026-12-03',
      texto: 'Solicitação de isenção da taxa de inscrição',
    },
    {
      inicio: '2026-11-27',
      fim: '2026-12-20',
      texto: 'Inscrições pela internet',
    },
    {
      inicio: '2026-11-27',
      fim: '2026-12-21',
      texto: 'Envio dos títulos (cargos de Professor)',
    },
    {
      inicio: '2026-12-14',
      texto: 'Resultado das solicitações de isenção',
    },
    {
      inicio: '2026-12-21',
      texto: 'Vencimento do boleto da taxa de inscrição',
    },
    {
      inicio: '2026-12-30',
      texto: 'Consulta do local e horário da prova',
    },
    {
      inicio: '2027-01-10',
      texto: 'Provas escritas (objetiva e prático-profissional)',
      provavel: true,
    },
  ],
  inscricoes: {
    inicio: '2026-11-27',
    fim: '2026-12-20',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Monitor de Apoio Escolar',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40 horas semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '06 + CR',
      fases: [],
    },
    {
      codigo: '2',
      nome: 'Advogado',
      nivel: 'superior',
      salario: 'R$ 6.449,63',
      carga: '30 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Superior Completo em Direito e Registro no Conselho de Classe.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Uma peça profissional, no mesmo dia da objetiva; corrigidas as 20 primeiras da ampla concorrência e 1 de PcD (cap. 9).',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 2.0,
          total: 30.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 35,
          valor: 2.0,
          total: 70.0,
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Assistente Social',
      nivel: 'superior',
      salario: 'R$ 3.959,53',
      carga: '30 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Superior Completo em Serviço Social e Registro no Conselho de Classe.'],
      vagas: '01',
      fases: [],
    },
    {
      codigo: '4',
      nome: 'Contador',
      nivel: 'superior',
      salario: 'R$ 5.571,57',
      carga: '40 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Superior Completo em Ciências Contábeis e Registro no Conselho de Classe.',
      ],
      vagas: '01',
      fases: [],
    },
    {
      codigo: '5',
      nome: 'Psicólogo (Educação)',
      nivel: 'superior',
      salario: 'R$ 4.583,64',
      carga: '40 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Superior Completo em Psicologia e Registro no Conselho de Classe.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '6',
      nome: 'Professor Auxiliar',
      nivel: 'superior',
      salario: 'R$ 2.709,00',
      carga: '25 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Licenciatura plena em Pedagogia, com habilitação específica para a docência na educação infantil e nos anos iniciais do ensino fundamental.',
      ],
      vagas: '05 + CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Professor Auxiliar Braile',
      nivel: 'superior',
      salario: 'R$ 2.709,00',
      carga: '25 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Licenciatura plena em Pedagogia, com habilitação específica para a docência na educação infantil e nos anos iniciais do ensino fundamental - Especialização em Braile.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Professor Auxiliar Libras',
      nivel: 'superior',
      salario: 'R$ 2.709,00',
      carga: '25 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Licenciatura plena em Pedagogia, com habilitação específica para a docência na educação infantil e nos anos iniciais do ensino fundamental - Especialização em Libras.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Professor de Educação Básica I',
      nivel: 'superior',
      salario: 'R$ 4.009,32',
      carga: '37 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Superior Completo em Pedagogia ou Curso Normal Superior.'],
      vagas: '08',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Professor de Educação Básica II',
      nivel: 'superior',
      salario: 'R$ 4.009,32',
      carga: '37 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Superior Completo em Pedagogia ou Curso Normal Superior.'],
      vagas: '21',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Professor de Educação Básica III - Ciências',
      nivel: 'superior',
      salario: 'R$ 24,08 a hora-aula',
      carga: 'Conforme o saldo de aulas',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Superior Completo (Licenciatura) e Habilitação específica na área ou outra graduação correspondente às áreas de conhecimentos específicas do currículo, com complementação pedagógica nos termos da legislação vigente, reconhecida pelo MEC',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Professor de Educação Básica III - Geografia',
      nivel: 'superior',
      salario: 'R$ 24,08 a hora-aula',
      carga: 'Conforme o saldo de aulas',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Superior Completo (Licenciatura) + Habilitação específica na área ou outra graduação correspondente às áreas de conhecimentos específicas do currículo, com complementação pedagógica nos termos da legislação vigente, reconhecida pelo MEC.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Professor de Educação Básica III - História',
      nivel: 'superior',
      salario: 'R$ 24,08 a hora-aula',
      carga: 'Conforme o saldo de aulas',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Superior Completo (Licenciatura) + Habilitação específica na área ou outra graduação correspondente às áreas de conhecimentos específicas do currículo, com complementação pedagógica nos termos da legislação vigente, reconhecida pelo MEC',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Professor de Educação Básica III – Língua Portuguesa',
      nivel: 'superior',
      salario: 'R$ 24,08 a hora-aula',
      carga: 'Conforme o saldo de aulas',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Superior Completo (Licenciatura) + Habilitação específica na área ou outra graduação correspondente às áreas de conhecimentos específicas do currículo, com complementação pedagógica nos termos da legislação vigente, reconhecida pelo MEC.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Até 10 pontos (cap. 10).',
        },
      ],
    },
  ],
  provas: [
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3.3333,
          total: 33.333,
        },
        {
          nome: 'Matemática',
          questoes: 5,
          valor: 3.3333,
          total: 16.6665,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 15,
          valor: 3.3333,
          total: 49.9995,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Matemática',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2.5,
          total: 50.0,
        },
      ],
    },
  ],
  notaMinima:
    'Nota igual ou superior a 50 na prova objetiva, numa escala de 0 a 100 (item 8.3). Questões com 4 alternativas.',
  retificacoes: [
    {
      data: '2026-12-02',
      titulo: 'Retificação nº 01 do Edital de Abertura',
      resumo:
        'Professor Auxiliar passa de CR para 05 vagas + CR (1 para PcD); carga de Professor de Educação Básica I e II fica em 37 horas semanais (era "até 37"); Professor de Educação Básica III - História passa de 01 vaga para CR.',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/127/anexos/b985b170-f3eb-43f0-bcf1-3c9c819b11a2.pdf',
    },
  ],
};
