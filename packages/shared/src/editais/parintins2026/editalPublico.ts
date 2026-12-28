/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/parintins-am-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Parintins-AM (FGV), conferido nos PDFs de dados/editais/parintins-am-2026/. */
export const EDITAL_PUBLICO_PARINTINS: EditalPublico = {
  orgao: 'Prefeitura Municipal de Parintins',
  numero: 'Edital nº 01/2026',
  banca: 'FGV',
  publicacao: '2026-12-15',
  validade:
    '2 (dois) anos, contados da publicação da homologação, prorrogável uma única vez por igual período.',
  links: [
    {
      titulo: 'Página do concurso na FGV',
      url: 'https://conhecimento.fgv.br/concursos/prefparintins',
    },
    {
      titulo: 'Edital nº 01/2026, versão retificada em 22/12/2026',
      url: 'https://conhecimento.fgv.br/sites/default/files/concursos/edital_pref-parintins_retificado-em-22.12.pdf',
    },
    {
      titulo: '1ª Retificação',
      url: 'https://conhecimento.fgv.br/sites/default/files/concursos/1a-retificacao-22.12.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-15',
      texto: 'Data do edital',
    },
    {
      inicio: '2026-12-21',
      fim: '2027-01-21',
      texto: 'Inscrições, pela internet (das 16h do primeiro dia às 16h do último, horário local)',
    },
    {
      inicio: '2026-12-21',
      fim: '2026-12-29',
      texto: 'Pedido de isenção da taxa (até as 16h)',
    },
    {
      inicio: '2026-12-30',
      texto: 'Fim do prazo de isenção para pessoa com deficiência (até as 16h)',
    },
    {
      inicio: '2027-01-22',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-05-10',
      texto: 'Divulgação dos locais de prova',
    },
    {
      inicio: '2027-05-16',
      texto: 'Prova objetiva (data provável)',
    },
  ],
  inscricoes: {
    inicio: '2026-12-21',
    fim: '2027-01-21',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente de Fiscalização Ambiental',
      nivel: 'medio',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo e Curso de Capacitação na área.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Agente de Transporte e Trânsito',
      nivel: 'medio',
      salario: 'R$ 1.800,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio Completo e Carteira Nacional de Habilitação categoria "AB", "AC", "AD" ou "AE" dentro do prazo de validade.',
      ],
      vagas: '06 + CR (2 ampla, 2 PcD, 2 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Arquiteto',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior Completo em Arquitetura e Urbanismo, com Registro no Conselho competente.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Assistente Social',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '30h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior em Serviço Social com registro no Conselho Competente.'],
      vagas: '05 + CR (3 ampla, 1 PcD, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Assistente Técnico Administrativo',
      nivel: 'medio',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio Completo e Curso Básico de Informática.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '29 + CR (14 ampla, 6 PcD, 7 pessoas negras, 1 indígena, 1 quilombola)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Auxiliar de Serviços Gerais',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 70,00',
      requisitos: ['Ensino Fundamental Incompleto.', 'Lotação: zona rural e zona urbana.'],
      vagas: '27 + CR (12 ampla, 6 PcD, 7 pessoas negras, 1 indígena, 1 quilombola)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h. 30 questões com 5 alternativas, 1 ponto cada. Para passar: 12 dos 30 pontos. Horário do Amazonas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 1,
          total: 10,
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Bibliotecário',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior Completo em Biblioteconomia com registro no Conselho de Classe (CRB); Curso Básico de Informática.',
        'Lotação: zona urbana.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Coveiro',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 70,00',
      requisitos: ['Ensino Fundamental Incompleto.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h. 30 questões com 5 alternativas, 1 ponto cada. Para passar: 12 dos 30 pontos. Horário do Amazonas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 1,
          total: 10,
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Enfermeiro',
      nivel: 'superior',
      salario: 'R$ 4.750,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior de Enfermagem com registro no COREN.'],
      vagas: '10 + CR (5 ampla, 2 PcD, 3 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Farmacêutico Bioquímico',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '30h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior em Farmácia Bioquímica com registro no Conselho Competente.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Fiscal de Obras',
      nivel: 'medio',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '04 + CR (3 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Fiscal de Tributos Municipal',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Ensino Superior Completo em Ciências Econômicas ou Administração ou Ciências Contábeis.',
      ],
      vagas: '04 + CR (3 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Fisioterapeuta',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '30h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior em Fisioterapia com registro no Conselho Competente.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Fonoaudiólogo',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '30h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior em Fonoaudiologia com registro no Conselho Competente.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Inspetor de Alunos',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio Completo com Curso de Relações Humanas.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '10 + CR (5 ampla, 2 PcD, 3 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Inspetor de Alunos Educação Infantil',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio Completo ou Magistério, Curso de Qualificação na área.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '08 + CR (4 ampla, 2 PcD, 2 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Instrutor de Informática',
      nivel: 'tecnico',
      salario: 'R$ 1.621,00',
      carga: '20h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio completo e Curso Técnico em Informática.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '03 + CR (2 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Intérprete de Libras',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior completo e Especialização na área ou Certificado de proficiência.',
      ],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Médico Veterinário',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior em Medicina Veterinária com registro no Conselho Competente.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Motorista Categoria B',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 70,00',
      requisitos: ['Fundamental Completo e CNH B.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h. 50 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 5 dos 10 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Motorista Categoria C',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 70,00',
      requisitos: ['Fundamental Completo e CNH C.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h. 50 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 5 dos 10 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Motorista Categoria D',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 70,00',
      requisitos: ['Fundamental Completo e CNH D.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h. 50 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 5 dos 10 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Nutricionista',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior em Nutrição com registro com Conselho de Classe.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Professor AEE (Atendimento Educacional Especializado)',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior para o exercício da docência e formação específica para a Educação Especial e/ou Inclusiva.',
        'Lotação: zona urbana.',
      ],
      vagas: '10 + CR (5 ampla, 2 PcD, 3 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Professor Ciências Naturais',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Ciências Biologia, Ciências Naturais, Química ou Física.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '06 + CR (2 ampla, 2 PcD, 2 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Professor Educação Física',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Educação Física.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '04 + CR (3 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Professor Geografia',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Geografia.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '05 + CR (3 ampla, 1 PcD, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Professor História',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em História.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '06 + CR (2 ampla, 2 PcD, 2 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Professor Espanhol',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Letras com Habilitação em Língua Espanhola.',
        'Lotação: zona urbana.',
      ],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '30',
      nome: 'Professor Inglês',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Letras com Habilitação em Língua Inglesa.',
        'Lotação: zona rural.',
      ],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '31',
      nome: 'Professor de Língua Portuguesa',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Letras com Habilitação em Língua Portuguesa.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '16 + CR (8 ampla, 4 PcD, 4 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '32',
      nome: 'Professor Matemática',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Matemática.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '12 + CR (6 ampla, 3 PcD, 3 pessoas negras)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '33',
      nome: 'Professor Fundamental I',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Pedagogia ou Normal Superior.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '30 + CR (14 ampla, 6 PcD, 8 pessoas negras, 1 indígena, 1 quilombola)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '34',
      nome: 'Professor Educação Infantil',
      nivel: 'superior',
      salario: 'R$ 2.565,31',
      carga: '20h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Licenciatura Plena em Pedagogia ou Normal Superior.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '44 + CR (22 ampla, 9 PcD, 11 pessoas negras, 1 indígena, 1 quilombola)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '35',
      nome: 'Psicólogo',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '30h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior em Psicologia com registro no Conselho Competente.'],
      vagas: '04 + CR (3 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '36',
      nome: 'Técnico Agropecuário',
      nivel: 'tecnico',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Técnico Agrícola ou em Agropecuária.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '37',
      nome: 'Técnico de Tributos Municipal',
      nivel: 'medio',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '38',
      nome: 'Técnico em Manutenção de Informática',
      nivel: 'tecnico',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio completo e Curso Técnico em informática.'],
      vagas: '02 + CR (1 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '39',
      nome: 'Técnico em Radiologia',
      nivel: 'tecnico',
      salario: 'R$ 2.000,00',
      carga: '30h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio Completo, Curso Técnico em Radiologia com Registro no Conselho Competente.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '40',
      nome: 'Técnico em Saúde Bucal',
      nivel: 'tecnico',
      salario: 'R$ 2.000,00',
      carga: '30h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio Completo, Curso Técnico em higiene dental com Registro no Conselho Regional de Odontologia - CRO.',
      ],
      vagas: '03 + CR (2 ampla, 1 pessoa negra)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '41',
      nome: 'Técnico em Segurança do Trabalho',
      nivel: 'tecnico',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo, Curso Técnico de Segurança no Trabalho.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h30. 60 questões com 5 alternativas, 1 ponto cada. Para passar: 15 dos 30 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '42',
      nome: 'Tecnólogo em Agroecologia',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior em Tecnologia em Agroecologia e Registro no Conselho Competente.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '43',
      nome: 'Terapeuta Ocupacional',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '30h semanais',
      taxa: 'R$ 130,00',
      requisitos: [
        'Curso Superior Completo em Terapia Ocupacional, com Registro no Conselho Competente.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
    {
      codigo: '44',
      nome: 'Vigia',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 70,00',
      requisitos: [
        'Ensino Fundamental Completo, Curso de Formação de Vigilantes devidamente credenciado.',
        'Lotação: zona rural e zona urbana.',
      ],
      vagas: '20 + CR (10 ampla, 4 PcD, 5 pessoas negras, 1 indígena)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 16h. 50 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 5 dos 10 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
      ],
    },
    {
      codigo: '45',
      nome: 'Zootecnista',
      nivel: 'superior',
      salario: 'R$ 2.400,00',
      carga: '40h semanais',
      taxa: 'R$ 130,00',
      requisitos: ['Curso Superior completo em Zootecnia.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 16/05/2027 (data provável), das 13h às 17h. 70 questões com 5 alternativas, 1 ponto cada. Para passar: 20 dos 40 pontos de conhecimentos gerais e 15 dos 30 de específicos, sem zerar nenhuma disciplina. Horário do Amazonas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 6 pontos: doutorado 3, mestrado 2 e pós-graduação 1. Envio pela internet, em data de edital próprio.',
        },
      ],
    },
  ],
  provas: [
    {
      nivel: 'fundamental',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Matemática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 1,
          total: 10,
        },
      ],
    },
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'História, Geografia e Legislação do Município de Parintins',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 1,
          total: 30,
        },
      ],
    },
    {
      nivel: 'tecnico',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'História, Geografia e Legislação do Município de Parintins',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 1,
          total: 30,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 7,
          valor: 1,
          total: 7,
        },
        {
          nome: 'Noções de Informática',
          questoes: 7,
          valor: 1,
          total: 7,
        },
        {
          nome: 'História, Geografia e Legislação do Município de Parintins',
          questoes: 6,
          valor: 1,
          total: 6,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 1,
          total: 30,
        },
      ],
    },
  ],
  notaMinima:
    'Metade dos pontos de conhecimentos gerais e metade dos específicos, sem zerar nenhuma disciplina. Fundamental incompleto: 40% do total.',
  retificacoes: [
    {
      data: '2026-12-22',
      titulo: '1ª Retificação',
      resumo:
        'Isenção da taxa também para pessoa com deficiência, com laudo, e prazo desse pedido até as 16h de 30/12/2026.',
      url: 'https://conhecimento.fgv.br/sites/default/files/concursos/1a-retificacao-22.12.pdf',
    },
  ],
};
