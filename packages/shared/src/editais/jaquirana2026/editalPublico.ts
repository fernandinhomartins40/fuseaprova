/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/jaquirana-rs-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Jaquirana-RS (Legalle), conferido nos PDFs de dados/editais/jaquirana-rs-2026/. */
export const EDITAL_PUBLICO_JAQUIRANA: EditalPublico = {
  orgao: 'Prefeitura Municipal de Jaquirana',
  numero: 'Concurso Público 01/2026',
  banca: 'Legalle',
  publicacao: '2026-12-17',
  regime: 'Estatutário (Lei Municipal nº 1.938/2026).',
  validade: '2 anos a partir da homologação, prorrogável uma vez por igual período.',
  links: [
    {
      titulo: 'Página do concurso na Legalle',
      url: 'https://portal.editais.legalleconcursos.com.br/edital/ver/2587',
    },
    {
      titulo: 'Edital de Abertura',
      url: 'https://editais.legalleconcursos.com.br/arquivo.php?file=edital/1/2587/0880da96a8c1514cb9673e5b8ba3fb57.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-17',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2026-12-17',
      fim: '2027-01-10',
      texto: 'Inscrições (até as 18h do último dia)',
    },
    {
      inicio: '2027-01-11',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-01-14',
      texto: 'Homologação das inscrições',
    },
    {
      inicio: '2027-01-15',
      fim: '2027-01-19',
      texto: 'Recursos das inscrições',
    },
    {
      inicio: '2027-01-21',
      texto: 'Locais de prova',
    },
    {
      inicio: '2027-01-31',
      texto: 'Prova teórico-objetiva (domingo)',
    },
    {
      inicio: '2027-02-01',
      texto: 'Caderno de provas e gabarito preliminar',
    },
    {
      inicio: '2027-02-02',
      fim: '2027-02-04',
      texto: 'Recursos contra o gabarito',
    },
    {
      inicio: '2027-02-12',
      texto: 'Resultado da prova teórico-objetiva',
    },
    {
      inicio: '2027-02-22',
      fim: '2027-02-24',
      texto: 'Envio dos títulos (professores)',
    },
    {
      inicio: '2027-02-27',
      texto: 'Prova prática',
    },
    {
      inicio: '2027-03-10',
      texto: 'Resultado e homologação final',
    },
  ],
  inscricoes: {
    inicio: '2026-12-17',
    fim: '2027-01-10',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente Administrativo',
      nivel: 'medio',
      salario: 'R$ 2.543,97',
      carga: '40h semanais',
      taxa: 'R$ 90,00',
      requisitos: ['Ensino Médio completo. Idade mínima de 18 anos.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Agente Administrativo Auxiliar',
      nivel: 'fundamental',
      salario: 'R$ 1.271,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental completo. Idade mínima de 18 anos.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Auxiliar de Serviços Gerais',
      nivel: 'fundamental',
      salario: 'R$ 1.187,18',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental incompleto (mínimo 5º ano). Idade mínima de 18 anos.'],
      vagas: '05 + CR (4 ampla, 1 pessoas negras ou pardas)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Carpinteiro',
      nivel: 'fundamental',
      salario: 'R$ 1.695,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental incompleto (mínimo 5º ano). Idade mínima de 18 anos.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 27/02/2027, valendo 20 pontos, com mínimo de 10. São chamados os 30 primeiros de cada cargo.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 6,
          total: 36,
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Eletricista',
      nivel: 'fundamental',
      salario: 'R$ 1.695,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental completo, curso básico de eletricista e curso de segurança NR10 e SEP, e NR 35, ter idade mínima de 18 anos.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 27/02/2027, valendo 20 pontos, com mínimo de 10. São chamados os 30 primeiros de cada cargo.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 6,
          total: 36,
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Engenheiro Agrônomo',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Agronomia e registro ativo no CREA/RS.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Engenheiro Ambiental',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Engenharia Ambiental e registro ativo no CREA/RS.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Engenheiro Civil',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Engenharia Civil e registro ativo no CREA/RS.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Farmacêutico',
      nivel: 'superior',
      salario: 'R$ 5.087,94',
      carga: '40h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Farmácia e registro ativo no CRF/RS.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Fiscal Tributário',
      nivel: 'superior',
      salario: 'R$ 5.087,94',
      carga: '40h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior completo em Ciências Jurídicas (Direito) OU Ciências Contábeis OU Economia OU Administração.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Fisioterapeuta',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Fisioterapia e registro ativo no CREFITO/RS.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Fonoaudiólogo',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Fonoaudiologia e registro ativo no CREFONO/RS.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Mecânico',
      nivel: 'fundamental',
      salario: 'R$ 2.119,97',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental completo, curso básico de mecânica de automóveis e máquinas pesadas, ter idade mínima de 18 anos.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 27/02/2027, valendo 20 pontos, com mínimo de 10. São chamados os 30 primeiros de cada cargo.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 6,
          total: 36,
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Médico',
      nivel: 'superior',
      salario: 'R$ 11.023,87',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Medicina e registro ativo no CREMERS.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Médico Veterinário',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Medicina Veterinária e registro ativo no CRMV/RS.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Monitor Escolar',
      nivel: 'fundamental',
      salario: 'R$ 1.271,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental completo. Idade mínima de 18 anos.'],
      vagas: '10 + CR (7 ampla, 1 PcD, 2 pessoas negras ou pardas)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Motorista',
      nivel: 'fundamental',
      salario: 'R$ 1.695,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental incompleto (mínimo 5º ano). Carteira Nacional de Habilitação, categoria “D”. Idade mínima de 18 anos.',
      ],
      vagas: '06 + CR (5 ampla, 1 pessoas negras ou pardas)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 27/02/2027, valendo 20 pontos, com mínimo de 10. São chamados os 30 primeiros de cada cargo. A CNH deve ser enviada durante as inscrições.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 6,
          total: 36,
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Nutricionista',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Superior completo em Nutrição e registro ativo no CRN/RS.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Operador de Máquinas',
      nivel: 'fundamental',
      salario: 'R$ 2.119,97',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental incompleto (mínimo 5º ano). Carteira Nacional de Habilitação, categoria “C”. Curso básico de operador de máquinas pesadas conforme NR 11 e NR 12. Idade mínima de 18 anos.',
      ],
      vagas: '03 + CR (2 ampla, 1 pessoas negras ou pardas)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 27/02/2027, valendo 20 pontos, com mínimo de 10. São chamados os 30 primeiros de cada cargo. A CNH deve ser enviada durante as inscrições.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 6,
          total: 36,
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Operário',
      nivel: 'fundamental',
      salario: 'R$ 1.187,18',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental incompleto (mínimo 5º ano). Idade mínima de 18 anos.'],
      vagas: '03 + CR (2 ampla, 1 pessoas negras ou pardas)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Pedreiro',
      nivel: 'fundamental',
      salario: 'R$ 1.695,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental incompleto (mínimo 5º ano). Idade mínima de 18 anos.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 27/02/2027, valendo 20 pontos, com mínimo de 10. São chamados os 30 primeiros de cada cargo.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 6,
          total: 36,
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Professor de Ciências Biológicas',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Professor de Educação Física',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Professor de Educação Infantil/Séries Iniciais',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Magistério e/ou Licenciatura Plena em Pedagogia.'],
      vagas: '06 + CR (5 ampla, 1 pessoas negras ou pardas)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Professor de Espanhol',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Professor de Geografia',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Professor de História',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Professor de Inglês',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Professor de Língua Portuguesa',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '30',
      nome: 'Professor de Matemática',
      nivel: 'superior',
      salario: 'R$ 2.527,35',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior em Licenciatura Plena, específico para as disciplinas respectivas ou formação superior em área correspondente e formação pedagógica, nos termos do artigo 63 da LDB e demais legislações vigentes.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Envio pela internet de 22 a 24/02/2027. Até 10 pontos: especialização 1,50 (até duas), mestrado 3,00 e doutorado 4,00.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 1.5,
          total: 15.0,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 1.75,
          total: 17.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      codigo: '31',
      nome: 'Técnico Agrícola',
      nivel: 'medio',
      salario: 'R$ 3.391,96',
      carga: '40h semanais',
      taxa: 'R$ 90,00',
      requisitos: [
        'Ensino Médio completo, habilitação legal para o exercício da profissão de Técnico Agrícola e idade mínima de 18 anos.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '32',
      nome: 'Técnico em Informática',
      nivel: 'medio',
      salario: 'R$ 3.391,96',
      carga: '40h semanais',
      taxa: 'R$ 90,00',
      requisitos: [
        'Ensino Médio Técnico em Informática OU Ensino Médio completo com curso técnico na área, ter idade mínima de 18 anos.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '33',
      nome: 'Tratorista Agrícola',
      nivel: 'fundamental',
      salario: 'R$ 1.695,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental incompleto (mínimo 5º ano). Carteira Nacional de Habilitação, categoria “C”. Idade mínima de 18 anos.',
      ],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 27/02/2027, valendo 20 pontos, com mínimo de 10. São chamados os 30 primeiros de cada cargo. A CNH deve ser enviada durante as inscrições.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 2,
          total: 6,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 4,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 6,
          total: 36,
        },
      ],
    },
    {
      codigo: '34',
      nome: 'Turismólogo',
      nivel: 'superior',
      salario: 'R$ 2.543,97',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Superior completo em Turismo (Bacharelado), com habilitação para o exercício da profissão, nos termos da Lei Federal nº 12.591/2012.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da manhã, com até 3 horas. 40 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '35',
      nome: 'Visitador',
      nivel: 'fundamental',
      salario: 'R$ 1.271,98',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental completo. Idade mínima de 18 anos.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
        },
      ],
    },
    {
      codigo: '36',
      nome: 'Zelador',
      nivel: 'fundamental',
      salario: 'R$ 1.187,18',
      carga: '40h semanais',
      taxa: 'R$ 60,00',
      requisitos: ['Ensino Fundamental incompleto (mínimo 5º ano). Idade mínima de 18 anos.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, no turno da tarde, com até 3 horas. 20 questões com 4 alternativas.',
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
          questoes: 4,
          valor: 5,
          total: 20,
        },
        {
          nome: 'Matemática',
          questoes: 3,
          valor: 3,
          total: 9,
        },
        {
          nome: 'Atualidades',
          questoes: 3,
          valor: 3,
          total: 9,
        },
        {
          nome: 'Legislação',
          questoes: 4,
          valor: 5,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 6,
          valor: 7,
          total: 42,
        },
      ],
    },
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 8,
          valor: 2,
          total: 16,
        },
        {
          nome: 'Matemática',
          questoes: 7,
          valor: 2,
          total: 14,
        },
        {
          nome: 'Atualidades',
          questoes: 7,
          valor: 2,
          total: 14,
        },
        {
          nome: 'Legislação',
          questoes: 8,
          valor: 2,
          total: 16,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Matemática',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4,
          total: 40,
        },
      ],
    },
  ],
  notaMinima:
    '50% do total de pontos da prova. Nos níveis médio e superior, também é preciso acertar pelo menos 1 questão em cada conteúdo.',
  retificacoes: [],
};
