/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/cim-amfri-sc-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Consórcio CIM-AMFRI (Itajaí-SC) (INDEPAC), conferido nos PDFs de dados/editais/cim-amfri-sc-2026/. */
export const EDITAL_PUBLICO_CIM_AMFRI: EditalPublico = {
  orgao: 'Consórcio Intermunicipal Multifinalitário da Região da AMFRI (CIM-AMFRI), Itajaí-SC',
  numero: 'Processo Seletivo Simplificado, Edital nº 01/2026',
  banca: 'INDEPAC',
  publicacao: '2026-11-11',
  regime: 'Celetista, em caráter temporário (preâmbulo e item 1.1).',
  validade: '1 (um) ano, prorrogável por mais 1 (um) ano, a contar da homologação (item 1.1).',
  links: [
    {
      titulo: 'Página do processo seletivo no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/125/',
    },
    {
      titulo: 'Edital de Abertura retificado',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/125/anexos/f1d0e1e2-b882-47de-9e81-178c1031cde5.pdf',
    },
    {
      titulo: 'Retificação nº 01 do Edital de Abertura',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/125/anexos/fa87c5b7-cab4-4f2c-83c5-187804cd165e.pdf',
    },
    {
      titulo: 'Retificação nº 02 do Edital de Abertura',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/125/anexos/8ed2f1ea-4372-4bbf-9893-73d4ff986dd4.pdf',
    },
  ],
  cronograma: [
    {
      inicio: '2026-11-16',
      fim: '2026-12-18',
      texto: 'Inscrições pela internet',
    },
    {
      inicio: '2026-12-21',
      texto: 'Vencimento do boleto da taxa de inscrição',
    },
    {
      inicio: '2027-01-08',
      texto: 'Consulta da situação da inscrição',
    },
    {
      inicio: '2027-01-22',
      texto: 'Consulta do local e horário da prova',
    },
    {
      inicio: '2027-01-31',
      texto: 'Prova objetiva, em Itajaí',
      provavel: true,
    },
  ],
  inscricoes: {
    inicio: '2026-11-16',
    fim: '2026-12-18',
  },
  cargos: [
    {
      codigo: '1',
      nome: 'Contador',
      nivel: 'superior',
      salario: 'EP1/ R$ 11.569,13',
      carga: '40 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino superior completo em Ciências Contábeis com registro no CRC.'],
      vagas: 'CR',
      fases: [],
    },
    {
      codigo: '2',
      nome: 'Médico(a) Veterinário(a)',
      nivel: 'superior',
      salario: 'EP1/ R$ 11.569,13',
      carga: '40 horas semanais',
      taxa: 'R$ 80,00',
      requisitos: ['Ensino superior completo em Medicina Veterinária e registro no CRMV.'],
      vagas: 'CR',
      fases: [],
    },
  ],
  provas: [
    {
      nivel: 'superior',
      materias: [
        {
          nome: 'Língua Portuguesa',
          questoes: 10,
          valor: 2.5,
          total: 25.0,
        },
        {
          nome: 'Matemática',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Gerais',
          questoes: 5,
          valor: 2.5,
          total: 12.5,
        },
        {
          nome: 'Conhecimentos Específicos',
          questoes: 20,
          valor: 2.5,
          total: 50.0,
        },
      ],
    },
  ],
  notaMinima:
    'Total de pontos igual ou superior a 50 na prova objetiva, numa escala de 0 a 100 (item 7.3). Questões com 4 alternativas.',
  retificacoes: [
    {
      data: '2026-11-13',
      titulo: 'Retificação nº 01 do Edital de Abertura',
      resumo: 'Republica a Tabela I (empregos, referência salarial, requisitos e taxa).',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/125/anexos/fa87c5b7-cab4-4f2c-83c5-187804cd165e.pdf',
    },
    {
      data: '2026-12-01',
      titulo: 'Retificação nº 02 do Edital de Abertura',
      resumo:
        'Exclui os seis empregos de Analista Ambiental (Engenharia Agrônoma, Ambiental, Civil, Florestal, Geologia e Sanitarista); quem pagou pode pedir o reembolso de 02/12/2026 a 02/02/2027. Ficam Contador e Médico(a) Veterinário(a).',
      url: 'https://anexos-r2.selecao.net.br/uploads/815/concursos/125/anexos/8ed2f1ea-4372-4bbf-9893-73d4ff986dd4.pdf',
    },
  ],
};
