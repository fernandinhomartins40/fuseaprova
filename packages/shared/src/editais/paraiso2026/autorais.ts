/**
 * D82: autorais de Paraíso-SP 2026 (GL Consultoria) e temas do edital (D54), à mão. Primeiro os
 * cargos que cabem num bloco comum de conteúdo: Guarda Municipal (13) e os três de condução
 * (Tratorista 5, Motorista 16, Operador de Máquinas 17, mesmo núcleo comum de trânsito). As
 * questões (dados/autorais/paraiso-sp-2026/) são as mesmas autorais de Sengés (guarda) e de União
 * do Oeste (trânsito), conferidas com o conteúdo programático deste edital.
 */
import type { AssuntoAutoral, PacoteEdital } from '../pacote.js';
import type { SlugDisciplina } from '../../dominio.js';

const GUARDA = 13;
const CONDUCAO = [5, 16, 17];
const novo = (slug: string, nome: string, cargos: readonly number[]): AssuntoAutoral => ({
  disciplina: 'especificos',
  slug,
  nome,
  cargos,
});
const guarda = (tema: string, nome: string) =>
  novo(`aut-paraiso-gcm-${tema}`, `Guarda Municipal: ${nome}`, [GUARDA]);
const conducao = (tema: string, nome: string) => novo(`aut-paraiso-${tema}`, nome, CONDUCAO);

const LISTA: readonly AssuntoAutoral[] = [
  guarda('estatuto-guardas', 'Lei 13.022/2014 e CF, art. 144'),
  guarda('constituicao-leis', 'CF, Maria da Penha, PcD e atuação da guarda'),
  guarda('direitos-fundamentais', 'direitos fundamentais (CF, art. 5º)'),
  guarda('estatuto-desarmamento', 'Estatuto do Desarmamento'),
  guarda('codigo-penal', 'Código Penal'),
  guarda('flagrante-abuso', 'prisão em flagrante e abuso de autoridade'),
  guarda('eca-idoso', 'ECA e Estatuto da Pessoa Idosa'),
  guarda('susp-direitos-humanos', 'Susp e direitos humanos'),
  guarda('transito', 'trânsito'),
  conducao('transito-circulacao', 'Trânsito: sistema, sinalização e circulação'),
  conducao('transito-infracoes', 'Trânsito: habilitação, infrações e crimes'),
  conducao('direcao-defensiva', 'Direção defensiva'),
  conducao('veiculo-ambiente-cidadania', 'Funcionamento do veículo, meio ambiente e cidadania'),
  novo('aut-paraiso-primeiros-socorros', 'Primeiros socorros', [...CONDUCAO, GUARDA]),
];

export const ASSUNTOS_AUTORAIS_PARAISO: PacoteEdital['assuntosAutorais'] = Object.fromEntries(
  LISTA.map((a) => [a.slug, a]),
);

const doCargo = (c: number) =>
  LISTA.filter((a) => (a.cargos as number[]).includes(c)).map((a) => a.slug);

/** Português, Matemática/Raciocínio Lógico e Conhecimentos Gerais do edital 001/2026. */
const MEDIO: Readonly<Record<Exclude<SlugDisciplina, 'especificos'>, readonly string[]>> = {
  portugues: [
    'interpretacao-de-texto',
    'generos-textuais',
    'ortografia',
    'acentuacao-grafica',
    'fonetica-e-fonologia',
    'formacao-de-palavras',
    'classes-de-palavras',
    'sintaxe',
    'semantica',
    'pontuacao',
    'concordancia-verbal',
    'concordancia-nominal',
    'regencia',
    'crase',
    'funcoes-da-linguagem',
    'figuras-de-linguagem',
    'coesao-e-coerencia',
  ],
  matematica: [
    'operacoes-e-problemas',
    'equacoes-e-funcoes',
    'regra-de-tres',
    'porcentagem',
    'matematica-financeira',
    'razao-e-proporcao',
    'probabilidade-e-contagem',
    'estatistica-basica',
    'geometria',
    'raciocinio-logico',
  ],
  gerais: ['atualidades', 'cultura-brasileira', 'ciencia-e-tecnologia', 'politica-e-economia'],
};
const FUNDAMENTAL: typeof MEDIO = {
  portugues: [
    'interpretacao-de-texto',
    'ortografia',
    'acentuacao-grafica',
    'fonetica-e-fonologia',
    'formacao-de-palavras',
    'classes-de-palavras',
    'concordancia-verbal',
    'concordancia-nominal',
    'pontuacao',
  ],
  matematica: [
    'operacoes-e-problemas',
    'fracoes-e-decimais',
    'razao-e-proporcao',
    'porcentagem',
    'regra-de-tres',
    'matematica-financeira',
    'equacoes-e-funcoes',
    'geometria',
    'raciocinio-logico',
  ],
  gerais: MEDIO.gerais,
};

/**
 * Só os cargos com autorais por enquanto; os outros 49 seguem com o aviso D81 até terem a lista.
 * O específico dos cargos de condução inclui ainda operação de máquinas e transporte coletivo
 * (núcleo aplicado), que ficam para o próximo lote.
 */
export const TEMAS_DO_EDITAL_PARAISO: PacoteEdital['temasDoEdital'] = {
  5: { ...FUNDAMENTAL, especificos: doCargo(5) },
  13: { ...MEDIO, especificos: ['direito-constitucional', ...doCargo(13)] },
  16: { ...MEDIO, especificos: doCargo(16) },
  17: { ...MEDIO, especificos: doCargo(17) },
};
