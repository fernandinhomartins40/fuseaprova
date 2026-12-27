/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gloria-do-goita-pe-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Glória do Goitá-PE (Igeduc), conferido nos PDFs de dados/editais/gloria-do-goita-pe-2026/. */
export const EDITAL_PUBLICO_GLORIA_DO_GOITA: EditalPublico = {
  orgao: 'Prefeitura Municipal de Glória do Goitá',
  numero: 'Concurso Público nº 01/2026 (Guarda Municipal)',
  banca: 'Igeduc',
  publicacao: '2026-12-02',
  regime: 'Cargo efetivo (Lei Complementar Municipal nº 003/2023).',
  validade: '2 (dois) anos, prorrogável uma vez, por igual período.',
  links: [
    {
      titulo: 'Página do concurso no Igeduc',
      url: 'https://igeduc.selecao.net.br/informacoes/187/',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-02',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2026-12-02',
      fim: '2027-02-15',
      texto: 'Inscrições (até 12h de 15/02)',
    },
    {
      inicio: '2027-02-15',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-02-26',
      texto: 'Cartão de confirmação com o local da prova',
    },
    {
      inicio: '2027-03-14',
      texto: 'Prova objetiva (domingo)',
    },
    {
      inicio: '2027-03-15',
      fim: '2027-03-17',
      texto: 'Recursos contra o gabarito preliminar',
    },
    {
      inicio: '2027-03-24',
      texto: 'Gabarito definitivo e resultado preliminar',
    },
    {
      inicio: '2027-04-08',
      texto: 'Resultado definitivo das provas objetivas',
    },
    {
      inicio: '2027-04-20',
      fim: '2027-04-27',
      texto: 'Envio dos exames de saúde e dos documentos da investigação social',
    },
    {
      inicio: '2027-05-16',
      texto: 'Teste de aptidão física',
    },
    {
      inicio: '2027-05-23',
      texto: 'Avaliação psicológica',
    },
    {
      inicio: '2027-06-07',
      fim: '2027-08-07',
      texto: 'Curso de formação',
    },
    {
      inicio: '2027-08-20',
      texto: 'Resultado definitivo do concurso',
    },
  ],
  inscricoes: {
    inicio: '2026-12-02',
    fim: '2027-02-15',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Guarda Municipal',
      nivel: 'medio',
      salario: 'R$ 2.376,00',
      carga: 'Plantão de 12x36h ou 24x72h',
      taxa: 'R$ 160,00',
      requisitos: [
        'Ensino médio completo.',
        'Idade mínima de 18 anos.',
        'CNH, no mínimo, nas categorias A e B.',
        'Altura mínima de 1,60 m (homens) e 1,55 m (mulheres).',
        'Aptidão física, mental e psicológica, idoneidade moral e demais requisitos do Anexo I do edital.',
        'Aprovação em concurso público.',
      ],
      vagas: '16 (10 ampla, 05 feminino, 01 PcD)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 14/03/2027, das 12h às 16h. 50 questões com 5 alternativas. Mínimo de 50 pontos, sem zerar nenhuma disciplina.',
        },
        {
          nome: 'Teste de aptidão física',
          carater: 'eliminatório',
          detalhe: 'Previsto para 16/05/2027.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe: 'Prevista para 23/05/2027.',
        },
        {
          nome: 'Análise de exames de saúde',
          carater: 'eliminatório',
          detalhe: 'Envio de 20 a 27/04/2027.',
        },
        {
          nome: 'Investigação social',
          carater: 'eliminatório',
          detalhe: 'Envio dos documentos de 20 a 27/04/2027.',
        },
        {
          nome: 'Curso de formação',
          carater: 'eliminatório',
          detalhe: 'Previsto para 07/06 a 07/08/2027.',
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
          questoes: 5,
          valor: 1.5,
          total: 7.5,
        },
        {
          nome: 'Raciocínio Lógico',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Informática',
          questoes: 5,
          valor: 1.1,
          total: 5.5,
        },
        {
          nome: 'Conhecimentos Específicos: Legislação Extravagante',
          questoes: 20,
          valor: 2.5,
          total: 50.0,
        },
        {
          nome: 'Conhecimentos Específicos: Código Penal',
          questoes: 10,
          valor: 2.2,
          total: 22.0,
        },
        {
          nome: 'Conhecimentos Específicos: Direito Constitucional',
          questoes: 5,
          valor: 2,
          total: 10,
        },
      ],
    },
  ],
  notaMinima: '50 dos 100 pontos da prova objetiva, sem zerar nenhuma disciplina (item 3.34.9).',
  retificacoes: [
    {
      data: '2026-12-09',
      titulo: 'Atualização do edital',
      resumo:
        'Ajustes pedidos pelo Tribunal de Contas de Pernambuco nos itens 3.27 e 11.5 e novos eventos no cronograma.',
    },
  ],
};
