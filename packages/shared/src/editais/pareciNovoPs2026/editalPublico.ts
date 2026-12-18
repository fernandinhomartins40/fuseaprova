/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pareci-novo-rs-2026-ps/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Pareci Novo-RS (Objetiva), conferido nos PDFs de dados/editais/pareci-novo-rs-2026-ps/. */
export const EDITAL_PUBLICO_PARECI_NOVO_PS: EditalPublico = {
  orgao: 'Prefeitura Municipal de Pareci Novo',
  numero: 'Processo Seletivo Público nº 01/2026, Edital nº 01/2026',
  banca: 'Objetiva',
  publicacao: '2026-11-26',
  regime: 'Emprego público regido pela CLT (preâmbulo).',
  validade:
    'Até 02 anos da publicação da homologação final, prorrogável uma vez por igual prazo (item 9.2).',
  links: [
    {
      titulo: 'Página do processo seletivo no Instituto Objetiva',
      url: 'https://objetivas.selecao.net.br/informacoes/2651/',
    },
    {
      titulo: 'Edital nº 01/2026 - Edital de Abertura das Inscrições (PSP)',
      url: 'https://anexos-r2.selecao.net.br/uploads/361/concursos/2651/anexos/d0ca4536-3e5e-44ab-a690-2e0ab7f335e6.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-26',
      texto: 'Publicação do extrato e do edital',
    },
    {
      inicio: '2026-11-26',
      texto: 'Período para impugnação do edital – Das 11h do primeiro dia até às 11 do último dia',
      fim: '2026-11-30',
    },
    {
      inicio: '2026-12-02',
      texto: 'Abertura do período para solicitação de inscrição – Às 13h',
    },
    {
      inicio: '2026-12-22',
      texto: 'Encerramento do período para solicitação de inscrição – Às 13h',
    },
    {
      inicio: '2026-12-22',
      texto:
        'Último dia para pagamento do boleto bancário da taxa de inscrição (pagar em horário bancário)',
    },
    {
      inicio: '2027-01-08',
      texto: 'Homologação preliminar das inscrições e demais disposições',
    },
    {
      inicio: '2027-01-11',
      texto: 'Interposição de recursos – De 00h01min do primeiro dia até às 23h59min do último dia',
      fim: '2027-01-13',
    },
    {
      inicio: '2027-01-22',
      texto:
        'Homologação definitiva das inscrições, após fase recursal, convocação para a prova objetiva, com data, local e horário, e demais disposições',
    },
    {
      inicio: '2027-01-31',
      texto: 'Aplicação da prova objetiva',
    },
    {
      inicio: '2027-02-01',
      texto:
        'Divulgação do gabarito preliminar – A partir das 14h, no Painel de Publicações do Poder Executivo de Pareci Novo/RS e nos sites www.parecinovo.rs.gov.br/site e www.objetivas.com.br',
    },
    {
      inicio: '2027-02-02',
      texto:
        'Interposição de recursos e vista online da prova padrão – De 00h01min do primeiro dia até às 23h59min do último dia',
      fim: '2027-02-04',
    },
    {
      inicio: '2027-02-22',
      texto:
        'Divulgação do gabarito definitivo, após a fase recursal, resultado preliminar da prova objetiva e demais disposições',
    },
    {
      inicio: '2027-02-23',
      texto:
        'Interposição de recursos e vista digitalizada do cartão de respostas – De 00h01min do primeiro dia até às 23h59min do último dia',
      fim: '2027-02-25',
    },
    {
      inicio: '2027-03-04',
      texto: 'Resultado definitivo da prova objetiva, após a fase recursal, e demais disposições',
    },
  ],
  inscricoes: {
    inicio: '2026-12-02',
    fim: '2026-12-22',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente Comunitário de Saúde – Área I: Centro',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h',
      taxa: 'R$ 109,51',
      requisitos: [
        'Ensino Médio completo, residir dentro da área da comunidade em que atuar desde a data da publicação deste edital, e concluir, com aproveitamento, curso de formação inicial, com carga horária mínima de 40h, o qual será ofertado pela Administração Municipal após a homologação final do certame.',
      ],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '2',
      nome: 'Agente de Combate às Endemias',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h',
      taxa: 'R$ 109,51',
      requisitos: [
        'Ensino Médio completo e concluir, com aproveitamento, curso de formação inicial, com carga horária mínima de 40h, o qual será ofertado pela Administração Municipal após a homologação final do certame.',
      ],
      vagas: 'CR',
      fases: [],
    },
  ],
  provas: [
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.0,
          total: 20.0,
        },
        {
          nome: 'Matemática',
          questoes: 8,
          valor: 2.0,
          total: 16.0,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 6,
          valor: 2.0,
          total: 12.0,
        },
        {
          nome: 'Legislação',
          questoes: 6,
          valor: 2.0,
          total: 12.0,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 4.0,
          total: 40.0,
        },
      ],
    },
  ],
  notaMinima: '60% ou mais na nota final da prova objetiva, sem zerar nenhuma disciplina.',
  retificacoes: [],
};
