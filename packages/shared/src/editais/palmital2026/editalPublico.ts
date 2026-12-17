/**
 * D77: o edital público de Palmital, montado dos dados que o app já usa (D45), sem mudar nada:
 * quadro de cargos, requisitos (citação literal do Anexo I), datas, matérias e fases.
 */
import type { EditalPublico } from '../editalPublico.js';
import {
  CARGOS_PALMITAL,
  DATAS_PALMITAL,
  EDITAL_PALMITAL,
  MATERIAS_POR_NIVEL,
  PERGUNTAS_GERAIS,
  type NivelCargo,
} from './cargos.js';

const GERAIS = new Set(PERGUNTAS_GERAIS.map((p) => p.id));
const NIVEIS: NivelCargo[] = ['superior', 'medio', 'fundamental'];
const inscricoes = DATAS_PALMITAL.find((d) => d.fonte === 'Item 5.3')!;

export const EDITAL_PUBLICO_PALMITAL: EditalPublico = {
  orgao: 'Prefeitura Municipal de Palmital',
  numero: 'Concurso Público nº 01/2026',
  banca: EDITAL_PALMITAL.banca,
  publicacao: EDITAL_PALMITAL.publicacao,
  regime: EDITAL_PALMITAL.regime,
  validade: EDITAL_PALMITAL.validade,
  links: [
    {
      titulo: 'Página do concurso na FAU (edital, anexos e retificações)',
      url: EDITAL_PALMITAL.site,
    },
  ],
  cronograma: DATAS_PALMITAL.map((d) => ({
    inicio: d.inicio,
    ...(d.fim ? { fim: d.fim } : {}),
    texto: d.texto,
    ...(d.provavel ? { provavel: true } : {}),
  })),
  inscricoes: { inicio: inscricoes.inicio, fim: inscricoes.fim! },
  cargos: CARGOS_PALMITAL.map((c) => ({
    codigo: String(c.codigo),
    nome: c.nome,
    nivel: c.nivel,
    vagas: c.vagas,
    salario: c.remuneracao,
    carga: c.carga,
    taxa: c.taxa,
    requisitos: [
      ...c.perguntas.filter((p) => !GERAIS.has(p.id)).map((p) => p.citacao),
      ...c.avisos.map((a) => a.texto),
    ],
    fases: c.fases.map((f) => ({ nome: f.nome, carater: f.carater, detalhe: f.detalhe })),
    notaMinima: `Nota final: ${c.notaFinal.texto}`,
  })),
  provas: NIVEIS.map((nivel) => ({
    nivel,
    materias: MATERIAS_POR_NIVEL[nivel].map((m) => ({
      nome: m.nome,
      questoes: m.questoes,
      valor: m.valor,
      total: m.total,
      ...(m.nota ? { nota: m.nota } : {}),
    })),
  })),
  retificacoes: [
    {
      data: '2026-11-18',
      titulo: 'Retificação do edital de abertura: prova de títulos',
      resumo:
        'Novo prazo do formulário da prova de títulos: das 9h de 18/02 às 23h59 de 20/02/2027 (item 12.3).',
    },
  ],
};
