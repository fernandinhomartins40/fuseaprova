/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sapucaia-do-sul-rs-2026/edital.json. Não edite à mão. */
import type { EditalPublico } from '../editalPublico.js';

/** D77: edital público de Prefeitura de Sapucaia do Sul-RS (INQC), conferido nos PDFs de dados/editais/sapucaia-do-sul-rs-2026/. */
export const EDITAL_PUBLICO_SAPUCAIA_DO_SUL: EditalPublico = {
  "orgao": "Prefeitura Municipal de Sapucaia do Sul",
  "numero": "Concurso Público, Edital nº 01/2026 (Guarda Municipal)",
  "banca": "INQC",
  "publicacao": "2026-12-09",
  "regime": "Estatutário, conforme a Lei Municipal nº 2.669/2004 e a Lei Complementar Municipal nº 27/2025 (item 1.8).",
  "validade": "2 anos a contar da homologação, prorrogável (item 1.3).",
  "links": [
    {
      "titulo": "Página do concurso no INQC",
      "url": "https://ps-adm-785.selecao.net.br/informacoes/12/"
    }
  ],
  "cronograma": [
    {
      "inicio": "2026-12-09",
      "texto": "Publicação do edital"
    },
    {
      "inicio": "2026-12-10",
      "fim": "2026-12-12",
      "texto": "Impugnações ao edital"
    },
    {
      "inicio": "2026-12-15",
      "fim": "2026-12-16",
      "texto": "Pedido de isenção da taxa de inscrição"
    },
    {
      "inicio": "2026-12-16",
      "fim": "2027-01-17",
      "texto": "Inscrições"
    },
    {
      "inicio": "2027-01-18",
      "texto": "Último dia para pagar o boleto e entregar laudo PcD e comprovante do Tribunal do Júri"
    },
    {
      "inicio": "2027-02-03",
      "texto": "Resultado final das inscrições homologadas"
    },
    {
      "inicio": "2027-02-19",
      "texto": "Cartão de Convocação de Etapa (CCE), com local e horário da prova"
    },
    {
      "inicio": "2027-02-28",
      "texto": "Prova objetiva, às 9h",
      "provavel": true
    },
    {
      "inicio": "2027-02-28",
      "texto": "Gabarito preliminar da prova objetiva",
      "provavel": true
    },
    {
      "inicio": "2027-03-15",
      "texto": "Resultado final da prova objetiva e convocação para o exame toxicológico",
      "provavel": true
    }
  ],
  "inscricoes": {
    "inicio": "2026-12-16",
    "fim": "2027-01-17"
  },
  "cargos": [
    {
      "codigo": "1",
      "nome": "Guarda Municipal",
      "nivel": "medio",
      "salario": "R$ 2.830,59",
      "carga": "40 horas semanais",
      "taxa": "R$ 110,00",
      "requisitos": [
        "Ensino Médio Completo + CNH (Carteira Nacional de Habilitação cat. AB)"
      ],
      "vagas": "15 (14 AC + 1 PcD)",
      "fases": [
        {
          "nome": "Exame toxicológico",
          "carater": "Eliminatório",
          "detalhe": "2ª etapa, para os classificados dentro do corte da prova objetiva (item 10)."
        },
        {
          "nome": "Teste de aptidão física (TAF)",
          "carater": "Eliminatório",
          "detalhe": "3ª etapa, para os aptos no exame toxicológico (item 11 e Anexo III)."
        },
        {
          "nome": "Avaliação psicológica",
          "carater": "Eliminatório",
          "detalhe": "4ª etapa, para os aptos no TAF (item 12)."
        },
        {
          "nome": "Investigação social",
          "carater": "Eliminatório",
          "detalhe": "5ª etapa, para os recomendados na avaliação psicológica (item 13)."
        },
        {
          "nome": "Curso de formação",
          "carater": "classificatório e eliminatório",
          "detalhe": "6ª etapa (item 14)."
        }
      ]
    }
  ],
  "provas": [
    {
      "nivel": "medio",
      "materias": [
        {
          "nome": "Língua Portuguesa",
          "questoes": 15,
          "valor": 1,
          "total": 15
        },
        {
          "nome": "Raciocínio Lógico e Matemática",
          "questoes": 5,
          "valor": 1,
          "total": 5
        },
        {
          "nome": "Noções de Legislação",
          "questoes": 5,
          "valor": 1,
          "total": 5
        },
        {
          "nome": "Informática",
          "questoes": 5,
          "valor": 1,
          "total": 5
        },
        {
          "nome": "Conhecimentos Específicos",
          "questoes": 20,
          "valor": 2,
          "total": 40
        }
      ]
    }
  ],
  "notaMinima": "No mínimo 50% dos pontos da prova objetiva (35 de 70) e não zerar nenhuma disciplina (item 8.9).",
  "retificacoes": []
};
