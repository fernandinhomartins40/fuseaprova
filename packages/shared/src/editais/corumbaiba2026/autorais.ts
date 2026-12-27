/**
 * D101: autorais de Corumbaíba-GO 2026 (Itame, 4 alternativas), à mão, para os cargos
 * com pouca questão da banca. Arquivos em `dados/autorais/corumbaiba-go-2026/`. O Estatuto do
 * município não entrou: o portal oficial recusa a leitura e não dá para confirmar o texto em vigor.
 */
import type { PacoteEdital } from '../pacote.js';

const regra = (slug: string, nome: string, cargos: number[]): PacoteEdital['assuntosAutorais'] => ({
  [slug]: { disciplina: 'especificos', slug, nome, cargos },
});

export const ASSUNTOS_AUTORAIS_CORUMBAIBA: PacoteEdital['assuntosAutorais'] = {
  ...regra('aut-eletricista-oficio', 'Eletricista: instalações, motores e NR-10', [12]),
  ...regra('aut-encanador-oficio', 'Encanador: água, esgoto e manutenção', [13]),
  ...regra('aut-cuidador-idosos', 'Cuidador de Idosos: cuidados, direitos e ILPI', [20]),
  // Os nove cargos da prova de alfabetizado têm o mesmo conteúdo específico no edital.
  ...regra(
    'aut-corumbaiba-rotina-servico',
    'Segurança, organização e convivência no serviço',
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
  ),
};
