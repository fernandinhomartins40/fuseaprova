/**
 * D100: autorais de Gramado-RS 2026 (Consulplan, 4 alternativas), à mão. "Legislação" é bloco próprio
 * no edital: entra na disciplina `gerais`. Espanhol e Música têm assunto só do cargo, para as
 * questões não aparecerem aos outros professores. Arquivos em `dados/autorais/gramado-rs-2026/`.
 */
import type { AssuntoAutoral, PacoteEdital } from '../pacote.js';

/** Professores e demais cargos de nível superior; 17 e 18 são os monitores. */
const MAGISTERIO = Array.from({ length: 16 }, (_, i) => i + 1);

const regra = (
  disciplina: AssuntoAutoral['disciplina'],
  slug: string,
  nome: string,
  cargos: AssuntoAutoral['cargos'],
): PacoteEdital['assuntosAutorais'] => ({ [slug]: { disciplina, slug, nome, cargos } });

export const ASSUNTOS_AUTORAIS_GRAMADO: PacoteEdital['assuntosAutorais'] = {
  ...regra(
    'gerais',
    'aut-gramado-magisterio',
    'Plano de Carreira do Magistério de Gramado (Lei 4.200/2023)',
    MAGISTERIO,
  ),
  ...regra(
    'gerais',
    'aut-gramado-sistema-ensino',
    'Sistema Municipal de Ensino e PME de Gramado',
    MAGISTERIO,
  ),
  ...regra(
    'gerais',
    'aut-gramado-servidores',
    'Regime Jurídico e Lei Orgânica de Gramado',
    'todos',
  ),
  ...regra(
    'gerais',
    'aut-gramado-monitor',
    'Cargos de Monitor em Gramado (Lei 2.914/2011)',
    [17, 18],
  ),
  ...regra('especificos', 'aut-espanhol-docencia', 'Espanhol: língua, cultura e ensino', [7]),
  ...regra('especificos', 'aut-musica-educacao', 'Música: teoria, história e educação musical', [
    12,
  ]),
};
