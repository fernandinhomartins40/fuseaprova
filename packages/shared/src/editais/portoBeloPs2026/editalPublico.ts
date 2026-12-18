/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/porto-belo-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Porto Belo-SC (FURB), conferido nos PDFs de dados/editais/porto-belo-2026/. */
export const EDITAL_PUBLICO_PORTO_BELO_PS: EditalPublico = {
  orgao: 'Prefeitura Municipal de Porto Belo (Secretaria Municipal de Educação)',
  numero: 'Processos Seletivos, Editais nº 002/2026/FMEDUCA e 003/2026/FMEDUCA',
  banca: 'FURB',
  publicacao: '2026-12-01',
  regime:
    'Contratação temporária por excepcional interesse público, só cadastro de reserva (item 1).',
  validade: '1 (um) ano, contado da homologação, prorrogável por igual período (item 1.2).',
  links: [
    {
      titulo: 'Página do Edital 002/2026 na FURB',
      url: 'https://concursos.furb.br/concurso/591-prefeitura-municipal-de-porto-belo-processo-seletivo-edital',
    },
    {
      titulo: 'Página do Edital 003/2026 na FURB',
      url: 'https://concursos.furb.br/concurso/590-prefeitura-municipal-de-porto-belo-processo-seletivo-edital',
    },
    {
      titulo: 'Edital nº 002/2026/FMEDUCA com errata',
      url: 'https://anexos-r2.selecao.net.br/uploads/342/concursos/591/anexos/55e7e47c-58d1-4ce2-9647-abd4e8f5e8ae.pdf',
    },
    {
      titulo: 'Errata nº 01 do Edital 002/2026',
      url: 'https://anexos-r2.selecao.net.br/uploads/342/concursos/591/anexos/c77f8caf-7047-47be-b0ed-ba4fc7f8b9b8.pdf',
    },
    {
      titulo: 'Edital nº 003/2026/FMEDUCA (Motorista de Transporte Escolar)',
      url: 'https://anexos-r2.selecao.net.br/uploads/342/concursos/590/anexos/a515f11e-fb13-4ce0-890b-8d3ddd340e96.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-05',
      fim: '2027-01-04',
      texto: 'Inscrições (e entrega da prova de títulos no Edital 002)',
    },
    {
      inicio: '2026-12-05',
      fim: '2026-12-09',
      texto: 'Solicitação de isenção da taxa de inscrição',
    },
    {
      inicio: '2026-12-15',
      texto: 'Resposta aos pedidos de isenção',
    },
    {
      inicio: '2027-01-05',
      texto: 'Último dia de pagamento da taxa de inscrição',
    },
    {
      inicio: '2027-01-11',
      texto: 'Homologação das inscrições e local da prova',
    },
    {
      inicio: '2027-01-17',
      texto: 'Prova objetiva',
    },
    {
      inicio: '2027-01-18',
      texto: 'Gabarito preliminar e cadernos de questões',
    },
    {
      inicio: '2027-02-12',
      texto: 'Resultado final do Edital 002 (Educação)',
    },
    {
      inicio: '2027-02-14',
      texto: 'Prova prática de Motorista de Transporte Escolar (Edital 003)',
    },
    {
      inicio: '2027-02-26',
      texto: 'Resultado final do Edital 003 (Motorista)',
    },
  ],
  inscricoes: {
    inicio: '2026-12-05',
    fim: '2027-01-04',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Auxiliar de Cozinha',
      nivel: 'fundamental',
      salario: 'R$ 2.302,96',
      carga: '40h',
      taxa: 'R$ 70,00',
      requisitos: ['Ser alfabetizado.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '2',
      nome: 'Guarda Patrimonial',
      nivel: 'fundamental',
      salario: 'R$ 2.302,96',
      carga: '40h',
      taxa: 'R$ 70,00',
      requisitos: ['Ser alfabetizado.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '3',
      nome: 'Servente',
      nivel: 'fundamental',
      salario: 'R$ 2.407,64',
      carga: '40h',
      taxa: 'R$ 70,00',
      requisitos: ['Ser alfabetizado.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '4',
      nome: 'Cozinheiro Escolar',
      nivel: 'fundamental',
      salario: 'R$ 2.826,36',
      carga: '40h',
      taxa: 'R$ 70,00',
      requisitos: ['Ensino Fundamental nos Anos Iniciais.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '5',
      nome: 'Auxiliar de Sala',
      nivel: 'medio',
      salario: 'R$ 2.983,38',
      carga: '40h',
      taxa: 'R$ 120,00',
      requisitos: ['Ensino Médio completo.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '6',
      nome: 'Coordenador Pedagógico',
      nivel: 'superior',
      salario: 'R$ 3.716,14',
      carga: '40h',
      taxa: 'R$ 150,00',
      requisitos: ['Nível Superior em Pedagogia.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Assuntos Relacionados à Educação',
          questoes: 5,
          valor: 0.5,
          total: 2.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.6,
          total: 3.0,
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Fonoaudiólogo(a)',
      nivel: 'superior',
      salario: 'R$ 3.873,16',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: [
        'Nível Superior em Fonoaudiologia e registro no órgão fiscalizador do exercício profissional.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Assuntos Relacionados à Educação',
          questoes: 5,
          valor: 0.5,
          total: 2.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.6,
          total: 3.0,
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Nutricionista',
      nivel: 'superior',
      salario: 'R$ 7.746,32',
      carga: '40h',
      taxa: 'R$ 150,00',
      requisitos: [
        'Nível Superior em Nutrição e registro no órgão fiscalizador do exercício profissional.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Assuntos Relacionados à Educação',
          questoes: 5,
          valor: 0.5,
          total: 2.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.6,
          total: 3.0,
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Orientador Educacional',
      nivel: 'superior',
      salario: 'R$ 3.971,85',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Pedagogia com Habilitação e/ou Pós-Graduação na Área de atuação.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Assuntos Relacionados à Educação',
          questoes: 5,
          valor: 0.5,
          total: 2.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.6,
          total: 3.0,
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Professor de Artes',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em Arte/Pedagogia com Especialização em Arte.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Professor de Ciências',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura em Biologia/ Ciências.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Professor de Cultura Religiosa',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura Plena Pedagogia com cursos na área ou Licenciatura em Cultura Religiosa ou Licenciatura em Filosofia.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Professor de Direito',
      nivel: 'superior',
      salario: 'R$ 3.668,25',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Nível Superior em Direito.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Professor de Educação Física',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em Educação Física.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Professor de Educação Infantil',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena Pedagogia.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Professor de Ensino Fundamental',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena Pedagogia.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Professor de Ensino Fundamental – Inclusão – Nível II',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura Plena Pedagogia e/ou Educação Especial e Pós-Graduação em Educação Especial e/ou Inclusiva.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Professor de Geografia',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em Geografia.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Professor de História',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em História.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Professor de Inclusão com habilitação em Libras e Braile',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Graduação na área de educação com certificação mínima de 240 horas em Libras.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Professor de Informática',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura Plena Pedagogia com cursos na área de informática educativa ou Licenciatura em Informática.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Professor de Inglês',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em Letras, com habilitação em língua Inglesa.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Professor de Língua Espanhola',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em Letras, com habilitação em língua Espanhola.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Professor de Língua Portuguesa',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em Língua Portuguesa.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Professor de Matemática',
      nivel: 'superior',
      salario: 'R$ 2.821,61',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura Plena em Matemática.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Professor de Psicologia',
      nivel: 'superior',
      salario: 'R$ 3.668,25',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Nível Superior em Psicologia.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Psicopedagogo',
      nivel: 'superior',
      salario: 'R$ 3.873,16',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: [
        'Superior em Psicopedagogia ou superior em Pedagogia ou em Psicologia, com Pós-Graduação na área de Psicopedagogia.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Assuntos Relacionados à Educação',
          questoes: 5,
          valor: 0.5,
          total: 2.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.6,
          total: 3.0,
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Supervisor Escolar',
      nivel: 'superior',
      salario: 'R$ 3.971,85',
      carga: '20h',
      taxa: 'R$ 150,00',
      requisitos: ['Licenciatura em Pedagogia com Habilitação e/ou Pós-Graduação na área.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'facultativo e classificatório',
          detalhe: 'Até 1,00 ponto somado à nota da objetiva (item 7).',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.3,
          total: 1.5,
        },
        {
          nome: 'Assuntos Relacionados à Educação',
          questoes: 5,
          valor: 0.5,
          total: 2.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.6,
          total: 3.0,
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Motorista de Transporte Escolar',
      nivel: 'fundamental',
      salario: 'R$ 2.826,36',
      carga: '40h',
      taxa: 'R$ 70,00',
      requisitos: [
        'Ensino Fundamental completo e idade superior a 21 anos; ser habilitado na categoria D; não ter cometido mais de uma infração gravíssima nos 12 últimos meses; e ser aprovado em curso especializado, nos termos da regulamentação do CONTRAN (Edital 003/2026, item 2.2).',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Direção; convocados 18 da ampla concorrência e 2 PcD; nota final = (objetiva + prática) / 2 (Edital 003/2026).',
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
          questoes: 5,
          valor: 0.4,
          total: 2.0,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.4,
          total: 2.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.4,
          total: 2.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.8,
          total: 4.0,
        },
      ],
    },
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 5,
          valor: 0.4,
          total: 2.0,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 5,
          valor: 0.4,
          total: 2.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 0.4,
          total: 2.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 5,
          valor: 0.8,
          total: 4.0,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 3,
          valor: 0.4,
          total: 1.2,
        },
        {
          nome: 'Raciocínio Lógico e Matemático',
          questoes: 3,
          valor: 0.4,
          total: 1.2,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 3,
          valor: 0.4,
          total: 1.2,
        },
        {
          nome: 'Assuntos Relacionados à Educação',
          questoes: 6,
          valor: 0.4,
          total: 2.4,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 0.4,
          total: 4.0,
        },
      ],
    },
  ],
  notaMinima:
    'Nota igual ou superior a 5,00 na prova objetiva, numa escala de 0 a 10 (item 8.3.1 do Edital 002; 7.3.1 do Edital 003). Questões com 5 alternativas.',
  retificacoes: [
    {
      data: '2026-12-04',
      titulo: 'Respostas às impugnações dos Editais 002 e 003',
      resumo:
        'Todas as impugnações indeferidas (isenção de taxa, salário de Coordenador Pedagógico, reserva de vagas); o edital não mudou.',
      url: 'https://anexos-r2.selecao.net.br/uploads/342/concursos/591/anexos/a930f811-7128-4dca-94e1-eb0ecd33a74a.pdf',
    },
    {
      data: '2026-12-11',
      titulo: 'Errata nº 01 do Edital 002/2026',
      resumo:
        'Requisito de Professor de Informática passa a "Licenciatura Plena Pedagogia com cursos na área de informática educativa ou Licenciatura em Informática".',
      url: 'https://anexos-r2.selecao.net.br/uploads/342/concursos/591/anexos/c77f8caf-7047-47be-b0ed-ba4fc7f8b9b8.pdf',
    },
  ],
};
