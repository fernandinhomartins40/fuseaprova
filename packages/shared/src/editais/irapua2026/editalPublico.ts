/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/irapua-sp-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Irapuã-SP (INDEPAC), conferido nos PDFs de dados/editais/irapua-sp-2026/. */
export const EDITAL_PUBLICO_IRAPUA: EditalPublico = {
  orgao: 'Prefeitura Municipal de Irapuã',
  numero: 'Processo Seletivo, Edital nº 01/2026',
  banca: 'INDEPAC',
  publicacao: '2026-12-10',
  regime: 'Contratação temporária (art. 232 da Lei nº 946/1992 e LC nº 005/2010; item 1.1).',
  validade: '1 (um) ano, prorrogável por igual período (item 1.1).',
  links: [
    {
      titulo: 'Página do processo seletivo no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/129/',
    },
    {
      titulo: 'Edital de Abertura nº 01/2026',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/129/anexos/f22bfcc8-fdc2-48fb-90cf-ec78113efabb.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-14',
      fim: '2026-12-16',
      texto: 'Solicitação de isenção da taxa de inscrição',
    },
    {
      inicio: '2026-12-14',
      fim: '2027-01-03',
      texto: 'Inscrições pela internet',
    },
    {
      inicio: '2026-12-14',
      fim: '2027-01-05',
      texto: 'Envio dos títulos (funções de Professor)',
    },
    {
      inicio: '2026-12-21',
      texto: 'Resultado das solicitações de isenção',
    },
    {
      inicio: '2027-01-04',
      texto: 'Vencimento do boleto da taxa de inscrição',
    },
    {
      inicio: '2027-01-08',
      texto: 'Consulta do local e horário da prova',
    },
    {
      inicio: '2027-01-17',
      texto: 'Prova objetiva',
      provavel: true,
    },
  ],
  inscricoes: {
    inicio: '2026-12-14',
    fim: '2027-01-03',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Monitor de Transporte Escolar',
      nivel: 'fundamental',
      salario: 'R$ 1.621,00',
      carga: '40 horas semanais',
      taxa: 'R$ 40,00',
      requisitos: ['Ensino fundamental completo e conhecimento em Informática'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '2',
      nome: 'Educador(a) Social/visitador - Serviço no Domicílio / CRAS',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40 horas semanais',
      taxa: 'R$ 55,00',
      requisitos: ['Ensino médio completo.'],
      vagas: '02 + CR',
      fases: [],
    },
    {
      codigo: '3',
      nome: 'Monitor de Informática',
      nivel: 'medio',
      salario: 'R$ 1.621,00',
      carga: '40 horas semanais',
      taxa: 'R$ 55,00',
      requisitos: ['Ensino médio completo e conhecimento em Informática.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '4',
      nome: 'Professor de Educação Básica I - Educação Infantil/Ensino Fundamental',
      nivel: 'superior',
      salario: 'R$ 18,63 por hora-aula + complementação do piso salarial',
      carga: 'Hora/Aula',
      taxa: 'R$ 70,00',
      requisitos: [
        'Licenciatura Plena em Pedagogia ou Curso Normal Superior, com habilitação para atuação na Educação Infantil e/ou nos anos iniciais do Ensino Fundamental, reconhecido pelo órgão competente. Admite-se como formação mínima, o Curso Normal (Nível Médio) com habilitação em Educação Infantil (até 2010).',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Só para os habilitados na objetiva (cap. 9).',
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Professor de Educação Básica II – Artes',
      nivel: 'superior',
      salario: 'R$ 18,63 por hora-aula + complementação do piso salarial',
      carga: 'Hora/Aula',
      taxa: 'R$ 70,00',
      requisitos: ['Licenciatura de Graduação Plena, com habilitação específica em Artes.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Só para os habilitados na objetiva (cap. 9).',
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Professor de Educação Básica II - Ciências',
      nivel: 'superior',
      salario: 'R$ 18,63 por hora-aula + complementação do piso salarial',
      carga: 'Hora/Aula',
      taxa: 'R$ 70,00',
      requisitos: ['Licenciatura de Graduação Plena com habilitação específica na área.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Só para os habilitados na objetiva (cap. 9).',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Professor de Educação Básica II - Educação Física',
      nivel: 'superior',
      salario: 'R$ 18,63 por hora-aula + complementação do piso salarial',
      carga: 'Hora/Aula',
      taxa: 'R$ 70,00',
      requisitos: [
        'Curso superior de licenciatura plena em Educação Física e registro no Conselho de Classe.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Só para os habilitados na objetiva (cap. 9).',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Professor de Educação Básica II - Inglês',
      nivel: 'superior',
      salario: 'R$ 18,63 por hora-aula + complementação do piso salarial',
      carga: 'Hora/Aula',
      taxa: 'R$ 70,00',
      requisitos: [
        'Curso superior de licenciatura plena em Letras, com habilitação específica em Inglês.',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Só para os habilitados na objetiva (cap. 9).',
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Técnico(a) de Referência do Serviço de Proteção Social Básica no Domicílio / CRAS',
      nivel: 'superior',
      salario: 'R$ 2.299,00',
      carga: '40 horas semanais',
      taxa: 'R$ 70,00',
      requisitos: [
        'Curso superior completo (preferencialmente Serviço Social ou Psicologia), com registro profissional no Conselho de Classe, quando exigível.',
      ],
      vagas: 'CR',
      fases: [],
    },
  ],
  provas: [
    {
      nivel: 'fundamental',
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
    'Nota igual ou superior a 30 na prova objetiva, numa escala de 0 a 100 (item 8.3). Questões com 4 alternativas.',
  retificacoes: [],
};
