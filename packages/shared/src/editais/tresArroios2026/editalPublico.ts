/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tres-arroios-rs-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Três Arroios-RS (Fundatec), conferido nos PDFs de dados/editais/tres-arroios-rs-2026/. */
export const EDITAL_PUBLICO_TRES_ARROIOS: EditalPublico = {
  orgao: 'Prefeitura Municipal de Três Arroios',
  numero: 'Concurso Público nº 01/2026',
  banca: 'Fundatec',
  publicacao: '2026-12-02',
  regime:
    'Estatutário (Estatuto dos Servidores Municipais). Benefícios citados no edital: plano de saúde (IPE Saúde), vale-alimentação e previdência complementar.',
  validade:
    '2 (dois) anos, contados da homologação do resultado final, prorrogável uma única vez por igual período.',
  links: [
    {
      titulo: 'Página do concurso na Fundatec',
      url: 'https://www.fundatec.org.br/portal/concursos/index_concursos.php?concurso=1147',
    },
    {
      titulo: 'Edital de Abertura nº 01/2026',
      url: 'https://concursos-publicacoes.s3.amazonaws.com/1147/publico/edital_abertura/edital_abertura_11476b0f04db12c0c.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-02',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2026-12-02',
      fim: '2026-12-30',
      texto: 'Inscrições, até as 17h do último dia',
    },
    {
      inicio: '2027-01-04',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-01-11',
      texto: 'Lista preliminar de inscritos',
    },
    {
      inicio: '2027-01-12',
      fim: '2027-01-14',
      texto: 'Recursos contra a lista de inscritos',
    },
    {
      inicio: '2027-01-20',
      texto: 'Lista definitiva de inscritos',
    },
    {
      inicio: '2027-01-22',
      texto: 'Data, hora e local das provas',
    },
    {
      inicio: '2027-01-31',
      texto: 'Provas objetivas (domingo): superior e fundamental de manhã; técnico e médio à tarde',
      provavel: true,
    },
    {
      inicio: '2027-02-03',
      texto: 'Gabaritos preliminares',
    },
    {
      inicio: '2027-02-04',
      fim: '2027-02-08',
      texto: 'Recursos contra os gabaritos',
    },
    {
      inicio: '2027-02-24',
      texto: 'Gabaritos definitivos',
    },
    {
      inicio: '2027-03-03',
      texto: 'Notas preliminares da prova objetiva',
    },
    {
      inicio: '2027-03-10',
      texto: 'Notas definitivas da prova objetiva',
    },
    {
      inicio: '2027-03-18',
      fim: '2027-03-19',
      texto: 'Envio dos títulos (professores)',
    },
    {
      inicio: '2027-03-20',
      fim: '2027-03-21',
      texto: 'Provas práticas (Motorista, Operador de Máquina e Operador/Motorista)',
    },
    {
      inicio: '2027-03-23',
      texto: 'Resultado final dos cargos sem segunda etapa',
    },
    {
      inicio: '2027-04-19',
      texto: 'Resultado final dos cargos com títulos ou prova prática',
    },
  ],
  inscricoes: {
    inicio: '2026-12-02',
    fim: '2026-12-30',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente Administrativo',
      nivel: 'superior',
      salario: 'R$ 4.640,85',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: ['Ensino Superior Completo em qualquer área.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Assistente Social',
      nivel: 'superior',
      salario: 'R$ 4.640,85',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Serviço Social e registro no respectivo Conselho de Classe.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Farmacêutico',
      nivel: 'superior',
      salario: 'R$ 5.308,82',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Farmácia e registro no respectivo Conselho de Classe.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Fiscal Sanitário e de Meio Ambiente',
      nivel: 'superior',
      salario: 'R$ 5.308,82',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: ['Ensino Superior Completo em qualquer área.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Fisioterapeuta',
      nivel: 'superior',
      salario: 'R$ 4.640,85',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Fisioterapia e registro no respectivo Conselho de Classe.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Fonoaudiólogo',
      nivel: 'superior',
      salario: 'R$ 5.308,82',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Fonoaudiologia e registro no respectivo Conselho de Classe.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Instrutor de Educação Física',
      nivel: 'superior',
      salario: 'R$ 5.308,82',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Educação Física e registro no respectivo Conselho de Classe.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Médico Veterinário - 20 horas',
      nivel: 'superior',
      salario: 'R$ 5.308,82',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Medicina Veterinária e registro no respectivo Conselho de Classe.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Professor Pedagogo - 20 horas',
      nivel: 'superior',
      salario: 'R$ 3.073,35',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo de Licenciatura Plena com habilitação específica na área.',
      ],
      vagas: '12 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Só para os aprovados na prova objetiva. Até 10 pontos: doutorado (4), mestrado (3) e até 2 especializações (1,5 cada). Envio pela internet em 18 e 19/03/2027.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
      notaMinima:
        '45 pontos de 90, com pelo menos 1 acerto em cada matéria da prova base e 2 nos Conhecimentos Específicos.',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Legislação, Estrutura e Funcionamento do Ensino',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Professor Pedagogo - 40 horas',
      nivel: 'superior',
      salario: 'R$ 6.146,70',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo de Licenciatura Plena com habilitação específica na área.',
      ],
      vagas: '08 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Só para os aprovados na prova objetiva. Até 10 pontos: doutorado (4), mestrado (3) e até 2 especializações (1,5 cada). Envio pela internet em 18 e 19/03/2027.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
      notaMinima:
        '45 pontos de 90, com pelo menos 1 acerto em cada matéria da prova base e 2 nos Conhecimentos Específicos.',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Legislação, Estrutura e Funcionamento do Ensino',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Professor de Educação Física - 40 horas',
      nivel: 'superior',
      salario: 'R$ 6.146,70',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo de Licenciatura Plena com habilitação específica na área.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Só para os aprovados na prova objetiva. Até 10 pontos: doutorado (4), mestrado (3) e até 2 especializações (1,5 cada). Envio pela internet em 18 e 19/03/2027.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
      notaMinima:
        '45 pontos de 90, com pelo menos 1 acerto em cada matéria da prova base e 2 nos Conhecimentos Específicos.',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Legislação, Estrutura e Funcionamento do Ensino',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Professor de Inglês - 20 horas',
      nivel: 'superior',
      salario: 'R$ 3.073,35',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo de Licenciatura Plena com habilitação específica na área.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Só para os aprovados na prova objetiva. Até 10 pontos: doutorado (4), mestrado (3) e até 2 especializações (1,5 cada). Envio pela internet em 18 e 19/03/2027.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
      notaMinima:
        '45 pontos de 90, com pelo menos 1 acerto em cada matéria da prova base e 2 nos Conhecimentos Específicos.',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Legislação, Estrutura e Funcionamento do Ensino',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Fundamentos da Educação',
          questoes: 10,
          valor: 2.25,
          total: 22.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 2.25,
          total: 11.25,
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Psicólogo',
      nivel: 'superior',
      salario: 'R$ 4.060,63',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Psicologia e registro no respectivo Conselho de Classe.',
      ],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Recursos Humanos',
      nivel: 'superior',
      salario: 'R$ 5.308,82',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Ciências Contábeis, Administração ou Gestão em Recursos Humanos.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Responsável de Contratos e Convênios',
      nivel: 'superior',
      salario: 'R$ 5.308,82',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: ['Ensino Superior Completo em qualquer área.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Técnico Previdenciário',
      nivel: 'superior',
      salario: 'R$ 3.555,82',
      carga: '20h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior Completo em Administração, Ciências Contábeis, Direito, Gestão Pública ou Economia.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Técnico Agrícola I',
      nivel: 'tecnico',
      salario: 'R$ 2.735,11',
      carga: '20h semanais',
      taxa: 'R$ 120,00',
      requisitos: ['Curso de Técnico Agrícola.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Técnico de Enfermagem',
      nivel: 'tecnico',
      salario: 'R$ 3.555,82',
      carga: '40h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino Médio completo e certificado de conclusão do curso Técnico de Enfermagem; Habilitação legal para o exercício da função.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Almoxarife',
      nivel: 'medio',
      salario: 'R$ 2.735,11',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Auxiliar de Saúde Bucal',
      nivel: 'medio',
      salario: 'R$ 2.735,11',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino Médio Completo; Habilitação legal para o exercício da profissão de Auxiliar em Saúde Bucal; Registro no Conselho Federal de Odontologia e inscrição no Conselho Regional de Odontologia.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Auxiliar de Tesouraria',
      nivel: 'medio',
      salario: 'R$ 4.060,63',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Eletricista',
      nivel: 'medio',
      salario: 'R$ 3.555,82',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo; Curso adequado ao exercício das atribuições do cargo.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Mecânico',
      nivel: 'medio',
      salario: 'R$ 3.555,82',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Merendeira',
      nivel: 'medio',
      salario: 'R$ 2.402,93',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Merendeira I',
      nivel: 'medio',
      salario: 'R$ 2.114,34',
      carga: '30h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Oficial Administrativo',
      nivel: 'medio',
      salario: 'R$ 2.735,11',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Profissional de Apoio - 20 horas',
      nivel: 'medio',
      salario: 'R$ 1.455,52',
      carga: '20h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '10 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Profissional de Apoio - 40 horas',
      nivel: 'medio',
      salario: 'R$ 3.116,61',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '06 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Recepcionista',
      nivel: 'medio',
      salario: 'R$ 2.735,11',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), à tarde. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '30',
      nome: 'Borracheiro',
      nivel: 'fundamental',
      salario: 'R$ 3.555,82',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Fundamental Incompleto, no mínimo 4ª série.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '31',
      nome: 'Motorista',
      nivel: 'fundamental',
      salario: 'R$ 3.116,61',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Fundamental Incompleto; Carteira Nacional de Habilitação categoria mínima "D"; Experiência de no mínimo 6 (seis) meses de prática em veículos e equipamentos rodoviários.',
      ],
      vagas: '10 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 20 e/ou 21/03/2027, para os 15 primeiros da prova objetiva. Direção em via pública, urbana ou rural. Mínimo de 50 pontos em 100. A nota final é 60% da objetiva e 40% da prática. É preciso levar a CNH na categoria exigida.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '32',
      nome: 'Operador de Britador',
      nivel: 'fundamental',
      salario: 'R$ 2.735,11',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Fundamental Incompleto.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '33',
      nome: 'Operador de Máquina',
      nivel: 'fundamental',
      salario: 'R$ 3.555,82',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Fundamental Incompleto; Carteira Nacional de Habilitação categoria mínima "C"; Experiência comprovada em trabalhos com máquinas e equipamentos rodoviários.',
      ],
      vagas: '05 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 20 e/ou 21/03/2027, para os 10 primeiros da prova objetiva. Em retroescavadeira, com 15 minutos de atividade. Mínimo de 50 pontos em 100. A nota final é 60% da objetiva e 40% da prática. É preciso levar a CNH na categoria exigida.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '34',
      nome: 'Operador/Motorista',
      nivel: 'fundamental',
      salario: 'R$ 3.555,82',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Fundamental Incompleto; Carteira Nacional de Habilitação categoria mínima "D"; Experiência comprovada no exercício de atividades compatíveis com as atribuições do cargo; Idade mínima de 21 (vinte e um) anos completos.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 20 e/ou 21/03/2027, para os 5 primeiros da prova objetiva. Em retroescavadeira, com 15 minutos de atividade. Mínimo de 50 pontos em 100. A nota final é 60% da objetiva e 40% da prática. É preciso levar a CNH na categoria exigida.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '35',
      nome: 'Operário',
      nivel: 'fundamental',
      salario: 'R$ 2.114,34',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Fundamental Incompleto.'],
      vagas: '08 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '36',
      nome: 'Pedreiro/Construtor',
      nivel: 'fundamental',
      salario: 'R$ 3.555,82',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Fundamental Incompleto; Experiência comprovada no exercício de atividades compatíveis com as atribuições do cargo.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
    {
      codigo: '37',
      nome: 'Servente',
      nivel: 'fundamental',
      salario: 'R$ 1.863,18',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Fundamental Incompleto.'],
      vagas: '07 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027 (data provável), de manhã. 40 questões com 4 alternativas, em até 3 horas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Depois da homologação final, conforme a necessidade, por conta da Prefeitura.',
        },
      ],
    },
  ],
  provas: [
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
      ],
    },
    {
      nivel: 'tecnico',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
      ],
    },
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
      ],
    },
    {
      nivel: 'fundamental',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Legislação',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
      ],
    },
  ],
  notaMinima:
    '50 pontos de 100, com pelo menos 1 acerto em cada matéria da prova base e 5 nos Conhecimentos Específicos (nos níveis superior e técnico). Professores: 45 pontos de 90, com pelo menos 2 acertos nos Conhecimentos Específicos.',
  retificacoes: [],
};
