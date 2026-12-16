/**
 * Dados que o comando `concurso:montar` da API grava ao abrir um concurso. Ficam fora de `./index.ts`
 * porque levam o conteúdo programático inteiro, que só esse comando usa.
 */
import type { AreaCargo, Escolaridade } from '../dominio.js';
import { MONTAGEM_ITAPEMA_2026 } from './itapema2026/montagem.js';

type PorBloco = { portugues: number; matematica: number; gerais: number; especificos: number };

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
  dataProva: string;
  links: { titulo: string; url: string }[];
  cargos: CargoDaMontagem[];
}

export const MONTAGENS: readonly MontagemConcurso[] = [MONTAGEM_ITAPEMA_2026];
