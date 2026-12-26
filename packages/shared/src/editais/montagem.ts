/** Dados que o comando `concurso:montar` da API grava ao abrir um concurso (D74). */
import type { AreaCargo, Escolaridade } from '../dominio.js';
import type { Profissao } from '../profissoes.js';
import type { EditalPublico } from './editalPublico.js';

export type PorBloco = {
  portugues: number;
  matematica: number;
  gerais: number;
  especificos: number;
};

export interface CargoDaMontagem {
  nome: string;
  area: AreaCargo;
  escolaridade: Escolaridade;
  vagas: number | null;
  distribuicao: PorBloco & { pesos: PorBloco };
  conteudoProgramatico: string;
}

export interface MontagemConcurso {
  /** O mesmo slug do `PacoteEdital`. */
  slug: string;
  nome: string;
  banca: string;
  orgao: string;
  municipio: string;
  uf: string;
  ano: number;
  /** null = sem data (ainda não marcada ou suspensa). */
  dataProva: string | null;
  links: { titulo: string; url: string }[];
  cargos: CargoDaMontagem[];
  /** D77: o edital público (página do concurso); vai para `concursos.edital`. */
  edital?: EditalPublico;
}

/** Um cargo do edital numa linha só (D75): código, dados do quadro e de onde vêm as questões. */
export interface CargoDoEdital<Prova extends string> {
  codigo: number;
  nome: string;
  area: AreaCargo;
  /** D46: profissões cujas provas alimentam o foco do cargo. */
  profissoes: readonly Profissao[];
  escolaridade: Escolaridade;
  /** null = só cadastro de reserva. */
  vagas: number | null;
  prova: Prova;
}

type Textos = Readonly<Record<string, string>>;

/** Matéria que a prova não tem fica com 0 questão (o peso tem de ser positivo, mas não é usado). */
export function montarCargo<P extends string>(
  c: Omit<CargoDoEdital<P>, 'codigo' | 'profissoes'>,
  provas: Readonly<
    Record<P, Readonly<Partial<Record<keyof PorBloco, { questoes: number; peso: number }>>>>
  >,
  comuns: Textos,
  especificos: string,
): CargoDaMontagem {
  const p = provas[c.prova];
  const de = (campo: 'questoes' | 'peso', falta: number): PorBloco => ({
    portugues: p.portugues?.[campo] ?? falta,
    matematica: p.matematica?.[campo] ?? falta,
    gerais: p.gerais?.[campo] ?? falta,
    especificos: p.especificos?.[campo] ?? falta,
  });
  return {
    nome: c.nome,
    area: c.area,
    escolaridade: c.escolaridade,
    vagas: c.vagas,
    distribuicao: { ...de('questoes', 0), pesos: de('peso', 1) },
    conteudoProgramatico: [
      `Conhecimentos Específicos: ${especificos}`,
      ...Object.entries(comuns).map(([nome, texto]) => `${nome}: ${texto}`),
    ].join('\n\n'),
  };
}

/** Código do cargo → um campo dele, como o `PacoteEdital` pede. */
export function porCodigo<C extends { codigo: number }, K extends keyof C>(
  cargos: readonly C[],
  campo: K,
): Record<number, C[K]> {
  return Object.fromEntries(cargos.map((c) => [c.codigo, c[campo]]));
}
