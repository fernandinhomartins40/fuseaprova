/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sao-goncalo-rj-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de São Gonçalo-RJ (Selecon), conferido nos PDFs de dados/editais/sao-goncalo-rj-2026/. */
export const EDITAL_PUBLICO_SAO_GONCALO: EditalPublico = {
  orgao: 'Prefeitura Municipal de São Gonçalo',
  numero: 'Concurso Público, Edital nº 001/PMSG/2026 (Guarda Municipal)',
  banca: 'Selecon',
  publicacao: '2026-09-23',
  regime: 'Estatutário (Lei Municipal nº 1.416/2022, Estatuto dos Servidores).',
  validade: '2 (dois) anos, prorrogável uma vez por igual período (item 1.3).',
  links: [
    {
      titulo: 'Página do concurso no Instituto Selecon',
      url: 'https://selecon.selecao.net.br/informacoes/73/',
    },
    {
      titulo: 'Edital nº 001/PMSG/2026 consolidado até a Retificação nº 04',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/791ca49f-60a9-4932-86fb-0f4bfd51556c.pdf',
    },
    {
      titulo: 'Retificação nº 01',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/ff5e8c94-b89a-400d-9f73-f9ccda831586.pdf',
    },
    {
      titulo: 'Retificação nº 02 (Diário Oficial)',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/bfc807ca-ab56-409c-a1eb-f2998bb6d694.pdf',
    },
    {
      titulo: 'Retificação nº 03',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/1ca5aa3b-a83f-43a6-8c08-e886b4f8895f.pdf',
    },
    {
      titulo: 'Retificação nº 04',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/a9eba4dd-5369-420e-9a6b-dda2a5e30b98.pdf',
    },
    {
      titulo: 'Comunicado de 23/11/2026: suspensão do cronograma',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/d505c817-09c1-46a2-90e2-9af71117eaaa.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-09-23',
      texto: 'Divulgação do Edital',
    },
    {
      inicio: '2026-09-24',
      texto: 'Impugnação do Edital',
      fim: '2026-09-25',
    },
    {
      inicio: '2026-09-28',
      texto: 'Período de inscrições (prorrogado pela Retificação nº 04)',
      fim: '2026-12-23',
    },
    {
      inicio: '2026-10-19',
      texto: 'Novo período para pedido de isenção da taxa',
      fim: '2026-10-20',
    },
    {
      inicio: '2026-11-23',
      texto:
        'Cronograma suspenso por decisão judicial (Ação Civil Pública nº 3040954-15.2026.8.19.0004); novas datas a divulgar',
    },
    {
      inicio: '2026-12-18',
      texto:
        'Retificação nº 04: todas as etapas depois das inscrições, inclusive a Prova Objetiva (antes em 24/01/2027), ficam suspensas até nova decisão judicial',
    },
    {
      inicio: '2026-12-28',
      texto: 'Vencimento do boleto e último dia para pagamento',
    },
  ],
  inscricoes: {
    inicio: '2026-09-28',
    fim: '2026-12-23',
  },
  aviso: {
    titulo: 'Prova suspensa pela Justiça',
    texto:
      'A prova objetiva, que seria em 24/01/2027, está suspensa por decisão judicial (Ação Civil Pública nº 3040954-15.2026.8.19.0004), e ainda não há nova data. O concurso não foi cancelado, e as inscrições já feitas continuam válidas. O novo cronograma sairá no site da banca.',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Guarda Municipal Nível II',
      nivel: 'medio',
      salario: 'R$ 3.172,96 (R$ 1.586,48 durante o Curso de Formação)',
      carga: '40 horas semanais (expediente) ou até 200 horas mensais (plantão)',
      taxa: 'R$ 95,18',
      requisitos: [
        'Ensino Médio completo e Carteira Nacional de Habilitação, idade entre 18 e 35 anos (Anexo I e item 2.1).',
      ],
      vagas: '100 (95 AC + 5 PcD) + 500 CR',
      fases: [
        {
          nome: 'Prova de Capacidade Física e Exame Antropométrico',
          carater: 'eliminatório',
        },
        {
          nome: 'Avaliação Médica',
          carater: 'eliminatório',
        },
        {
          nome: 'Avaliação Psicológica',
          carater: 'eliminatório',
        },
        {
          nome: 'Pesquisa Social',
          carater: 'eliminatório',
        },
        {
          nome: 'Curso de Formação',
          carater: 'eliminatório',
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
          questoes: 15,
          valor: 1.0,
          total: 15.0,
        },
        {
          nome: 'Noções de Direito',
          questoes: 20,
          valor: 1.0,
          total: 20.0,
        },
        {
          nome: 'Legislação Extravagante',
          questoes: 15,
          valor: 1.0,
          total: 15.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2.0,
          total: 40.0,
        },
        {
          nome: 'Informática',
          questoes: 10,
          valor: 1.0,
          total: 10.0,
        },
      ],
    },
  ],
  notaMinima:
    'Mínimo de 50 dos 100 pontos da Prova Objetiva e nota diferente de zero em todas as disciplinas (item 9.6).',
  retificacoes: [
    {
      data: '2026-09-24',
      titulo: 'Retificação nº 01',
      resumo:
        'Novo endereço do posto de atendimento presencial, em São Gonçalo, e ajuste no cronograma.',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/ff5e8c94-b89a-400d-9f73-f9ccda831586.pdf',
    },
    {
      data: '2026-10-15',
      titulo: 'Retificação nº 02',
      resumo:
        'Idade máxima de 35 anos, 11 meses e 29 dias aferida no primeiro dia de inscrição; novo período de isenção; acessibilidade na PCF para PcD; resultado da avaliação psicológica como apto ou inapto.',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/bfc807ca-ab56-409c-a1eb-f2998bb6d694.pdf',
    },
    {
      data: '2026-11-16',
      titulo: 'Retificação nº 03',
      resumo: 'Inscrições prorrogadas até 15/12/2026 (boleto até 16/12) e cronograma ajustado.',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/1ca5aa3b-a83f-43a6-8c08-e886b4f8895f.pdf',
    },
    {
      data: '2026-11-23',
      titulo: 'Comunicado: cronograma suspenso',
      resumo:
        'Por decisão judicial (Ação Civil Pública nº 3040954-15.2026.8.19.0004), o cronograma está suspenso e as inscrições serão prorrogadas por 30 dias a partir da publicação da decisão. O concurso não foi cancelado; as novas datas, inclusive a da prova (antes 24/01/2027), ainda serão divulgadas.',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/d505c817-09c1-46a2-90e2-9af71117eaaa.pdf',
    },
    {
      data: '2026-12-18',
      titulo: 'Retificação nº 04: prova suspensa',
      resumo:
        'Inscrições até 23/12/2026 (boleto até 28/12); as já feitas continuam válidas. Por decisão judicial, ficam suspensas todas as etapas depois das inscrições, inclusive a Prova Objetiva de 24/01/2027. O novo cronograma ainda será divulgado.',
      url: 'https://anexos-r2.selecao.net.br/uploads/746/concursos/73/anexos/a9eba4dd-5369-420e-9a6b-dda2a5e30b98.pdf',
    },
  ],
};
