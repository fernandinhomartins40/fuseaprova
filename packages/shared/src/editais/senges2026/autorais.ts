/**
 * D82: autorais de Sengés-PR 2026 (UniFil) e temas do edital (D54), à mão. A banca tem só 31
 * questões de Guarda; as autorais (dados/autorais/senges-pr-2026/) completam a meta de 200. As
 * chaves começam com `aut-senges-` (e não `senges-`) para não irem à unidade "Leis de Sengés".
 */
import type { AssuntoAutoral, PacoteEdital } from '../pacote.js';

const novo = (slug: string, nome: string): AssuntoAutoral => ({
  disciplina: 'especificos',
  slug,
  nome,
  cargos: 'todos',
});

export const ASSUNTOS_AUTORAIS_SENGES: PacoteEdital['assuntosAutorais'] = {
  'aut-senges-estatuto-guardas': novo(
    'aut-senges-estatuto-guardas',
    'Guarda Civil: Lei 13.022/2014 e CF, art. 144',
  ),
  'aut-senges-direitos-fundamentais': novo(
    'aut-senges-direitos-fundamentais',
    'Guarda Civil: direitos fundamentais (CF, arts. 5º e 6º)',
  ),
  'aut-senges-estatuto-desarmamento': novo(
    'aut-senges-estatuto-desarmamento',
    'Guarda Civil: Estatuto do Desarmamento',
  ),
  'aut-senges-codigo-penal': novo('aut-senges-codigo-penal', 'Guarda Civil: Código Penal'),
  'aut-senges-flagrante-abuso': novo(
    'aut-senges-flagrante-abuso',
    'Guarda Civil: prisão em flagrante e abuso de autoridade',
  ),
  'aut-senges-eca-idoso': novo(
    'aut-senges-eca-idoso',
    'Guarda Civil: ECA e Estatuto da Pessoa Idosa',
  ),
  'aut-senges-drogas-ambiental': novo(
    'aut-senges-drogas-ambiental',
    'Guarda Civil: Lei de Drogas e crimes ambientais',
  ),
  'aut-senges-susp-direitos-humanos': novo(
    'aut-senges-susp-direitos-humanos',
    'Guarda Civil: Susp e direitos humanos',
  ),
  'aut-senges-transito': novo('aut-senges-transito', 'Guarda Civil: trânsito e direção defensiva'),
};

/** Anexo do edital 001/2026, nível médio, e o específico do cargo 1 (Guarda Civil Municipal). */
export const TEMAS_DO_EDITAL_SENGES: PacoteEdital['temasDoEdital'] = {
  1: {
    portugues: [
      'interpretacao-de-texto',
      'coesao-e-coerencia',
      'classes-de-palavras',
      'sintaxe',
      'concordancia-nominal',
      'concordancia-verbal',
      'crase',
      'pontuacao',
      'acentuacao-grafica',
    ],
    matematica: [
      'operacoes-e-problemas',
      'fracoes-e-decimais',
      'comum-conjuntos',
      'matrizes-e-determinantes',
      'raciocinio-logico',
      'equacoes-e-funcoes',
      'probabilidade-e-contagem',
      'regra-de-tres',
      'razao-e-proporcao',
      'porcentagem',
      'estatistica-basica',
      'geometria',
      'sequencias',
    ],
    gerais: [
      'geografia-do-brasil',
      'historia-do-brasil',
      'historia-e-geografia-do-parana',
      'realidade-municipal',
      'atualidades',
      'politica-e-economia',
      'meio-ambiente',
      'ciencia-e-tecnologia',
    ],
    // Os temas do específico estão todos nas autorais (o resto do banco não é da guarda).
    especificos: ['direito-constitucional', ...Object.keys(ASSUNTOS_AUTORAIS_SENGES)],
  },
};
