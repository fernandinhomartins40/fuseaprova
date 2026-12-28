/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/custodia-pe-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Custódia-PE (Igeduc), conferido nos PDFs de dados/editais/custodia-pe-2026/. */
export const EDITAL_PUBLICO_CUSTODIA: EditalPublico = {
  orgao: 'Prefeitura Municipal de Custódia',
  numero: 'Concurso Público Unificado, Edital nº 002/2026',
  banca: 'Igeduc',
  publicacao: '2026-11-17',
  regime:
    'Estatutário. Enfermeiro e Técnico de Enfermagem têm o piso nacional da enfermagem (Lei 14.434/2022) observado.',
  validade: '2 anos a partir da homologação, prorrogável uma vez por igual período.',
  links: [
    {
      titulo: 'Página do concurso no Instituto Igeduc',
      url: 'https://igeduc.selecao.net.br/informacoes/192/',
    },
    {
      titulo: 'Edital atualizado em 18/12/2026 (site da Prefeitura)',
      url: 'https://custodia.pe.gov.br/wp-content/uploads/2026/11/Edital-Custodia-PE-002.2026-18.12.26.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-17',
      texto: 'Publicação do edital',
    },
    {
      inicio: '2026-11-18',
      fim: '2027-01-08',
      texto: 'Inscrições (até as 14h de 08/01)',
    },
    {
      inicio: '2026-11-18',
      fim: '2027-01-15',
      texto: 'Envio dos documentos da avaliação de títulos',
    },
    {
      inicio: '2027-01-06',
      texto: 'Resultado definitivo da isenção de Assistente Social e Professor de Ciências',
    },
    {
      inicio: '2027-01-08',
      texto: 'Último dia para pagar a taxa (até as 23h59)',
    },
    {
      inicio: '2027-01-12',
      texto: 'Lista de inscritos e concorrência por cargo',
    },
    {
      inicio: '2027-01-15',
      texto: 'Cartão de confirmação com o local e o horário da prova',
    },
    {
      inicio: '2027-01-24',
      texto: 'Prova objetiva (domingo) e gabarito preliminar',
    },
    {
      inicio: '2027-01-25',
      fim: '2027-01-27',
      texto: 'Recursos contra o gabarito',
    },
    {
      inicio: '2027-02-03',
      texto: 'Gabarito definitivo e resultado preliminar da prova',
    },
    {
      inicio: '2027-02-12',
      texto: 'Resultado definitivo da prova objetiva',
    },
    {
      inicio: '2027-02-17',
      texto: 'Resultado preliminar dos títulos e do concurso',
    },
    {
      inicio: '2027-02-23',
      texto: 'Resultado definitivo do concurso',
    },
    {
      inicio: '2027-02-25',
      texto: 'Homologação (até esta data)',
    },
  ],
  inscricoes: {
    inicio: '2026-11-18',
    fim: '2027-01-08',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Auxiliar de Serviços Gerais',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '55 + 128 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Limpeza e Conservação de Espaços Públicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Coveiro',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 1 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Serviços Funerários e Conservação de Cemitérios',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Eletricista',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo e capacitação em segurança em instalações e serviços com eletricidade, conforme a Norma Regulamentadora nº 10 (NR-10) e as exigências aplicáveis às atividades do cargo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Segurança no Trabalho',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Gari',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '17 + 38 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Limpeza e Conservação de Espaços Públicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Mecânico',
      nivel: 'fundamental',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo e certificado de curso de qualificação profissional em Mecânica Automotiva, admitidos cursos com denominações equivalentes ou formação técnica ou superior na área, desde que com conteúdo compatível com a qualificação exigida para o cargo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 2 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Manutenção de Máquinas e Veículos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Mecânico de Veículo Pesado',
      nivel: 'fundamental',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo e certificado de curso de qualificação profissional em Mecânica de Veículos Pesados ou em manutenção de motores diesel aplicável a veículos pesados, admitidos cursos com denominações equivalentes ou formação técnica ou superior na área, desde que com conteúdo compatível com a qualificação exigida para o cargo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Manutenção de Máquinas e Veículos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Merendeira',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental incompleto, com conclusão do 5º ano do Ensino Fundamental.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '30 + 70 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Segurança Alimentar e Boas Práticas',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Mestre de Obras',
      nivel: 'fundamental',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Obras e Construção Civil',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Operário',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '16 + 35 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Limpeza e Conservação de Espaços Públicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Pedreiro',
      nivel: 'fundamental',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental incompleto, com conclusão do 5º ano do Ensino Fundamental.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 7 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Obras e Construção Civil',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Pintor',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 1 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Obras e Construção Civil',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Porteiro',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '07 + 16 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Atendimento ao Público',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Soldador',
      nivel: 'fundamental',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo e certificado de curso de qualificação profissional em Soldagem, admitidos cursos com denominações equivalentes ou formação técnica ou superior na área, desde que com conteúdo compatível com a qualificação exigida para o cargo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Segurança no Trabalho',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Supervisor de Conservação de Açougue',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Segurança Alimentar e Boas Práticas',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Supervisor de Conservação de Obras',
      nivel: 'fundamental',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 2 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Obras e Construção Civil',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Vigilante',
      nivel: 'fundamental',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 86,00',
      requisitos: [
        'Ensino Fundamental completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '22 + 49 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Segurança Patrimonial',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Agente Administrativo I e II',
      nivel: 'medio',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '22 + 51 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Gestão Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Auxiliar de Contabilidade',
      nivel: 'medio',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 5 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Contabilidade Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Digitador',
      nivel: 'medio',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '09 + 20 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Informática e Gestão Documental',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Educador Social',
      nivel: 'medio',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 5 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Noções de Políticas Públicas e Assistência Social',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Fiscal de Obras',
      nivel: 'medio',
      salario: 'R$ 1.800,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 4 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Planejamento e Acompanhamento de Projetos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Fiscal de Serviços Urbanos',
      nivel: 'medio',
      salario: 'R$ 1.800,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 2 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Gestão Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Motorista',
      nivel: 'medio',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo, Carteira Nacional de Habilitação (CNH) válida, na categoria B ou superior, compatível com os veículos a serem conduzidos, com registro de exercício de atividade remunerada (EAR).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '04 + 8 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Legislação de Trânsito',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Motorista de Veículo Pesado',
      nivel: 'medio',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo, Carteira Nacional de Habilitação (CNH) válida, na categoria D, compatível com os veículos a serem conduzidos, com registro de exercício de atividade remunerada (EAR).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '06 + 11 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Legislação de Trânsito',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Operador de Máquinas',
      nivel: 'medio',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo, Carteira Nacional de Habilitação (CNH) válida, na categoria C, D ou E, conforme as características dos equipamentos conduzidos em vias públicas e as exigências da legislação de trânsito.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 2 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Legislação de Trânsito',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Operador de Máquinas Pesadas',
      nivel: 'medio',
      salario: 'R$ 3.000,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo e Carteira Nacional de Habilitação (CNH) válida, na categoria C, D ou E, exigida para a condução de motoniveladora (Patrol), pá mecânica e retroescavadeira em vias públicas, nos termos do art. 144 da Lei Federal nº 9.503/1997 (Código de Trânsito Brasileiro).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 2 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Legislação de Trânsito',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Recepcionista',
      nivel: 'medio',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '09 + 19 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Atendimento ao Público',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Técnico Agrícola',
      nivel: 'tecnico',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo, formação técnica em Agricultura, Agropecuária ou habilitação técnica legalmente equivalente, e registro profissional ativo e regular no Conselho Regional dos Técnicos Agrícolas (CRTA) competente.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Agricultura e Desenvolvimento Rural',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Cuidador de Idosos',
      nivel: 'medio',
      salario: 'R$ 1.700,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 5 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação em Saúde Pública',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Noções de Saúde Coletiva',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '30',
      nome: 'Inspetor de Vigilância',
      nivel: 'medio',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação em Saúde Pública',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Noções de Saúde Coletiva',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '31',
      nome: 'Técnico de Enfermagem',
      nivel: 'tecnico',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo, formação técnica em Enfermagem e registro ativo e regular no Conselho Regional de Enfermagem (COREN).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '20 + 45 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação em Saúde Pública',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Noções de Saúde Coletiva',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '32',
      nome: 'Técnico em Raio X',
      nivel: 'tecnico',
      salario: 'R$ 2.000,00',
      carga: '24h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo, formação técnica em Radiologia e registro ativo e regular no Conselho Regional de Técnicos em Radiologia (CRTR).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 1 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação em Saúde Pública',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Noções de Saúde Coletiva',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '33',
      nome: 'Assistente Administrativo e de Apoio Técnico Educacional (A.T.E.)',
      nivel: 'medio',
      salario: 'R$ 1.650,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 6 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação em Educação Pública',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Gestão Escolar e Apoio Educacional',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '34',
      nome: 'Auxiliar Administrativo Educacional (A.A.E.)',
      nivel: 'medio',
      salario: 'R$ 1.650,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '22 + 50 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação em Educação Pública',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Gestão Escolar e Apoio Educacional',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '35',
      nome: 'Monitor',
      nivel: 'medio',
      salario: 'R$ 1.900,00',
      carga: '40h semanais',
      taxa: 'R$ 126,00',
      requisitos: [
        'Ensino Médio completo.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 3 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação em Educação Pública',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Desenvolvimento Infantil e Apoio Educacional',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '36',
      nome: 'Assistente Social',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '30h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior completo em Serviço Social e registro ativo e regular no Conselho Regional de Serviço Social (CRESS).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 4 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Direitos e Deveres do Servidor Público',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Gestão, Políticas Públicas e Direitos Sociais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '37',
      nome: 'Engenheiro Civil',
      nivel: 'superior',
      salario: 'R$ 2.200,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino superior completo em Engenharia Civil e registro ativo e regular no Conselho Regional de Engenharia e Agronomia (CREA).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Direitos e Deveres do Servidor Público',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Gestão de Projetos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '38',
      nome: 'Bioquímico',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior completo em Farmácia ou Biomedicina, com habilitação profissional para atuação em Análises Clínicas e registro ativo e regular no respectivo Conselho Regional de Farmácia (CRF) ou Conselho Regional de Biomedicina (CRBM), conforme a formação.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 1 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '39',
      nome: 'Enfermeiro',
      nivel: 'superior',
      salario: 'R$ 3.000,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino superior completo em Enfermagem e registro ativo e regular no Conselho Regional de Enfermagem.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '40',
      nome: 'Farmacêutico',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior completo em Farmácia e registro ativo e regular no Conselho Regional de Farmácia (CRF).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 2 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '41',
      nome: 'Fisioterapeuta',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '30h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino superior completo em Fisioterapia e registro ativo e regular no Conselho Regional de Fisioterapia e Terapia Ocupacional.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '42',
      nome: 'Médico Plantonista',
      nivel: 'superior',
      salario: 'R$ 8.000,00',
      carga: '1 plantão de 24h por semana',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino superior completo em Medicina e registro ativo e regular no Conselho Regional de Medicina (CRM).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 6 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '43',
      nome: 'Nutricionista',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior completo em Nutrição e registro ativo e regular no Conselho Regional de Nutricionistas (CRN).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '44',
      nome: 'Odontólogo',
      nivel: 'superior',
      salario: 'R$ 3.636,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior completo em Odontologia e registro ativo e regular no Conselho Regional de Odontologia (CRO).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '04 + 8 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '45',
      nome: 'Psicólogo',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior completo em Psicologia e registro ativo e regular no Conselho Regional de Psicologia (CRP).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 2 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Práticas Psicossociais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '46',
      nome: 'Veterinário',
      nivel: 'superior',
      salario: 'R$ 2.000,00',
      carga: '40h semanais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Ensino Superior completo em Medicina Veterinária e registro ativo e regular no Conselho Regional de Medicina Veterinária (CRMV).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01 + 1 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 14h às 18h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Saúde',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Saúde Pública',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '47',
      nome: 'Professor - Ciências',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Ciências Biológicas, Ciências da Natureza, Física ou Química.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 7 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '48',
      nome: 'Professor - Educação Física',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Educação Física e registro ativo e regular no Conselho Regional de Educação Física (CREF).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '04 + 9 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '49',
      nome: 'Professor - Educação Infantil e Anos Iniciais',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Pedagogia ou formação em Nível Médio, na modalidade Normal (Magistério) (conforme disposto no art. 62 da Lei Federal nº 9.394/1996).',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '60 + 139 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '50',
      nome: 'Professor - Geografia',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Geografia.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 7 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '51',
      nome: 'Professor - História',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em História.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '03 + 7 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '52',
      nome: 'Professor - Língua Inglesa',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Letras, com habilitação em Língua Inglesa.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '02 + 4 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '53',
      nome: 'Professor - Língua Portuguesa',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Letras, com habilitação em Língua Portuguesa.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '07 + 16 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '54',
      nome: 'Professor - Matemática',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura Plena em Matemática.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '08 + 18 CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      codigo: '55',
      nome: 'Professor - Música',
      nivel: 'superior',
      salario: 'R$ 3.847,98',
      carga: '150h/aula mensais',
      taxa: 'R$ 150,00',
      requisitos: [
        'Licenciatura em Música ou Licenciatura em Artes com habilitação em Música, reconhecida pelo órgão competente do sistema de ensino.',
        'Idade mínima de 18 anos na posse.',
        'Aprovação em concurso público.',
      ],
      vagas: '01',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe: 'Domingo, 24/01/2027, das 8h às 12h. 50 questões com 5 alternativas.',
        },
        {
          nome: 'Avaliação de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 5 pontos e no máximo 2 títulos: especialização (1), residência (1), mestrado (3) e doutorado (5). Envio pela Área do Candidato até 15/01/2027.',
        },
      ],
      materias: [
        {
          nome: 'Tecnologia na Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Legislação e Políticas Públicas de Educação',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Pedagógicos',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
  ],
  provas: [
    {
      nivel: 'fundamental',
      materias: [
        {
          nome: 'Língua Portuguesa: Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Matemática Básica',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: segunda disciplina, conforme o cargo',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      nivel: 'medio',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Noções de Informática',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: segunda disciplina, conforme o cargo',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa: Linguística e Interpretação de Texto',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Direitos e Deveres do Servidor Público',
          questoes: 10,
          valor: 1.25,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos: Conhecimentos Profissionais',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
        {
          nome: 'Conhecimentos Específicos: segunda disciplina, conforme o cargo',
          questoes: 15,
          valor: 2.5,
          total: 37.5,
        },
      ],
    },
  ],
  notaMinima: '70 dos 100 pontos da prova objetiva, sem zerar nenhuma disciplina.',
  retificacoes: [
    {
      data: '2026-12-03',
      titulo: 'Atualizações de 22/11 e 03/12/2026',
      resumo:
        'Prorroga o pedido de isenção da taxa, aceita formação de nível médio na modalidade Normal (Magistério) para Professor de Educação Infantil e Anos Iniciais e reabre a isenção para esse cargo.',
    },
    {
      data: '2026-12-18',
      titulo: 'Atualização de 18/12/2026',
      resumo:
        'Prorroga as inscrições até 08/01/2027 e o envio de títulos até 15/01, aceita Licenciatura em Física e Química para Professor de Ciências e passa a carga do Assistente Social para 30 horas semanais, com a mesma remuneração.',
    },
  ],
};
