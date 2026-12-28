/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campinas-sp-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Campinas-SP (Vunesp), conferido nos PDFs de dados/editais/campinas-sp-2026/. */
export const EDITAL_PUBLICO_CAMPINAS: EditalPublico = {
  orgao: 'Prefeitura Municipal de Campinas',
  numero: 'Concurso Público, Edital nº 02/2026 (Guarda Municipal)',
  banca: 'Vunesp',
  publicacao: '2026-11-11',
  regime: 'Estatutário.',
  validade:
    '2 (dois) anos, contados da publicação da homologação, prorrogável uma vez por igual período.',
  links: [
    {
      titulo: 'Página do concurso na Vunesp',
      url: 'https://www.vunesp.com.br/PCAM2602',
    },
    {
      titulo: 'Edital nº 02/2026 no Diário Oficial de 11/11/2026 (PDF, a partir da página 49)',
      url: 'https://portal-adm.campinas.sp.gov.br/sites/default/files/publicacoes-dom/dom/2090561516651115166520905611.pdf',
    },
    {
      titulo: 'Concursos da Prefeitura de Campinas',
      url: 'https://campinas.sp.gov.br/sites/concursos/pagina-principal',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-11',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2026-11-25',
      fim: '2027-01-08',
      texto: 'Inscrições (das 10h de 25/11 às 23h59 de 08/01)',
    },
    {
      inicio: '2026-11-25',
      fim: '2026-12-02',
      texto: 'Pedido de isenção da taxa (CadÚnico e Redome)',
    },
    {
      inicio: '2027-01-11',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-02-10',
      texto: 'Lista de inscritos',
    },
    {
      inicio: '2027-03-15',
      texto: 'Convocação para a prova objetiva',
    },
    {
      inicio: '2027-03-21',
      texto: 'Prova objetiva',
    },
    {
      inicio: '2027-03-23',
      texto: 'Gabarito preliminar',
    },
    {
      inicio: '2027-04-22',
      texto: 'Resultado preliminar da prova objetiva',
    },
    {
      inicio: '2027-06-05',
      fim: '2027-06-06',
      texto: 'Exame antropométrico e TAF',
    },
  ],
  inscricoes: {
    inicio: '2026-11-25',
    fim: '2027-01-08',
  },
  cargos: [
    {
      codigo: '91952',
      nome: 'Guarda Municipal - 3ª Classe',
      nivel: 'medio',
      salario: 'R$ 3.796,61 + auxílio alimentação de R$ 2.150,12',
      carga: 'Até 180 h mensais, em escala de revezamento e plantões',
      taxa: 'R$ 67,90',
      requisitos: [
        'Ensino médio completo.',
        'CNH categoria B, no mínimo.',
        'Altura mínima de 1,60 m para homens e 1,55 m para mulheres.',
        'Idade de 18 a 35 anos em 08/01/2027, último dia das inscrições.',
        'Não registrar antecedentes criminais, ou ter cumprido integralmente a pena.',
      ],
      vagas: '100 + CR (50 ampla, 25 PPP, 15 mulheres, 5 PcD, 3 indígenas, 2 quilombolas)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 21/03/2027, às 13h (portões das 11h30 às 12h30). 50 questões com 5 alternativas, 3 horas, 1 ponto cada. Para passar: 25 pontos e estar entre os 1.750 melhores (873 da ampla concorrência, 263 mulheres, 438 pretos e pardos, 88 com deficiência, 53 indígenas e 35 quilombolas).',
        },
        {
          nome: 'Exame antropométrico',
          carater: 'eliminatório',
          detalhe:
            'Altura mínima de 1,60 m para homens e 1,55 m para mulheres. Previsto para 05 e 06/06/2027.',
        },
        {
          nome: 'Teste de aptidão física (TAF)',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Barra fixa (repetições para homens, sustentação para mulheres), abdominal em 1 minuto, flexão de braço em 1 minuto, corrida de 50 metros e corrida de 12 minutos. Cada prova vale de 0 a 100; a nota é a média. Para passar: média 50 e pelo menos 20 em cada prova. Previsto para 05 e 06/06/2027.',
        },
        {
          nome: 'Avaliação psicológica para o cargo',
          carater: 'eliminatório',
          detalhe:
            'Resultado apto ou inapto. Depois dela sai a classificação: nota da objetiva somada à do TAF.',
        },
        {
          nome: 'Exame médico',
          carater: 'eliminatório',
          detalhe: 'Inclui exame toxicológico.',
        },
        {
          nome: 'Pesquisa social',
          carater: 'eliminatório',
          detalhe: 'Para os aptos no exame médico.',
        },
        {
          nome: 'Avaliação psicológica para porte de arma',
          carater: 'eliminatório',
          detalhe: 'Para os aprovados na pesquisa social.',
        },
        {
          nome: 'Curso de formação da Academia da Guarda Municipal',
          carater: 'eliminatório',
          detalhe: 'Até 6 meses, como bolsista.',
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
          questoes: 12,
          valor: 1,
          total: 12,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 6,
          valor: 1,
          total: 6,
        },
        {
          nome: 'Legislação Municipal',
          questoes: 2,
          valor: 1,
          total: 2,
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
    '25 dos 50 pontos da prova objetiva, dentro do limite de habilitados; no TAF, média 50 de 100.',
  retificacoes: [],
};
