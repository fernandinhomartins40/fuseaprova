/**
 * D46: foco no cargo. As questões de uma área vêm de provas de muitos cargos (a Saúde superior
 * junta médico, veterinário, psicólogo, dentista...). A profissão de cada prova sai do nome do
 * cargo da prova, e a trilha e o simulado do aluno usam as questões das provas da profissão do
 * cargo dele. Nome sem regra fica sem profissão: a questão não entra no foco de ninguém.
 */

export const PROFISSOES = [
  // Saúde, nível superior
  'medicina', // médico generalista: Clínico Geral, PSF, "Médico 40 horas"
  'ginecologia',
  'pediatria',
  'medicina_especialidade', // as outras especialidades médicas
  'veterinaria',
  'enfermagem',
  'psicologia',
  'odontologia',
  'farmacia',
  'fisioterapia',
  'fonoaudiologia',
  'nutricao',
  'terapia_ocupacional',
  // Saúde, nível médio e técnico
  'tecnico_enfermagem',
  'acs',
  'endemias',
  'saneamento',
  'vigilancia_saude',
  'radiologia',
  'farmacia_tecnico',
  'saude_bucal',
  // Social e educação
  'servico_social',
  'educador_social',
  'professor',
  'educacao_fisica', // professor, profissional e educador físico
  'libras',
  'apoio_escolar', // auxiliar de sala e de ensino, segundo professor, monitor
  'gestao_escolar', // orientador, supervisor e coordenador pedagógico
  'direito',
  // Administrativo
  'administrativo',
  'administracao',
  'contabilidade',
  'controle_interno',
  'licitacao',
  'fiscal_tributos',
  'fiscal_obras',
  'ti',
  'jornalismo',
  'arquitetura',
  'engenharia_civil',
  'agronomia',
  'tecnico_agricola',
  'meio_ambiente',
  // Operacional e serviços gerais
  'motorista',
  'operador_maquinas',
  'mecanico',
  'eletricista',
  'pedreiro',
  'vigia',
  'guarda_municipal', // guarda civil municipal (Lei 13.022/2014)
  'coletor',
  'servicos_gerais',
  'merenda',
  'encanador',
  'almoxarife',
] as const;
export type Profissao = (typeof PROFISSOES)[number];

/**
 * D64: o tema do edital de um médico sem questões próprias (Dermatologia, Cirurgia) usa também as dos
 * especialistas. Ginecologia e pediatria ficam fora: são cargos próprios.
 */
export const FAMILIA_MEDICA: readonly Profissao[] = ['medicina', 'medicina_especialidade'];

