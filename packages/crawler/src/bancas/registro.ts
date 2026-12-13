import type { AdaptadorBanca } from './tipos.js';

/** Adaptadores disponíveis. Cada banca nova entra aqui (uma linha) com o seu `bancas/<slug>/`. */
const ADAPTADORES: AdaptadorBanca[] = [];

export const adaptadoresDisponiveis = (): string[] => ADAPTADORES.map((a) => a.slug);

export function obterAdaptador(
  slug: string,
  lista: AdaptadorBanca[] = ADAPTADORES,
): AdaptadorBanca {
  const a = lista.find((x) => x.slug === slug);
  if (!a) {
    const ok = lista.map((x) => x.slug).join(', ') || 'nenhuma ainda';
    throw new Error(`Banca "${slug}" sem coletor. Disponíveis: ${ok}.`);
  }
  return a;
}
