/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/duartina-sp-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Duartina-SP (ESDN), conferido nos PDFs de dados/editais/duartina-sp-2026/. */
export const EDITAL_PUBLICO_DUARTINA: EditalPublico = {
  orgao: 'Prefeitura Municipal de Duartina',
  numero: 'Editais nº 01, 02 e 03/2026',
  banca: 'ESDN',
  publicacao: '2026-12-02',
  validade: '2 (dois) anos, contados da publicação da homologação.',
  links: [
    {
      titulo: 'Edital nº 01/2026 (nível superior) na ESDN',
      url: 'https://portal.selecao.esdnonline.com/edital/ver/4',
    },
    {
      titulo: 'Edital nº 02/2026 (nível médio e técnico) na ESDN',
      url: 'https://portal.selecao.esdnonline.com/edital/ver/3',
    },
    {
      titulo: 'Edital nº 03/2026 (cargos operacionais) na ESDN',
      url: 'https://portal.selecao.esdnonline.com/edital/ver/5',
    },
    {
      titulo: 'Edital nº 01/2026 em PDF',
      url: 'https://selecao.esdnonline.com/arquivo.php?file=edital/1/4/e72c357d0247bcb82425314ab60c63fb.pdf',
    },
    {
      titulo: 'Edital nº 02/2026 em PDF',
      url: 'https://selecao.esdnonline.com/arquivo.php?file=edital/1/3/afe993b6551243396cb18efd378a85d1.pdf',
    },
    {
      titulo: 'Edital nº 03/2026 em PDF',
      url: 'https://selecao.esdnonline.com/arquivo.php?file=edital/1/5/84c09abe75446a194058dff163e18ae5.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-12-02',
      texto: 'Publicação dos editais',
    },
    {
      inicio: '2026-12-03',
      fim: '2027-01-08',
      texto: 'Inscrições, pela internet',
    },
    {
      inicio: '2026-12-03',
      fim: '2026-12-18',
      texto: 'Pedido de isenção da taxa',
    },
    {
      inicio: '2026-12-23',
      texto: 'Resultado final dos pedidos de isenção',
    },
    {
      inicio: '2027-01-08',
      texto: 'Último dia para enviar laudo de PcD e pedir condição especial',
    },
    {
      inicio: '2027-01-11',
      texto: 'Último dia para pagar a taxa',
    },
    {
      inicio: '2027-01-19',
      texto: 'Inscrições homologadas e local de prova',
    },
    {
      inicio: '2027-01-31',
      texto: 'Provas objetivas pela manhã; à tarde, prova prático-profissional do nível superior',
    },
    {
      inicio: '2027-02-01',
      texto: 'Gabarito provisório',
    },
    {
      inicio: '2027-02-02',
      fim: '2027-02-03',
      texto: 'Recursos do gabarito',
    },
    {
      inicio: '2027-02-10',
      texto: 'Gabarito definitivo do nível superior',
    },
    {
      inicio: '2027-02-11',
      texto: 'Gabarito definitivo dos cargos operacionais',
    },
    {
      inicio: '2027-02-22',
      texto: 'Prazo final para enviar títulos (nível superior)',
    },
    {
      inicio: '2027-02-22',
      fim: '2027-02-23',
      texto: 'Exame médico dos candidatos a Auxiliar Operacional',
    },
    {
      inicio: '2027-03-07',
      texto: 'Provas práticas e teste de aptidão física (cargos operacionais)',
    },
    {
      inicio: '2027-03-12',
      texto: 'Gabarito definitivo e classificação provisória do nível médio e técnico',
    },
    {
      inicio: '2027-03-19',
      texto: 'Resultado definitivo e homologação',
    },
  ],
  inscricoes: {
    inicio: '2026-12-03',
    fim: '2027-01-08',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Procurador Jurídico',
      nivel: 'superior',
      salario: 'R$ 3.459,41 + vale-alimentação de R$ 900,00',
      carga: '20h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Direito e inscrição ativa na OAB.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '2',
      nome: 'Controlador Interno',
      nivel: 'superior',
      salario: 'R$ 5.979,70 + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: [
        'Portador de Diploma em Curso Superior devidamente registrado pelo MEC em uma das seguintes áreas: Administração, Contabilidade, Direito, Economia ou Gestão Pública.',
        'Tecnólogo em área ligada à Administração também conta como curso superior; veja a lista no Comunicado 02/2026.',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '3',
      nome: 'Enfermeiro PSF',
      nivel: 'superior',
      salario: 'R$ 3.746,05 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Enfermagem e registro ativo no COREN.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '4',
      nome: 'Médico PSF',
      nivel: 'superior',
      salario: 'R$ 12.865,41 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Medicina com registro ativo no CRM.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '5',
      nome: 'Engenheiro Civil',
      nivel: 'superior',
      salario: 'R$ 4.756,48 + vale-alimentação de R$ 900,00',
      carga: '20h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em engenharia civil com registro ativo no CREA.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '6',
      nome: 'Farmacêutico',
      nivel: 'superior',
      salario: 'R$ 3.494,01 + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em farmácia e registro ativo no CRF.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '7',
      nome: 'Assistente Social',
      nivel: 'superior',
      salario: 'R$ 2.950,25 + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Serviço Social e registro ativo no CRESS.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '8',
      nome: 'Nutricionista',
      nivel: 'superior',
      salario: 'R$ 3.459,41 + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Nutrição e registro ativo no CRN.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '9',
      nome: 'Psicólogo',
      nivel: 'superior',
      salario: 'R$ 3.324,43 + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Psicologia e registro ativo no CRP.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '10',
      nome: 'Fonoaudiólogo',
      nivel: 'superior',
      salario: 'R$ 3.163,09 + vale-alimentação de R$ 900,00',
      carga: '20h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Fonoaudiologia e registro ativo no CREFONO.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '11',
      nome: 'Professor de Educação Básica',
      nivel: 'superior',
      salario: 'R$ 28,50 por hora-aula + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: [
        'Licenciatura plena em Pedagogia ou Normal Superior com atuação em Educação Básica. Magistério ou Curso Normal em nível médio com diploma de curso reconhecido.',
      ],
      vagas: '08 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '12',
      nome: 'Professor de Atendimento Especializado',
      nivel: 'superior',
      salario: 'R$ 28,50 por hora-aula + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Pedagogia com especialização em educação especial.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '13',
      nome: 'Professor de Educação Física',
      nivel: 'superior',
      salario: 'R$ 28,50 por hora-aula + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Licenciatura plena em Educação Física com registro no CREF.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '14',
      nome: 'Professor de Língua Inglesa',
      nivel: 'superior',
      salario: 'R$ 28,50 por hora-aula + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Licenciatura plena em letras com habilitação em inglês.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '15',
      nome: 'Engenheiro Agrônomo',
      nivel: 'superior',
      salario: 'R$ 5.979,70 + vale-alimentação de R$ 900,00',
      carga: '30h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Agronomia com registro ativo no CREA.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '16',
      nome: 'Médico Veterinário',
      nivel: 'superior',
      salario: 'R$ 4.305,99 + vale-alimentação de R$ 900,00',
      carga: '20h semanais',
      taxa: 'R$ 125,00',
      requisitos: ['Graduação em Medicina Veterinária com registro no CFMV ou CRMV.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, pela manhã. 60 questões de Conhecimentos Específicos, divididas em grupos. Para passar: 30 dos 60 pontos.',
        },
        {
          nome: 'Prova prático-profissional',
          carater: 'eliminatório e classificatório',
          detalhe:
            'No mesmo dia, à tarde: 2 questões discursivas do mesmo programa, até 40 pontos. São corrigidas as dos 20 primeiros da objetiva para cada vaga. Quem faltar é eliminado.',
        },
        {
          nome: 'Prova de títulos',
          carater: 'classificatório',
          detalhe:
            'Até 10 pontos, para quem teve a prova prático-profissional corrigida. Envio até 22/02/2027.',
        },
      ],
    },
    {
      codigo: '17',
      nome: 'Agente de Endemias',
      nivel: 'medio',
      salario: 'R$ 3.242,00 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: ['Ensino médio completo.'],
      vagas: '03 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
        {
          nome: 'Curso de formação inicial',
          carater: 'eliminatório',
          detalhe:
            'Oferecido pela Prefeitura a quem fizer 50 pontos ou mais, com prova de aproveitamento.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Informática',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2,
          total: 40,
        },
      ],
    },
    {
      codigo: '18',
      nome: 'Agente Comunitário de Saúde',
      nivel: 'medio',
      salario: 'R$ 3.242,00 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: [
        'Ensino médio completo + residir na área em que for atuar junto à Unidade de Saúde da Família desde a data da publicação do Edital. (Art. 6º, I, Lei 13.350/2006).',
        'Morar em Duartina desde novembro de 2026 (Comunicado 02/2026).',
      ],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
        {
          nome: 'Curso de formação inicial',
          carater: 'eliminatório',
          detalhe:
            'Oferecido pela Prefeitura a quem fizer 50 pontos ou mais, com prova de aproveitamento.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Informática',
          questoes: 5,
          valor: 1,
          total: 5,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2,
          total: 40,
        },
      ],
    },
    {
      codigo: '19',
      nome: 'Apoio Administrativo',
      nivel: 'medio',
      salario: 'R$ 2.210,78 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: ['Ensino médio completo.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Informática',
          questoes: 20,
          valor: 2,
          total: 40,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 2,
          total: 20,
        },
      ],
    },
    {
      codigo: '20',
      nome: 'Assistente de Saúde Bucal',
      nivel: 'medio',
      salario: 'R$ 2.103,45 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: [
        'Ensino médio completo + certificado de conclusão em curso de capacitação de auxiliar em saúde bucal (Lei 11.889/08).',
      ],
      vagas: '03 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2,
          total: 40,
        },
      ],
    },
    {
      codigo: '21',
      nome: 'Fiscal Tributário',
      nivel: 'medio',
      salario: 'R$ 2.210,78 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: ['Ensino médio completo.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Informática',
          questoes: 10,
          valor: 2,
          total: 20,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2,
          total: 40,
        },
      ],
    },
    {
      codigo: '22',
      nome: 'Fiscal de Posturas',
      nivel: 'medio',
      salario: 'R$ 2.210,78 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: ['Ensino médio completo.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 20,
          valor: 2,
          total: 40,
        },
        {
          nome: 'Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 2,
          total: 20,
        },
      ],
    },
    {
      codigo: '23',
      nome: 'Oficial de Gabinete',
      nivel: 'medio',
      salario: 'R$ 2.370,24 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: ['Ensino médio completo.'],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Informática',
          questoes: 20,
          valor: 2,
          total: 40,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 10,
          valor: 2,
          total: 20,
        },
      ],
    },
    {
      codigo: '24',
      nome: 'Técnico de Enfermagem PSF',
      nivel: 'tecnico',
      salario: 'R$ 2.323,50 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: ['Curso técnico em enfermagem com registro ativo no COREN.'],
      vagas: '03 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2,
          total: 60,
        },
      ],
    },
    {
      codigo: '25',
      nome: 'Técnico de Segurança do Trabalho',
      nivel: 'tecnico',
      salario: 'R$ 2.592,29 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: ['Ensino médio completo e diploma de curso técnico de segurança do trabalho.'],
      vagas: '01 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2,
          total: 60,
        },
      ],
    },
    {
      codigo: '26',
      nome: 'Técnico em Processamento de Dados',
      nivel: 'tecnico',
      salario: 'R$ 2.566,62 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 95,00',
      requisitos: [
        'Curso Técnico completo na área de Processamento de Dados.',
        'Curso técnico em informática também vale (Comunicado 01/2026).',
      ],
      vagas: 'CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 70 questões com 4 alternativas, com pesos 1 e 2. Para passar: 50 dos 100 pontos.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Informática',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 30,
          valor: 2,
          total: 60,
        },
      ],
    },
    {
      codigo: '27',
      nome: 'Auxiliar Operacional',
      nivel: 'fundamental',
      salario: 'R$ 2.103,45 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 65,00',
      requisitos: ['Ensino fundamental completo.'],
      vagas: '13 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 50 questões, 1 ponto cada. Para passar: 25 pontos.',
        },
        {
          nome: 'Teste de aptidão física',
          carater: 'eliminatório',
          detalhe:
            '07/03/2027, a partir das 9h: flexão de braço, carregamento de peso e corrida de ir e vir por 6 minutos. Antes, exame médico em 22 e 23/02/2027.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 20,
          valor: 1,
          total: 20,
        },
      ],
    },
    {
      codigo: '28',
      nome: 'Eletricista',
      nivel: 'fundamental',
      salario: 'R$ 3.635,88 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 65,00',
      requisitos: ['Ensino fundamental completo.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 50 questões, 1 ponto cada. Vão para a prática os 12 primeiros classificados (e os empatados).',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe: '07/03/2027, a partir das 9h, valendo até 100 pontos. Menos de 50 elimina.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 20,
          valor: 1,
          total: 20,
        },
      ],
    },
    {
      codigo: '29',
      nome: 'Merendeira',
      nivel: 'fundamental',
      salario: 'R$ 1.723,88 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 65,00',
      requisitos: ['Ensino Fundamental incompleto.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 50 questões, 1 ponto cada. Vão para a prática os 12 primeiros classificados (e os empatados).',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe: '07/03/2027, a partir das 9h, valendo até 100 pontos. Menos de 50 elimina.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 20,
          valor: 1,
          total: 20,
        },
      ],
    },
    {
      codigo: '30',
      nome: 'Motorista',
      nivel: 'medio',
      salario: 'R$ 2.592,29 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 65,00',
      requisitos: ['Ensino médio completo. Carteira Nacional de Habilitação: Categoria “D”.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 50 questões, 1 ponto cada. Vão para a prática os 12 primeiros classificados (e os empatados).',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe: '07/03/2027, a partir das 9h, valendo até 100 pontos. Menos de 50 elimina.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 1,
          total: 20,
        },
      ],
    },
    {
      codigo: '31',
      nome: 'Operador de Máquinas',
      nivel: 'fundamental',
      salario: 'R$ 2.592,29 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 65,00',
      requisitos: ['Ensino fundamental completo. Carteira Nacional de Habilitação: Categoria “D”.'],
      vagas: '02 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 50 questões, 1 ponto cada. Vão para a prática os 12 primeiros classificados (e os empatados).',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe: '07/03/2027, a partir das 9h, valendo até 100 pontos. Menos de 50 elimina.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 1,
          total: 20,
        },
      ],
    },
    {
      codigo: '32',
      nome: 'Pedreiro',
      nivel: 'fundamental',
      salario: 'R$ 2.255,19 + vale-alimentação de R$ 900,00',
      carga: '40h semanais',
      taxa: 'R$ 65,00',
      requisitos: ['Ensino fundamental incompleto.'],
      vagas: '05 + CR',
      fases: [
        {
          nome: 'Prova objetiva',
          carater: 'eliminatório e classificatório',
          detalhe:
            'Domingo, 31/01/2027, das 9h às 13h. 50 questões, 1 ponto cada. Vão para a prática os 12 primeiros classificados (e os empatados).',
        },
        {
          nome: 'Prova prática',
          carater: 'eliminatório e classificatório',
          detalhe: '07/03/2027, a partir das 9h, valendo até 100 pontos. Menos de 50 elimina.',
        },
      ],
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 15,
          valor: 1,
          total: 15,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 20,
          valor: 1,
          total: 20,
        },
      ],
    },
  ],
  provas: [
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Conhecimentos Específicos',
          questoes: 60,
          valor: 1,
          total: 60,
        },
      ],
    },
    {
      nivel: 'fundamental',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 1,
          total: 10,
        },
        {
          nome: 'Matemática e Raciocínio Lógico',
          questoes: 20,
          valor: 1,
          total: 20,
        },
        {
          nome: 'Conhecimentos Gerais e Atualidades',
          questoes: 20,
          valor: 1,
          total: 20,
        },
      ],
    },
  ],
  notaMinima:
    'Nível superior: 30 dos 60 pontos. Médio e técnico: 50 dos 100 pontos. Auxiliar Operacional: 25 dos 50 pontos.',
  retificacoes: [
    {
      data: '2026-12-03',
      titulo: 'Edital 01, Comunicado 01',
      resumo: 'Corrige o prazo para pedir condição especial de prova.',
    },
    {
      data: '2026-12-07',
      titulo: 'Edital 01, Comunicado 02',
      resumo:
        'Controlador Interno: aceita qualquer curso superior, inclusive tecnólogo, nas áreas de Administração, Contabilidade, Direito, Economia ou Gestão Pública.',
    },
    {
      data: '2026-12-10',
      titulo: 'Edital 02, Comunicado 01',
      resumo: 'Técnico em Processamento de Dados: vale também o curso técnico em informática.',
    },
    {
      data: '2026-12-16',
      titulo: 'Edital 02, Comunicado 02',
      resumo:
        'Agente Comunitário de Saúde: precisa morar em Duartina desde novembro de 2026 e também faz o curso de formação inicial.',
    },
    {
      data: '2026-12-26',
      titulo: 'Comunicados dos três editais',
      resumo:
        'Laudo médico de PcD e pedido de condição especial podem ser enviados até 08/01/2027.',
    },
  ],
};
