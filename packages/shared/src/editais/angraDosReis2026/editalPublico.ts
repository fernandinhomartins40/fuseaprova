/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/angra-dos-reis-rj-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Angra dos Reis-RJ (IDIB), conferido nos PDFs de dados/editais/angra-dos-reis-rj-2026/. */
export const EDITAL_PUBLICO_ANGRA_DOS_REIS: EditalPublico = {
  orgao: 'Prefeitura Municipal de Angra dos Reis',
  numero: 'Edital nº 01/2026',
  banca: 'IDIB',
  publicacao: '2026-11-18',
  regime: 'Estatutário, com adicional de periculosidade de 30% sobre o vencimento.',
  validade: '2 anos a partir da homologação, prorrogável uma vez por igual período',
  links: [
    {
      titulo: 'Página do concurso no IDIB',
      url: 'https://concurso.idib.org.br/',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-18',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2026-11-18',
      fim: '2027-01-05',
      texto: 'Inscrições (prorrogadas pela Retificação nº 02)',
    },
    {
      inicio: '2026-12-24',
      texto: 'Reabertura do pedido de isenção da taxa',
    },
    {
      inicio: '2027-01-04',
      texto: 'Resultado final dos pedidos de isenção',
    },
    {
      inicio: '2027-01-06',
      texto: 'Último dia para gerar e pagar o boleto',
    },
    {
      inicio: '2027-01-22',
      texto: 'Locais de prova',
    },
    {
      inicio: '2027-01-31',
      texto: 'Prova objetiva e redação (domingo)',
    },
    {
      inicio: '2027-02-01',
      texto: 'Gabarito preliminar',
    },
    {
      inicio: '2027-02-02',
      fim: '2027-02-03',
      texto: 'Recursos contra o gabarito',
    },
    {
      inicio: '2027-02-15',
      texto: 'Gabarito definitivo e resultado preliminar da prova objetiva',
    },
    {
      inicio: '2027-03-02',
      texto: 'Resultado definitivo da prova objetiva',
    },
    {
      inicio: '2027-03-16',
      texto: 'Resultado preliminar da redação',
    },
    {
      inicio: '2027-03-31',
      texto: 'Resultado definitivo da redação',
    },
  ],
  inscricoes: {
    inicio: '2026-11-18',
    fim: '2027-01-05',
  },
  cargos: [
    {
      codigo: '1300',
      nome: 'Guarda Civil Municipal',
      nivel: 'medio',
      salario: 'R$ 3.872,27',
      carga: '35h semanais',
      taxa: 'R$ 133,00',
      requisitos: [
        'Diploma ou certificado de ensino médio.',
        'CNH na categoria AB.',
        'Idade mínima de 18 anos completos.',
        'Altura mínima de 1,60 m para homens e 1,55 m para mulheres.',
        'Aprovação em concurso público.',
      ],
      vagas: '200 (120 AC + 20 PcD + 50 negros + 6 indígenas + 4 quilombolas) + 250 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 13h às 18h, junto com a redação. 60 questões com 5 alternativas.',
        },
        {
          nome: 'Redação',
          carater: 'eliminatório e classificatório',
          detalhe:
            '30 pontos, de 20 a 30 linhas, com mínimo de 50%. São corrigidas até 1.000 redações (5 por vaga).',
        },
        {
          nome: 'Inspeção de saúde',
          carater: 'eliminatório',
          detalhe: 'Exames de saúde, toxicológico e de altura.',
        },
        {
          nome: 'Teste de aptidão física (TAF)',
          carater: 'eliminatório',
          detalhe:
            'Homens: 6 barras fixas, 50 m em até 10 s, 2.400 m em 12 min e 25 m de natação em até 2 min. Mulheres: barra estática por 30 s, 50 m em até 12 s, 2.200 m em 12 min e 25 m de natação em até 2min20s.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Feita pelo IDIB (item 21 do edital).',
        },
        {
          nome: 'Investigação social',
          carater: 'eliminatório',
          detalhe: 'Feita pela Prefeitura (item 22 do edital).',
        },
        {
          nome: 'Curso de formação',
          carater: 'eliminatório e classificatório',
          detalhe: 'Pelo menos 524 horas, em tempo integral, com bolsa-auxílio.',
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
          valor: 1,
          total: 10,
        },
        {
          nome: 'Raciocínio Lógico-Matemático',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Noções de Direito Administrativo e Constitucional',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Noções de Informática',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2,
          total: 40,
        },
      ],
    },
  ],
  notaMinima:
    '50% do total de pontos da prova objetiva, com pelo menos 1 ponto em cada matéria de Conhecimentos Gerais e 2 pontos em Conhecimentos Específicos.',
  retificacoes: [
    {
      data: '2026-12-01',
      titulo: 'Retificação nº 01',
      resumo:
        'Passa a prova de 24/01 para 31/01/2027, muda a carga horária de 40 para 35 horas semanais e ajusta regras de caderno de prova, inspeção de saúde, tatuagens e posse.',
    },
    {
      data: '2026-12-22',
      titulo: 'Retificação nº 02',
      resumo:
        'Prorroga as inscrições até 05/01/2027, com pagamento até 06/01, e reabre o pedido de isenção em 24/12/2026.',
    },
  ],
};
