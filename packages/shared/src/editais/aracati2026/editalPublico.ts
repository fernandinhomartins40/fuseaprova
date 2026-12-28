/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aracati-ce-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Aracati-CE (FCPC), conferido nos PDFs de dados/editais/aracati-ce-2026/. */
export const EDITAL_PUBLICO_ARACATI: EditalPublico = {
  orgao: 'Prefeitura Municipal de Aracati',
  numero: 'Editais nº 03/ARACATI/FCPC (Agente Comunitário de Saúde) e nº 04/ARACATI/FCPC (Libras)',
  banca: 'FCPC',
  publicacao: '2026-10-02',
  regime: 'Estatutário (Lei Municipal nº 055/2001).',
  validade: '2 anos a partir da homologação, prorrogável uma vez por igual período.',
  links: [
    {
      titulo: 'Página do concurso na Central de Concursos da FCPC/UFC',
      url: 'https://centraldeconcursos.fcpc.ufc.br',
    },
  ],
  cronograma: [
    {
      inicio: '2026-10-02',
      texto: 'Publicação dos editais',
    },
    {
      inicio: '2026-11-24',
      fim: '2027-01-07',
      texto: 'Inscrições',
    },
    {
      inicio: '2027-01-08',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-01-15',
      texto: 'Inscrições confirmadas e indeferidas',
    },
    {
      inicio: '2027-01-18',
      fim: '2027-01-19',
      texto: 'Recurso e regularização das inscrições',
    },
    {
      inicio: '2027-01-26',
      texto: 'Lista final dos inscritos',
    },
    {
      inicio: '2027-02-24',
      texto: 'Local de aplicação da prova',
    },
    {
      inicio: '2027-02-28',
      texto: 'Prova objetiva (domingo)',
    },
    {
      inicio: '2027-03-01',
      texto: 'Gabarito preliminar e caderno de questões',
    },
    {
      inicio: '2027-03-02',
      fim: '2027-03-03',
      texto: 'Recursos contra o gabarito',
    },
    {
      inicio: '2027-03-16',
      texto: 'Resultado definitivo da prova objetiva',
    },
    {
      inicio: '2027-04-01',
      fim: '2027-04-02',
      texto: 'Prova prática de Libras; envio dos comprovantes de endereço do ACS',
    },
    {
      inicio: '2027-04-19',
      texto: 'Resultado preliminar da prova prática e da verificação de endereço',
    },
    {
      inicio: '2027-04-30',
      texto: 'Resultado final do concurso',
    },
  ],
  inscricoes: {
    inicio: '2026-11-24',
    fim: '2027-01-07',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente Comunitário de Saúde',
      nivel: 'medio',
      salario: 'R$ 3.242,00',
      carga: '40h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Ensino médio completo.',
        'Residir, desde a data de publicação do edital, na microárea territorial em que concorrer.',
        'Curso de formação inicial para Agente Comunitário de Saúde, de no mínimo 40 horas (Lei 11.350/2006).',
        'Vagas por microárea: Abengruta I (2), Aterro (3), Campo Verde (3), Farias Brito (4), Fátima I (2), Fátima II (3), São Cristóvão (3), São Rafael I (3), São Rafael II (3), Várzea da Matriz I (1), Várzea da Matriz II (2), Alto da Cheia (1), Cacimba Funda (2), Cajazeiras (2), Cajueiro (1), São Chico (1), Canoa Quebrada I (3), Canoa Quebrada II (3), Córrego dos Rodrigues (2), Majorlândia (1), Quixaba (2), Córrego dos Fernandes (1), Santa Tereza I (1), Cantinho de Cima (1), Outeiro (2), Baixio (1), Pedregal I (2), Pedregal II (3).',
        'Aprovação em concurso público.',
      ],
      vagas: '58',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 28/02/2027, das 9h às 13h. 50 questões com 4 alternativas.',
        },
        {
          nome: 'Verificação de endereço',
          carater: 'eliminatório',
          detalhe:
            'Envio dos comprovantes pela internet em 01 e 02/04/2027. São chamados até 3 candidatos por vaga da microárea.',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Tradutor e Intérprete de Libras',
      nivel: 'tecnico',
      salario: 'R$ 2.300,00',
      carga: '30h semanais',
      taxa: 'R$ 120,00',
      requisitos: [
        'Uma destas formações (art. 4º da Lei 12.319/2010): curso técnico de nível médio em Tradução e Interpretação em Libras; bacharelado em Tradução e Interpretação em Libras–Língua Portuguesa ou Letras com essa habilitação ou Letras–Libras; ou outro curso superior mais extensão, formação continuada ou especialização de no mínimo 360 horas e aprovação em exame de proficiência.',
        'Aprovação em concurso público.',
      ],
      vagas: '02',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 28/02/2027, das 9h às 13h. 50 questões com 4 alternativas.',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 01 e 02/04/2027. Até 30 minutos de interpretação simultânea: do português oral para a Libras e da Libras para o português oral. São chamados até 5 candidatos por vaga.',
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
          nome: 'Noções de Administração Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Aspectos Históricos, Geográficos e Administrativos do Município de Aracati',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 4,
          total: 80,
        },
      ],
    },
    {
      nivel: 'tecnico',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Noções de Administração Pública',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Aspectos Históricos, Geográficos e Administrativos do Município de Aracati',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 4,
          total: 80,
        },
      ],
    },
  ],
  notaMinima:
    '50% dos pontos em cada área (Português 10, Administração Pública 5, Município 5 e Específicos 40), o que dá no mínimo 60 dos 120 pontos.',
  retificacoes: [
    {
      data: '2026-11-05',
      titulo: 'Aditivo nº 01/2026 (Edital nº 03, ACS)',
      resumo:
        'Troca a microárea Abengruta II por Aterro, com as mesmas 3 vagas; aceita declaração de residência do proprietário do imóvel; inclui no cronograma a etapa das cotas, em 23/03/2027; tira a Lei nº 14.681 do programa de Administração Pública; e refaz a delimitação das microáreas.',
    },
    {
      data: '2026-11-05',
      titulo: 'Aditivo nº 01/2026 (Edital nº 04, Libras)',
      resumo:
        'Inclui no cronograma os procedimentos de comprovação da autodeclaração e da deficiência, em 23/03/2027. As outras datas não mudam.',
    },
  ],
};
