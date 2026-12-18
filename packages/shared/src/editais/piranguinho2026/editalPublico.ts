/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/piranguinho-mg-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Piranguinho-MG (Gama), conferido nos PDFs de dados/editais/piranguinho-mg-2026/. */
export const EDITAL_PUBLICO_PIRANGUINHO: EditalPublico = {
  orgao: 'Prefeitura Municipal de Piranguinho',
  numero: 'Processo Seletivo Público nº 001/2026, Edital de Abertura nº 002/2026',
  banca: 'Gama',
  publicacao: '2026-07-21',
  regime:
    'Estatutário (Lei Complementar Municipal nº 27/2019 e Lei Municipal nº 1.408/2017), conforme a retificação.',
  validade: '2 (dois) anos, prorrogável uma única vez por igual período (item 17.7).',
  links: [
    {
      titulo: 'Página do processo seletivo na Gama Consultoria',
      url: 'https://gama.selecao.net.br/informacoes/42/',
    },
    {
      titulo: 'Edital nº 002/2026 consolidado com a retificação',
      url: 'https://anexos-r2.selecao.net.br/uploads/602/concursos/42/anexos/597de351-88a8-4f26-9722-a58876ab43d1.pdf',
    },
    {
      titulo: 'Edital nº 002/2026 republicado',
      url: 'https://anexos-r2.selecao.net.br/uploads/602/concursos/42/anexos/e221ae71-f706-422e-bff9-1ae38f6071b6.pdf',
    },
    {
      titulo: 'Edital nº 003/2026 (suspensão)',
      url: 'https://anexos-r2.selecao.net.br/uploads/602/concursos/42/anexos/91bb3ac5-fe2b-44b2-9073-13db2e82c544.pdf',
    },
    {
      titulo: 'Edital nº 004/2026 (retificação)',
      url: 'https://anexos-r2.selecao.net.br/uploads/602/concursos/42/anexos/3010b2f5-6817-42c3-bd79-8a9f2ce8b0da.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-07-21',
      texto: 'Publicação do Edital de Abertura nº 002/2026',
    },
    {
      inicio: '2026-09-22',
      texto: 'Inscrições originais',
      fim: '2026-10-23',
    },
    {
      inicio: '2026-10-23',
      texto: 'Edital nº 003/2026: suspensão temporária',
    },
    {
      inicio: '2026-11-05',
      texto: 'Publicação da retificação',
    },
    {
      inicio: '2026-11-09',
      texto: 'Impugnações às alterações',
      fim: '2026-11-15',
    },
    {
      inicio: '2026-11-20',
      texto: 'Respostas às impugnações',
    },
    {
      inicio: '2027-01-18',
      texto: 'Reabertura das inscrições e entrega de títulos',
      fim: '2027-02-19',
    },
    {
      inicio: '2027-01-18',
      texto: 'Período de solicitação de isenção da taxa de inscrição',
      fim: '2027-01-22',
    },
    {
      inicio: '2027-01-26',
      texto: 'Resultado das isenções',
    },
    {
      inicio: '2027-01-27',
      texto: 'Recurso contra o indeferimento da isenção',
      fim: '2027-01-29',
    },
    {
      inicio: '2027-02-02',
      texto: 'Resposta dos recursos das isenções',
    },
    {
      inicio: '2027-02-24',
      texto: 'Divulgação preliminar das inscrições, condição especial e PcD',
    },
    {
      inicio: '2027-02-25',
      texto: 'Recursos contra o resultado preliminar das inscrições',
      fim: '2027-03-01',
    },
    {
      inicio: '2027-03-03',
      texto: 'Respostas aos recursos das inscrições',
    },
    {
      inicio: '2027-03-04',
      texto: 'Homologação das inscrições',
    },
    {
      inicio: '2027-03-05',
      texto: 'Divulgação dos locais da prova objetiva',
    },
    {
      inicio: '2027-03-14',
      texto: 'Realização da prova objetiva',
    },
    {
      inicio: '2027-03-15',
      texto: 'Gabarito preliminar da prova objetiva',
    },
    {
      inicio: '2027-03-16',
      texto: 'Recursos contra o gabarito preliminar',
      fim: '2027-03-18',
    },
    {
      inicio: '2027-03-23',
      texto: 'Gabarito oficial e resultados preliminares da objetiva e dos títulos',
    },
    {
      inicio: '2027-03-29',
      texto: 'Recursos contra os resultados preliminares',
      fim: '2027-03-31',
    },
    {
      inicio: '2027-04-05',
      texto: 'Respostas aos recursos, resultado final e homologação',
    },
  ],
  inscricoes: {
    inicio: '2027-01-18',
    fim: '2027-02-19',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente Epidemiológico',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40 horas semanais',
      taxa: 'R$ 50,00',
      requisitos: ['Ensino Médio'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos: cursos na área da saúde, introdutório e experiência como ACS ou ACE (item 8.4).',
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
          valor: 4.0,
          total: 40.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 10,
          valor: 3.0,
          total: 30.0,
        },
        {
          nome: 'Matemática',
          questoes: 10,
          valor: 3.0,
          total: 30.0,
        },
      ],
    },
  ],
  notaMinima: 'Mínimo de 30% da pontuação total da prova objetiva (100 pontos).',
  retificacoes: [
    {
      data: '2026-10-23',
      titulo: 'Edital nº 003/2026 (suspensão)',
      resumo:
        'Suspende o processo por 10 dias, após apontamentos do TCE-MG sobre regime jurídico, atribuições e isenção da taxa.',
      url: 'https://anexos-r2.selecao.net.br/uploads/602/concursos/42/anexos/91bb3ac5-fe2b-44b2-9073-13db2e82c544.pdf',
    },
    {
      data: '2026-11-03',
      titulo: 'Edital nº 004/2026 (retificação)',
      resumo:
        'Cargo passa a se chamar Agente Epidemiológico (era Agente de Combate às Endemias), regime estatutário, nova regra de isenção pelo CadÚnico, novas atribuições e cronograma: inscrições reabertas de 18/01 a 19/02/2027 e prova em 14/03/2027. Inscrições já feitas continuam válidas.',
      url: 'https://anexos-r2.selecao.net.br/uploads/602/concursos/42/anexos/3010b2f5-6817-42c3-bd79-8a9f2ce8b0da.pdf',
    },
  ],
};
