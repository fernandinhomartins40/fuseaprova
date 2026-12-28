/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sorocaba-sp-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Sorocaba-SP (FCC), conferido nos PDFs de dados/editais/sorocaba-sp-2026/. */
export const EDITAL_PUBLICO_SOROCABA: EditalPublico = {
  orgao: 'Prefeitura Municipal de Sorocaba',
  numero: 'Concurso Público, Edital nº 02/2026',
  banca: 'FCC',
  publicacao: '2026-12-18',
  regime: 'Estatutário (Lei nº 3.800/1991)',
  validade: '2 anos, prorrogável uma vez por igual período',
  links: [
    {
      titulo: 'Site da FCC (inscrição)',
      url: 'https://www.concursosfcc.com.br',
    },
    {
      titulo: 'Edital nº 02/2026 no Jornal do Município',
      url: 'https://noticias.sorocaba.sp.gov.br/wp-content/uploads/2026/12/4101-18-DE-DEZEMBRO-DE-2026-Edital-no-02_2026-Abertura-de-Inscricoes.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-18',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2027-01-06',
      fim: '2027-02-12',
      texto: 'Inscrições (das 10h do primeiro dia às 23h59 do último)',
    },
    {
      inicio: '2027-01-06',
      fim: '2027-01-08',
      texto: 'Pedido de isenção da taxa',
    },
    {
      inicio: '2027-02-15',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-03-17',
      texto: 'Convocação para as provas',
    },
    {
      inicio: '2027-04-04',
      texto: 'Provas objetivas e discursiva (domingo)',
    },
    {
      inicio: '2027-04-05',
      texto: 'Gabarito e questões das provas',
    },
    {
      inicio: '2027-04-05',
      fim: '2027-04-06',
      texto: 'Recursos contra gabarito e questões',
    },
    {
      inicio: '2027-05-18',
      texto: 'Resultado preliminar',
    },
    {
      inicio: '2027-05-19',
      fim: '2027-05-20',
      texto: 'Recursos contra o resultado preliminar',
    },
    {
      inicio: '2027-06-29',
      fim: '2027-06-30',
      texto: 'Envio dos títulos (Controlador Interno)',
    },
    {
      inicio: '2027-07-03',
      fim: '2027-07-04',
      texto: 'Avaliação psicológica (Agente de Trânsito)',
    },
  ],
  inscricoes: {
    inicio: '2027-01-06',
    fim: '2027-02-12',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Agente de Fiscalização',
      nivel: 'medio',
      salario: 'R$ 4.384,84',
      carga: '40h semanais',
      taxa: 'R$ 67,00',
      requisitos: [
        'Ensino Médio Completo ou equivalente.',
        'Curso de Planilha Eletrônica e Editor de Texto.',
        'Carteira Nacional de Habilitação categoria "B".',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Agente de Trânsito',
      nivel: 'medio',
      salario: 'R$ 3.915,24',
      carga: '40h semanais',
      taxa: 'R$ 77,00',
      requisitos: [
        'Ensino Médio Completo ou equivalente.',
        'Ter, no mínimo, 21 (vinte e um) anos de idade até a data da posse no cargo público.',
        'Carteira Nacional de Habilitação (CNH), categoria A e C ou superior.',
        'Habilitação profissional válida como Condutor de Veículos de Emergência, nos termos estabelecidos pelo Contran.',
      ],
      vagas: '20 (14 ampla, 2 PcD e 4 negros)',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
        {
          nome: 'Avaliação psicológica',
          carater: 'eliminatório',
          detalhe:
            'Prevista para 03 e 04/07/2027, para os classificados até a 175ª posição na ampla concorrência, 50ª entre candidatos negros e 25ª entre candidatos com deficiência.',
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Agente de Vigilância Sanitária I',
      nivel: 'medio',
      salario: 'R$ 3.346,41',
      carga: '40h semanais',
      taxa: 'R$ 67,00',
      requisitos: ['Ensino Médio Completo ou equivalente.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Agente Social',
      nivel: 'medio',
      salario: 'R$ 3.076,86',
      carga: '40h semanais',
      taxa: 'R$ 67,00',
      requisitos: ['Ensino Médio Completo ou equivalente.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Assistente de Almoxarife',
      nivel: 'medio',
      salario: 'R$ 2.448,26',
      carga: '40h semanais',
      taxa: 'R$ 67,00',
      requisitos: ['Ensino Médio Completo ou equivalente.'],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Motorista',
      nivel: 'medio',
      salario: 'R$ 3.052,93',
      carga: '40h semanais',
      taxa: 'R$ 67,00',
      requisitos: [
        'Ensino Médio Completo ou equivalente.',
        'Carteira Nacional de Habilitação (CNH), categoria “D”.',
        'Habilitação profissional como Condutor de Veículos de Emergência, de acordo com a legislação em vigor.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Telefonista Atendente',
      nivel: 'medio',
      salario: 'R$ 2.816,26',
      carga: '30h semanais',
      taxa: 'R$ 67,00',
      requisitos: [
        'Ensino Médio Completo ou equivalente.',
        'Curso de Planilha Eletrônica e Editor de Texto.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Analista de Sistemas I',
      nivel: 'superior',
      salario: 'R$ 7.163,38',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Ensino Superior Completo em Análise de Sistemas ou Sistemas de Informação ou Ciências da Computação ou Engenharia da Computação ou Engenharia de Software ou Engenharia Mecatrônica ou Tecnologia da Informação.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Arquiteto I',
      nivel: 'superior',
      salario: 'R$ 8.731,05',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Curso Superior Completo em Arquitetura.',
        'Registro no respectivo Conselho.',
        'Carteira Nacional de Habilitação (CNH), categoria “B”.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Assistente Social I',
      nivel: 'superior',
      salario: 'R$ 6.423,71',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Ensino Superior Completo em Serviço Social.',
        'Registro no respectivo Conselho.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Auditor Fiscal de Tributos Municipais',
      nivel: 'superior',
      salario: 'R$ 8.144,93',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Ensino Superior Completo em Ciências Contábeis, Economia, Administração de Empresas e Direito.',
        'Conhecimento em Micro Informática.',
        'CNH e registro no respectivo Conselho de Classe.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Biólogo I',
      nivel: 'superior',
      salario: 'R$ 5.746,46',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Curso Superior Completo em Biologia.',
        'Registro no respectivo Conselho de Classe.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Controlador Interno',
      nivel: 'superior',
      salario: 'R$ 9.842,77',
      carga: '40h semanais',
      taxa: 'R$ 97,00',
      requisitos: [
        'Curso Superior bacharelado em Administração, Ciências Contábeis, Direito, Economia ou Gestão Pública.',
        'Registro no respectivo Conselho de Classe.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da manhã, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
        {
          nome: 'Prova discursiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Em 04/04/2027, à tarde, com 4h de duração. Um estudo de caso (50 pontos) e duas questões dissertativas (25 pontos cada). Mínimo de 50 pontos.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe: 'Envio previsto para 29 e 30/06/2027.',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Economista I',
      nivel: 'superior',
      salario: 'R$ 5.764,46',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Curso Superior Completo em Economia.',
        'Registro no respectivo Conselho de Classe.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Engenheiro Civil I',
      nivel: 'superior',
      salario: 'R$ 8.731,05',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Curso Superior Completo em Engenharia Civil.',
        'Registro no respectivo Conselho de Classe.',
        'Carteira Nacional de Habilitação (CNH), categoria “B”.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Psicólogo I',
      nivel: 'superior',
      salario: 'R$ 6.423,71',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Ensino Superior Completo em Psicologia.',
        'Registro no respectivo Conselho de Classe.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Técnico de Esportes I',
      nivel: 'superior',
      salario: 'R$ 6.089,29',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Ensino Superior Completo em Educação Física com formação em bacharelado (Resoluções do Conselho Nacional de Educação/Câmara de Educação Superior - CNE/CES nº 7 de 31/03/2004 ou nº 6 de 18/12/2018 e/ou na antiga licenciatura plena (Resolução do Conselho Federal de Educação - CFE nº 3 de 16/06/1987 - Licenciado/Bacharel).',
        'Registro no Sistema do Conselho de Educação Física - CONFEF/Conselhos Regionais de Educação Física - CREFs.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Terapeuta Ocupacional',
      nivel: 'superior',
      salario: 'R$ 6.423,71',
      carga: '30h semanais',
      taxa: 'R$ 93,00',
      requisitos: [
        'Curso Superior Completo em Terapia Ocupacional.',
        'Registro no Respectivo Conselho.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 04/04/2027, no período da tarde, com 3h de duração. 50 questões de múltipla escolha, com cinco alternativas.',
        },
      ],
    },
  ],
  provas: [
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Conhecimentos Gerais (Língua Portuguesa e Raciocínio Lógico-Matemático)',
          questoes: 25,
          valor: 1,
          total: 25,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 25,
          valor: 2,
          total: 50,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Conhecimentos Gerais (Língua Portuguesa e Raciocínio Lógico-Matemático)',
          questoes: 25,
          valor: 1,
          total: 25,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 25,
          valor: 2,
          total: 50,
        },
      ],
    },
  ],
  notaMinima:
    '150 pontos na soma das notas padronizadas de Conhecimentos Gerais e Conhecimentos Específicos.',
  retificacoes: [],
};