/** Minúsculas, sem acento e com espaços simples ("Médico  Veterinário" → "medico veterinario"). */
export function normalizarNomeDeCargo(nome: string): string {
  return nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

/**
 * A primeira regra que casar decide. As exceções vêm antes das regras gerais: "Médico Veterinário"
 * não é medicina, "Psicopedagogo" não é psicologia nem professor, "Auxiliar de Dentista" é saúde
 * bucal, e professor de educação física, arte ou Libras não é o professor do edital.
 */
const REGRAS: readonly (readonly [RegExp, Profissao | null])[] = [
  [/veterinari/, 'veterinaria'],
  [/psicopedagog/, null],
  [/engenheir[oa] (agronom|agricola)/, 'agronomia'],
  [/engenheir[oa] ambiental/, 'meio_ambiente'],
  [/engenheir[oa] civil/, 'engenharia_civil'],
  [/engenheir/, null],
  // D75: cargos que antes ficavam sem profissão; nenhum é do edital de Palmital.
  [/educacao fisica|educador(a)? fisic/, 'educacao_fisica'],
  [/\blibras\b|brasileiras? de sinais/, 'libras'],
  [/segundo professor/, 'apoio_escolar'],
  [/professor.*\b(artes?|libras)\b|educacao fisica|desportiv|esporte/, null],
  [/terapeuta ocupacional/, 'terapia_ocupacional'],
  // D64: o generalista não é o especialista. Especialidade sem nome na lista cai na última regra.
  [/\bmedic[oa]\b.*(ginecolog|obstetr)/, 'ginecologia'],
  [/\bmedic[oa]\b.*pediatr/, 'pediatria'],
  [/\bmedic[oa]\b.*\b(clinic[oa]|generalista|familia|psf|esf|plantonista)\b/, 'medicina'],
  [/^medic[oa]([ /-]+(i{1,3}|iv|v|\d+ ?(h|hs|horas)?))*$/, 'medicina'],
  [/\bmedic[oa]\b/, 'medicina_especialidade'],
  [/(tecnic[oa]|auxiliar) (de|em) enfermagem/, 'tecnico_enfermagem'],
  [/enfermeir/, 'enfermagem'],
  [/psicolog/, 'psicologia'],
  [
    /saude bucal|consultorio (dentario|odontologico)|higiene dental|auxiliar de dentista/,
    'saude_bucal',
  ],
  [/odontolog|dentista/, 'odontologia'],
  [/(atendente|tecnic[oa]|auxiliar|assistente) (de|em) farmacia/, 'farmacia_tecnico'],
  [/farmaceutic|bioquimic/, 'farmacia'],
  [/fisioterapeut/, 'fisioterapia'],
  [/fonoaudiolog/, 'fonoaudiologia'],
  [/nutricionist/, 'nutricao'],
  [/agente comunitari[oa] de saude/, 'acs'],
  [/endemias/, 'endemias'],
  [/saneamento/, 'saneamento'],
  [/vigilancia (em saude|sanitaria)/, 'vigilancia_saude'],
  [/radiolog|raio[ -]?x/, 'radiologia'],
  [/assistente social/, 'servico_social'],
  [/educador(a)? social|cuidador|mae social|orientador(a)? social/, 'educador_social'],
  [/^professor|pedagog|educador(a)? infantil/, 'professor'],
  [/controle interno|controlador interno/, 'controle_interno'],
  [/contador|contabil/, 'contabilidade'],
  [/licitac/, 'licitacao'],
  [/fiscal de obras/, 'fiscal_obras'],
  [/tribut|auditor fiscal/, 'fiscal_tributos'],
  [/informatica|tecnologia da informacao|analista de sistemas/, 'ti'],
  [/jornalist/, 'jornalismo'],
  [/arquitet/, 'arquitetura'],
  [/tecnico agricola|agropecuaria/, 'tecnico_agricola'],
  [/ambiental|meio ambiente|florestal/, 'meio_ambiente'],
  [/^administrador|recursos humanos/, 'administracao'],
  [/(auxiliar|agente|assistente|oficial|tecnico) admini?strativ/, 'administrativo'],
  [/eletricista/, 'eletricista'],
  [/mecanic/, 'mecanico'],
  [/motorista/, 'motorista'],
  [
    /operador de (maquina|rolo|escavadeira|retroescavadeira|motoniveladora|equipamento)/,
    'operador_maquinas',
  ],
  [/pedreiro/, 'pedreiro'],
  [/guarda (civil )?municipal|guarda civil|\bgcm\b|agente de seguranca municipal/, 'guarda_municipal'],
  [/^vigia|vigilante/, 'vigia'],
  [/\bgari\b|coletor/, 'coletor'],
  [
    /servicos gerais|ajudante geral|auxiliar operacional|agente operacional|agente de operacao|zelador|servente escolar|limpeza/,
    'servicos_gerais',
  ],
  // D75: por último, para só pegar o nome que nenhuma regra acima conhece.
  [/auxiliar de (sala|ensino|creche)|apoio escolar|profissional de apoio|monitor/, 'apoio_escolar'],
  [/(orientador|supervisor|administrador)(a)? (educacional|escolar|pedagogic)|coordenador(a)? pedagogic/, 'gestao_escolar'],
  [/^advogad|procurador|juridic/, 'direito'],
  [/sanitari/, 'vigilancia_saude'],
  [/merendeir|cozinheir|preparacao de alimentos/, 'merenda'],
  [/encanador|leiturista/, 'encanador'],
  [/almoxarife/, 'almoxarife'],
];

/** Profissão de um cargo pelo nome (o da prova de origem ou o de um cargo genérico do app). */
export function profissaoDoNomeDeCargo(nome: string | null | undefined): Profissao | null {
  if (!nome) return null;
  const n = normalizarNomeDeCargo(nome);
  for (const [regra, profissao] of REGRAS) if (regra.test(n)) return profissao;
  return null;
}
