/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jose-do-divino-mg-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de São José do Divino-MG (IDEAP), conferido nos PDFs de dados/editais/sao-jose-do-divino-mg-2026/. */
export const EDITAL_PUBLICO_SAO_JOSE_DO_DIVINO: EditalPublico = {
  orgao: 'Prefeitura Municipal de São José do Divino',
  numero: 'Concurso Público nº 01/2026',
  banca: 'IDEAP',
  publicacao: '2026-11-03',
  regime: 'Estatutário.',
  validade: '2 (dois) anos, contados da homologação, prorrogável por igual período.',
  links: [
    {
      titulo: 'Página do concurso na Prefeitura',
      url: 'https://www.saojosedodivino.mg.gov.br/noticias/concurso-publico-no0012026',
    },
    {
      titulo: 'Edital nº 01/2026 no Diário Oficial do Município',
      url: 'https://digitaliza-institucional.s3.us-east-2.amazonaws.com/municipio-de-sao-jose-do-divino/diario/Final%20-%20bSXKLM0CEJ.pdf',
    },
    {
      titulo: 'Site da banca, para a inscrição',
      url: 'https://www.institutoideap.org.br',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-03',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2027-01-11',
      fim: '2027-02-10',
      texto: 'Inscrições, pela internet ou na Prefeitura',
    },
    {
      inicio: '2027-01-11',
      fim: '2027-01-15',
      texto: 'Pedido de isenção da taxa',
    },
    {
      inicio: '2027-02-05',
      texto: 'Resultado final dos pedidos de isenção',
    },
    {
      inicio: '2027-02-11',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-02-23',
      texto: 'Lista de inscritos',
    },
    {
      inicio: '2027-03-09',
      texto: 'Local e horário da prova',
    },
    {
      inicio: '2027-03-14',
      texto: 'Prova objetiva',
    },
    {
      inicio: '2027-03-15',
      texto: 'Gabarito',
    },
    {
      inicio: '2027-03-16',
      fim: '2027-03-18',
      texto: 'Recursos do gabarito',
    },
    {
      inicio: '2027-04-05',
      fim: '2027-04-09',
      texto: 'Entrega dos títulos',
    },
    {
      inicio: '2027-04-06',
      texto: 'Gabarito oficial e resultado provisório',
    },
    {
      inicio: '2027-04-13',
      texto: 'Convocação de Motorista para a prova prática',
    },
    {
      inicio: '2027-04-18',
      texto: 'Prova prática de Motorista',
    },
    {
      inicio: '2027-04-20',
      texto: 'Resultado geral',
    },
    {
      inicio: '2027-04-30',
      texto: 'Resultado final',
    },
  ],
  inscricoes: {
    inicio: '2027-01-11',
    fim: '2027-02-10',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente Administrativo',
      nivel: 'medio',
      salario: 'R$ 2.132,53',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio + Conhecimento Básico de Informática.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Agente Comunitário de Saúde',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Médio Completo; Residir na área da Comunidade em que atuar, desde a data da publicação do edital; Curso introdutório de formação inicial e continuada de Agente Comunitário de Saúde (ACS), concluído, com aproveitamento.',
      ],
      vagas:
        '04 (1 na microárea 04, do Bairro Industrial, e 1 em cada microárea rural: 06, 09 e 10)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Agente de Combate a Endemias',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '02',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Almoxarife',
      nivel: 'medio',
      salario: 'R$ 1.993,02',
      carga: '44h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio + Conhecimento Básico de Informática.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Assistente Social da Educação',
      nivel: 'superior',
      salario: 'R$ 2.281,81',
      carga: '30h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Serviço Social + Registro no Conselho de Classe.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Auxiliar Administrativo',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Auxiliar de Laboratório',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Médio + Curso de Qualificação ou Capacitação em Auxiliar de Laboratório, Rotinas de Laboratório ou área correlata.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Auxiliar de Serviços Gerais / Agente de Limpeza Urbana / Agente Operacional / Oficial de Serviços',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '44h semanais',
      taxa: 'R$ 50,00',
      requisitos: ['Alfabetizado.'],
      vagas: '10 (9 ampla, 1 PcD)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 20,
          valor: 3,
          total: 60,
        },
        {
          nome: 'Matemática',
          questoes: 20,
          valor: 2,
          total: 40,
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Eletricista',
      nivel: 'medio',
      salario: 'R$ 2.132,53',
      carga: '44h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio Completo + Certificado.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Enfermeiro Plantonista',
      nivel: 'superior',
      salario: 'R$ 2.795,32',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Enfermagem + Registro no COREN.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Engenheiro Civil',
      nivel: 'superior',
      salario: 'R$ 3.200,36',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior Engenharia Civil + Registro no CREA.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Fiscal Sanitário',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: [
        'Ensino Médio Completo + Curso Específico na área com carga horária mínima de 100 horas.',
      ],
      vagas: '03',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Fisioterapeuta I',
      nivel: 'superior',
      salario: 'R$ 3.200,36',
      carga: '30h semanais',
      taxa: 'R$ 100,00',
      requisitos: [
        'Curso Superior Fisioterapia + Pós-Graduação ou Pós-Graduando em Saúde Pública + Registro no Conselho de Classe.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Gari',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '44h semanais',
      taxa: 'R$ 50,00',
      requisitos: ['Alfabetizado.'],
      vagas: '05',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 20,
          valor: 3,
          total: 60,
        },
        {
          nome: 'Matemática',
          questoes: 20,
          valor: 2,
          total: 40,
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Médico Veterinário',
      nivel: 'superior',
      salario: 'R$ 2.612,45',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Medicina Veterinária + Registro no CRMV.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Monitor de Biblioteca',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Monitor Educacional',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio Completo.'],
      vagas: '05 (4 ampla, 1 PcD)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Motorista',
      nivel: 'fundamental',
      salario: 'R$ 1.862,64',
      carga: '44h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental Completo + Carteira Nacional de Habilitação – CNH - Categoria “D” + Prova Prática.',
      ],
      vagas: '03',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório',
          detalhe:
            '18/04/2027, para os convocados em 13/04/2027. O resultado é apto ou inapto e não soma pontos.',
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Odontólogo',
      nivel: 'superior',
      salario: 'R$ 3.200,36',
      carga: '40h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Odontologia + Registro no Conselho de Classe.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Operador de Máquinas Leves',
      nivel: 'fundamental',
      salario: 'R$ 1.993,02',
      carga: '44h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental Completo + Curso de Capacitação para Operação de Máquinas Automotrizes ou Autopropelidas, compatível com as atribuições do cargo + Carteira Nacional de Habilitação CNH - Categoria “C”.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Operador de Máquinas Pesadas',
      nivel: 'fundamental',
      salario: 'R$ 2.441,54',
      carga: '44h semanais',
      taxa: 'R$ 60,00',
      requisitos: [
        'Ensino Fundamental Completo + Curso de Capacitação para Operação de Máquinas Automotrizes ou Autopropelidas, compatível com as atribuições do cargo + Carteira Nacional de Habilitação CNH - Categoria “C”.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Professor',
      nivel: 'superior',
      salario: 'R$ 3.206,64',
      carga: '25h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Normal Superior / Pedagogia / Magistério.'],
      vagas: '10 (9 ampla, 1 PcD)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos (Didático-Pedagógicos)',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Professor de Educação Física',
      nivel: 'superior',
      salario: 'R$ 3.206,64',
      carga: '25h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Educação Física.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos (Didático-Pedagógicos)',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Professor de Inglês',
      nivel: 'superior',
      salario: 'R$ 3.206,64',
      carga: '25h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Letras/Inglês.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos (Didático-Pedagógicos)',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Psicólogo',
      nivel: 'superior',
      salario: 'R$ 2.990,99',
      carga: '30h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Psicologia + Registro no CRP.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Psicólogo da Educação',
      nivel: 'superior',
      salario: 'R$ 2.990,99',
      carga: '30h semanais',
      taxa: 'R$ 100,00',
      requisitos: ['Curso Superior em Psicologia + Registro no CRP.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem passar na objetiva: pós-graduação 2 pontos cada (até 2), mestrado 3 (até 2) e doutorado 4 (1). Entrega de 05 a 09/04/2027, por Sedex ou na Prefeitura.',
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Técnico em Informática',
      nivel: 'tecnico',
      salario: 'R$ 1.993,02',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino Médio Completo + Curso Técnico.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Técnico em Enfermagem',
      nivel: 'tecnico',
      salario: 'R$ 1.621,00',
      carga: '40h semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Curso de Técnico em Enfermagem + Registro no COREN.'],
      vagas: '02',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'SUS e Saúde Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Vigilante',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '44h semanais',
      taxa: 'R$ 50,00',
      requisitos: ['Alfabetizado.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027. 40 questões com 4 alternativas, em até 3 horas. Para passar: 60 dos 100 pontos, sem zerar nenhuma das matérias.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 20,
          valor: 3,
          total: 60,
        },
        {
          nome: 'Matemática',
          questoes: 20,
          valor: 2,
          total: 40,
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
          valor: 1.5,
          total: 30.0,
        },
        {
          nome: 'Matemática',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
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
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      nivel: 'tecnico',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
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
          valor: 5,
          total: 50,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 3,
          total: 30,
        },
        {
          nome: 'Noções de Informática',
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
          valor: 5,
          total: 50,
        },
      ],
    },
  ],
  notaMinima: '60 dos 100 pontos da prova objetiva, sem zerar nenhuma das matérias.',
  retificacoes: [],
};
