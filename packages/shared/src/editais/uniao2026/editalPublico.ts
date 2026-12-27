/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/uniao-pi-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de União-PI (Copese-UFPI), conferido nos PDFs de dados/editais/uniao-pi-2026/. */
export const EDITAL_PUBLICO_UNIAO: EditalPublico = {
  orgao: 'Prefeitura Municipal de União',
  numero: 'Edital Municipal nº 10/2026 (SimPIAUÍ)',
  banca: 'Copese-UFPI',
  publicacao: '2026-12-23',
  regime: 'Estatutário do Município de União.',
  validade: '24 (vinte e quatro) meses, contados da publicação da homologação do resultado final.',
  links: [
    {
      titulo: 'Página do concurso na COPESE/UFPI',
      url: 'https://copese.ufpi.br/concursos/selecoes-integradas-de-municipios-do-piaui/',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-09',
      texto: 'Divulgação do Regulamento Geral do SimPIAUÍ',
    },
    {
      inicio: '2027-01-06',
      fim: '2027-01-30',
      texto: 'Inscrições (das 14h de 06/01 às 23h59 de 30/01)',
    },
    {
      inicio: '2027-01-06',
      fim: '2027-01-15',
      texto: 'Pedido de isenção da taxa',
    },
    {
      inicio: '2027-01-26',
      texto: 'Resultado definitivo da isenção',
    },
    {
      inicio: '2027-02-01',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-02-17',
      texto: 'Relação definitiva de inscrições',
    },
    {
      inicio: '2027-04-05',
      texto: 'Locais e horários de prova do 1º ciclo',
    },
    {
      inicio: '2027-04-12',
      texto: 'Locais e horários de prova do 2º ciclo',
    },
    {
      inicio: '2027-04-18',
      texto: 'Provas do 1º ciclo: agentes de saúde e de endemias, fiscais e técnicos (domingo)',
    },
    {
      inicio: '2027-04-20',
      texto: 'Gabarito preliminar do 1º ciclo',
    },
    {
      inicio: '2027-04-25',
      texto: 'Provas do 2º ciclo: professores e demais cargos de nível superior (domingo)',
    },
    {
      inicio: '2027-04-27',
      texto: 'Gabarito preliminar do 2º ciclo',
    },
    {
      inicio: '2027-05-14',
      texto: 'Gabaritos definitivos',
    },
    {
      inicio: '2027-05-18',
      texto: 'Resultado preliminar da prova objetiva',
    },
    {
      inicio: '2027-05-25',
      texto: 'Resultado definitivo da prova objetiva',
    },
    {
      inicio: '2027-07-30',
      texto: 'Prazo para o resultado final',
    },
  ],
  inscricoes: {
    inicio: '2027-01-06',
    fim: '2027-01-30',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente de Combate às Endemias (ACE) - Zona Urbana',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio completo e curso de formação inicial com pelo menos 40 horas, concluído com aproveitamento.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 10 de SUS, 20 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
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
          nome: 'SUS',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 3.5,
          total: 70,
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Agente Comunitário de Saúde - Beira Rio',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio completo e curso de formação inicial com pelo menos 40 horas, concluído com aproveitamento.',
        'Residência na área da comunidade desde a publicação do edital, observadas as hipóteses da Lei Federal nº 11.350/2006.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 02 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 10 de SUS, 20 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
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
          nome: 'SUS',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 3.5,
          total: 70,
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Agente Comunitário de Saúde - Vila Nova Conquista',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio completo e curso de formação inicial com pelo menos 40 horas, concluído com aproveitamento.',
        'Residência na área da comunidade desde a publicação do edital, observadas as hipóteses da Lei Federal nº 11.350/2006.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 02 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 10 de SUS, 20 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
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
          nome: 'SUS',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 3.5,
          total: 70,
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Assistente Social',
      nivel: 'superior',
      salario: 'R$ 2.500,00',
      carga: '30h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Serviço Social e registro no Conselho Regional de Serviço Social.',
        'Aprovação em concurso público.',
      ],
      vagas: '04 + 08 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Bioquímico',
      nivel: 'superior',
      salario: 'R$ 2.500,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Farmácia, Bioquímica ou Biomedicina, com habilitação para as atribuições do cargo e registro no conselho profissional.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 02 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Enfermeiro',
      nivel: 'superior',
      salario: 'R$ 2.824,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Enfermagem e registro no Conselho Regional de Enfermagem.',
        'Aprovação em concurso público.',
      ],
      vagas: '06 + 12 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Engenheiro Ambiental',
      nivel: 'superior',
      salario: 'R$ 2.500,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Engenharia Ambiental ou Engenharia Ambiental e Sanitária e registro ativo no CREA.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 02 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 40 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 40,
          valor: 2,
          total: 80,
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Fiscal de Obras',
      nivel: 'tecnico',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio completo e curso técnico em Edificações.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 02 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Fiscal de Tributos',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Ensino médio completo.', 'Aprovação em concurso público.'],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Fisioterapeuta',
      nivel: 'superior',
      salario: 'R$ 2.500,00',
      carga: '30h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Fisioterapia e registro no Conselho Regional de Fisioterapia e Terapia Ocupacional.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Médico',
      nivel: 'superior',
      salario: 'R$ 2.824,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Medicina e registro no Conselho Regional de Medicina.',
        'Aprovação em concurso público.',
      ],
      vagas: '06 + 12 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Médico Veterinário',
      nivel: 'superior',
      salario: 'R$ 2.824,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Medicina Veterinária e registro no Conselho Regional de Medicina Veterinária.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 02 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 40 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 40,
          valor: 2,
          total: 80,
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Nutricionista',
      nivel: 'superior',
      salario: 'R$ 2.500,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Nutrição e registro no Conselho Regional de Nutricionistas.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Odontólogo',
      nivel: 'superior',
      salario: 'R$ 2.824,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Odontologia e registro no Conselho Regional de Odontologia.',
        'Aprovação em concurso público.',
      ],
      vagas: '04 + 08 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Professor Classe A - 1º ao 5º ano',
      nivel: 'medio',
      salario: 'R$ 5.130,63',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio na modalidade Normal, com habilitação específica em Magistério, obtida em no mínimo três séries.',
        'Aprovação em concurso público.',
      ],
      vagas: '05 + 10 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Professor Classe A - Educação Infantil',
      nivel: 'medio',
      salario: 'R$ 5.130,63',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio na modalidade Normal, com habilitação específica em Magistério, obtida em no mínimo três séries.',
        'Aprovação em concurso público.',
      ],
      vagas: '05 + 10 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Professor Classe B - 1º ao 5º ano',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Licenciatura plena em Pedagogia ou curso Normal Superior, com habilitação para a etapa de ensino.',
        'Aprovação em concurso público.',
      ],
      vagas: '30 + 60 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Professor Classe B - Artes (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Licenciatura plena em Artes ou em Artes Visuais, Dança, Música ou Teatro.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Professor Classe B - Ciências Naturais (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Licenciatura plena em Ciências da Natureza, Física, Química ou Ciências Biológicas.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Professor Classe B - Educação Física (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Licenciatura plena em Educação Física e registro no Conselho Regional de Educação Física.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Professor Classe B - Educação Infantil',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Licenciatura plena em Pedagogia ou curso Normal Superior, com habilitação para a etapa de ensino.',
        'Aprovação em concurso público.',
      ],
      vagas: '40 + 80 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Professor Classe B - Geografia (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: ['Licenciatura plena em Geografia.', 'Aprovação em concurso público.'],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Professor Classe B - História (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: ['Licenciatura plena em História.', 'Aprovação em concurso público.'],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Professor Classe B - Língua Inglesa (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Licenciatura plena em Letras, com habilitação em Língua Inglesa.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Professor Classe B - Matemática (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: ['Licenciatura plena em Matemática.', 'Aprovação em concurso público.'],
      vagas: '05 + 10 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Professor Classe B - Língua Portuguesa (6º ao 9º ano)',
      nivel: 'superior',
      salario: 'R$ 6.156,76',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Licenciatura plena em Letras, com habilitação em Língua Portuguesa.',
        'Aprovação em concurso público.',
      ],
      vagas: '05 + 10 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de Legislação Educacional, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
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
          nome: 'Legislação Educacional',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Psicólogo',
      nivel: 'superior',
      salario: 'R$ 2.500,00',
      carga: '40h semanais',
      taxa: 'R$ 140,00',
      requisitos: [
        'Graduação em Psicologia e registro no Conselho Regional de Psicologia.',
        'Aprovação em concurso público.',
      ],
      vagas: '04 + 08 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 25/04/2027, das 13h às 17h. 50 questões (10 de Língua Portuguesa, 10 de SUS, 30 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Técnico em Enfermagem',
      nivel: 'tecnico',
      salario: 'R$ 1.800,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio completo, curso técnico em Enfermagem e registro no Conselho Regional de Enfermagem.',
        'Aprovação em concurso público.',
      ],
      vagas: '12 + 24 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 10 de SUS, 20 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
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
          nome: 'SUS',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 3.5,
          total: 70,
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Técnico em Laboratório',
      nivel: 'tecnico',
      salario: 'R$ 1.800,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio completo e curso técnico em Laboratório.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 02 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 10 de SUS, 20 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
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
          nome: 'SUS',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 3.5,
          total: 70,
        },
      ],
    },
    {
      codigo: '30',
      nome: 'Técnico em Saúde Bucal',
      nivel: 'tecnico',
      salario: 'R$ 1.800,00',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Ensino médio completo, curso técnico em Saúde Bucal e registro no Conselho Regional de Odontologia.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 04 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 18/04/2027, das 13h às 17h. 40 questões (10 de Língua Portuguesa, 10 de SUS, 20 de Conhecimentos Específicos), com mínimo de 50% em cada parte.',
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
          nome: 'SUS',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 3.5,
          total: 70,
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
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.67,
          total: 80,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2.33,
          total: 70,
        },
      ],
    },
  ],
  notaMinima:
    '50% em cada parte da prova e 60 dos 100 pontos no total (Anexo III do Regulamento Geral).',
  retificacoes: [
    {
      data: '2026-12-23',
      titulo: 'Regulamento Geral, versão 32',
      resumo:
        'Regulamento Geral do SimPIAUÍ republicado com as retificações incorporadas até 23/12/2026.',
    },
  ],
};
