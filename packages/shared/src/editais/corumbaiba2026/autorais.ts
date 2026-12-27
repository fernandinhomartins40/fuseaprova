/**
 * D101: autorais de Corumbaíba-GO 2026 (Itame, 4 alternativas), à mão, para os três cargos de ofício
 * com pouca questão da banca. Arquivos em `dados/autorais/corumbaiba-go-2026/`. O Estatuto do
 * município não entrou: o portal oficial recusa a leitura e não dá para confirmar o texto em vigor.
 */
import type { PacoteEdital } from '../pacote.js';

const regra = (slug: string, nome: string, cargo: number): PacoteEdital['assuntosAutorais'] => ({
  [slug]: { disciplina: 'especificos', slug, nome, cargos: [cargo] },
});

export const ASSUNTOS_AUTORAIS_CORUMBAIBA: PacoteEdital['assuntosAutorais'] = {
  ...regra('aut-eletricista-oficio', 'Eletricista: instalações, motores e NR-10', 12),
  ...regra('aut-encanador-oficio', 'Encanador: água, esgoto e manutenção', 13),
  ...regra('aut-cuidador-idosos', 'Cuidador de Idosos: cuidados, direitos e ILPI', 20),
};
