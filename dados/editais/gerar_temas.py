"""
D81/D82: gera `temas.ts` (temasDoEdital do pacote) a partir do conteúdo programático de `edital.json`.

Cada tema do edital é ligado a um slug de assunto do app por palavra-chave (REGRAS). As listas saem na ordem
em que o tema aparece no edital. Depois de gerar, confira o arquivo e rode o gerador do pacote de novo
(gerar_pacote.py ou gerar_pacote_c.py), que importa o temas.ts quando ele existe.

Uso (na raiz do repositório):
    python -I -X utf8 dados/editais/gerar_temas.py <slug> [<slug>...]
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
EDITAIS = RAIZ / 'packages/shared/src/editais'

P, M, G, E = 'portugues', 'matematica', 'gerais', 'especificos'

# (expressão sem acento e em minúsculas, disciplina, slug)
REGRAS = [
    # Português
    (r'interpreta|compreensao de texto|leitura e compreensao', P, 'interpretacao-de-texto'),
    (r'coesao|coerencia', P, 'coesao-e-coerencia'),
    (r'fonetica|fonologia|encontros? vocalic|digrafo|silab', P, 'fonetica-e-fonologia'),
    (r'ortografia', P, 'ortografia'),
    (r'acentua', P, 'acentuacao-grafica'),
    (r'classes de palavras|classes gramaticais|substantivo|adjetivo|pronome|verbo|adverbio|preposic|conjunc', P, 'classes-de-palavras'),
    (r'sintaxe|analise sintatica|oracao|oracoes|periodo composto|termos da oracao|colocacao pronominal', P, 'sintaxe'),
    (r'concordancia', P, 'concordancia-verbal'),
    (r'concordancia', P, 'concordancia-nominal'),
    (r'regencia', P, 'regencia'),
    (r'crase', P, 'crase'),
    (r'sinonim|antonim|significacao|semantica|sentido proprio|homonim|paronim|polissemia', P, 'semantica'),
    (r'generos? textua|tipolog|tipos de texto', P, 'generos-textuais'),
    (r'pontuacao', P, 'pontuacao'),
    (r'formacao de palavras|estrutura das palavras', P, 'formacao-de-palavras'),
    (r'figuras? de linguagem|linguagem figurada', P, 'figuras-de-linguagem'),
    (r'variac\w* linguistic|variedades linguisticas', P, 'variacao-linguistica'),
    (r'funcoes da linguagem', P, 'funcoes-da-linguagem'),
    # Matemática
    (r'situacoes?-problema|numeros (inteiros|naturais|racionais|reais)|operacoes|expressoes numericas|mmc|mdc', M, 'operacoes-e-problemas'),
    (r'fracoes|decimais|numeros racionais', M, 'fracoes-e-decimais'),
    (r'porcentagem|percentu', M, 'porcentagem'),
    (r'juros|matematica financeira|descontos?', M, 'matematica-financeira'),
    (r'regra de tres', M, 'regra-de-tres'),
    (r'razao|proporc|grandezas', M, 'razao-e-proporcao'),
    (r'equac|inequac|funcao|funcoes|sistemas? (de|lineares)', M, 'equacoes-e-funcoes'),
    (r'geometri|area|perimetro|volume|unidades de medida|sistema metrico|medidas', M, 'geometria'),
    (r'tabelas|graficos|estatistica|media aritmetica|moda|mediana', M, 'estatistica-basica'),
    (r'raciocinio logico|logica|proposic', M, 'raciocinio-logico'),
    (r'sequencias|progress(ao|oes) (aritmetica|geometrica)', M, 'sequencias'),
    (r'probabilidade|analise combinatoria|contagem', M, 'probabilidade-e-contagem'),
    (r'conjuntos', M, 'comum-conjuntos'),
    # Gerais
    (r'atualidades|fatos (politicos|economicos|sociais)', G, 'atualidades'),
    (r'politica|economia', G, 'politica-e-economia'),
    (r'historia do brasil', G, 'historia-do-brasil'),
    (r'geografia do brasil', G, 'geografia-do-brasil'),
    (r'santa catarina', G, 'historia-e-geografia-de-santa-catarina'),
    (r'sao paulo', G, 'historia-e-geografia-de-sao-paulo'),
    (r'municipio|historia (do|da) cidade|aspectos (historicos|geograficos)', G, 'realidade-municipal'),
    (r'meio ambiente|ecologia|sustentabilidade', G, 'meio-ambiente'),
    (r'cultura', G, 'cultura-brasileira'),
    (r'ciencia|tecnologia', G, 'ciencia-e-tecnologia'),
    (r'etica e cidadania|cidadania', G, 'etica-e-cidadania'),
    # Específicos: educação
    (r'fundamentos (historicos|filosoficos|sociologicos)|pensadores|tendencias pedagogicas|historia da educacao|ideias pedagogicas', E, 'fundamentos-da-educacao'),
    (r'didatica|planejamento|avaliacao (da aprendizagem|escolar)|plano de aula|metodologia', E, 'didatica-e-avaliacao'),
    (r'desenvolvimento (infantil|humano|da crianca|psicologico|cognitivo)|aprendizagem|piaget|vygotsk|vigotski|wallon|pensamento e linguagem|psicomotricidade', E, 'desenvolvimento-e-aprendizagem'),
    (r'projeto politico[- ]pedagogico|gestao (escolar|democratica)|conselho escolar', E, 'gestao-escolar'),
    (r'9\.?394|diretrizes e bases|\bldb\b', E, 'ldb-lei-9394'),
    (r'8\.?069|estatuto da crianca|\beca\b', E, 'estatuto-da-crianca-eca'),
    (r'arts?\.? 205|constituicao.*educacao|resolucao cne|diretrizes curriculares nacionais|13\.?185|bullying|intimidacao sistematica|13\.?722|lei lucas|legislacao educacional', E, 'legislacao-educacional'),
    (r'base nacional comum curricular|\bbncc\b', E, 'bncc'),
    (r'educacao infantil|creche|pre-escola|brincar|ludicidade|brincadeira', E, 'educacao-infantil'),
    (r'educacao (especial|inclusiva)|inclusao|atendimento educacional especializado|\baee\b|deficiencia|transtorno do espectro|\btea\b|necessidades educa', E, 'educacao-especial-inclusiva'),
    (r'13\.?146|inclusao da pessoa com deficiencia|estatuto da pessoa com deficiencia', E, 'direitos-da-pessoa-com-deficiencia'),
    (r'alfabetiza|letramento', E, 'alfabetizacao-e-letramento'),
    (r'tecnologia(s)? (na|e) (sala|educacao)|metodologias? ativas?|tecnologias interativas', E, 'tecnologias-na-educacao'),
    (r'plano nacional de educacao|\bpne\b', E, 'plano-nacional-de-educacao'),
    (r'bullying|convivencia|mediacao de conflitos|cultura de paz|violencia (no espaco )?escolar', E, 'convivencia-escolar'),
    (r'primeiros socorros', E, 'primeiros-socorros'),
    (r'libras|surdo', E, 'libras-linguistica'),
    (r'libras|surdez|10\.?436|5\.?626', E, 'libras-legislacao-e-historia'),
    (r'braille|braile|cegueira|baixa visao|deficiencia visual', E, 'educacao-especial-inclusiva'),
    (r'ensino de ciencias|ciencias da natureza|biologia|seres vivos|ecologia|corpo humano|genetica', E, 'ensino-de-ciencias-e-biologia'),
    (r'citologia|celula|genetica|biodiversidade|seres vivos', E, 'biologia'),
    (r'quimica|tabela periodica|substancias', E, 'quimica'),
    (r'\bfisica\b(?! e saude)|\benergia\b|\bforcas?\b|cinematica', E, 'fisica'),
    (r'ensino (da|de) geografia|cartografia|climatologia|relevo|geopolitica|geografia', E, 'ensino-de-geografia'),
    (r'ensino (da|de) historia|historia (antiga|medieval|moderna|contemporanea)|patrimonio cultural|etnico-raciais', E, 'ensino-de-historia'),
    (r'literatura|producao textual|ensino da lingua|lingua portuguesa', E, 'ensino-de-lingua-portuguesa'),
    (r'ensino (da|de) matematica|matematica na educacao|raciocinio matematico', E, 'ensino-de-matematica'),
    (r'\barte|artes visuais|historia da arte', E, 'ensino-de-arte'),
    (r'historia da arte', E, 'historia-da-arte'),
    (r'musica|musicalidade', E, 'musica'),
    (r'danca', E, 'ensino-de-arte-e-danca'),
    (r'teatro', E, 'ensino-de-arte-e-teatro'),
    (r'educacao fisica|esportes?|ginastica|lutas', E, 'ensino-de-educacao-fisica'),
    (r'esportes|lutas|modalidades esportivas', E, 'ensino-de-educacao-fisica-esportes'),
    (r'atividade fisica e saude|qualidade de vida', E, 'atividade-fisica-e-saude'),
    (r'ingles|lingua inglesa|reading|grammar', E, 'lingua-inglesa'),
    (r'ensino religioso|religi|fenomeno religioso|teolog', E, 'teologia-e-religioes'),
    (r'filosofia', E, 'filosofia'),
    (r'sociologia', E, 'sociologia'),
    (r'psicologia (escolar|da educacao|na educacao|educacional)|fracasso escolar|medicalizacao', E, 'psicologia-escolar-e-educacional'),
    # Específicos: psicologia, social, jurídico
    (r'psicodrama|psicanalise|behaviorismo|gestalt|teoria sistemica|teorias da personalidade|psicologia', E, 'psicologia'),
    (r'psicopatologia|transtornos mentais', E, 'psicopatologia'),
    (r'avaliacao psicologica|testes psicologicos|psicodiagnostico', E, 'avaliacao-psicologica'),
    (r'codigo de etica (profissional )?do psicologo|etica profissional.*psicolog', E, 'etica-profissional-psicologia'),
    (r'saude mental|reforma psiquiatrica|10\.?216|\braps\b|caps', E, 'saude-mental'),
    (r'servico social|questao social|instrumentalidade|projeto etico-politico', E, 'servico-social-fundamentos'),
    (r'8\.?662|regulamenta.*assistente social|profissao de assistente social', E, 'regulamentacao-profissao-servico-social'),
    (r'codigo de etica.*assistente social|etica profissional.*servico social', E, 'etica-profissional-servico-social'),
    (r'\bsuas\b|politica nacional de assistencia|\bpnas\b|nob|tipificacao|cras|creas|paif|scfv|protecao social', E, 'politica-de-assistencia-suas'),
    (r'8\.?742|\bloas\b|beneficio de prestacao continuada|\bbpc\b|bolsa familia|cadastro unico|cadunico|beneficios eventuais', E, 'loas-e-beneficios'),
    (r'estatuto da pessoa idosa|estatuto do idoso|10\.?741', E, 'estatuto-da-pessoa-idosa'),
    (r'maria da penha|11\.?340', E, 'lei-maria-da-penha'),
    (r'direitos humanos', E, 'direitos-humanos'),
    (r'acolhimento|convivencia familiar|visita(s|dor)? domicilia', E, 'acolhimento-e-convivencia-familiar'),
    (r'educador social', E, 'educador-social'),
    (r'direito constitucional|constituicao federal', E, 'direito-constitucional'),
    (r'direito administrativo|atos administrativos|poderes administrativos|agentes publicos', E, 'direito-administrativo'),
    (r'14\.?133|licitac|contratos administrativos', E, 'licitacoes-lei-14133'),
    (r'improbidade|8\.?429', E, 'improbidade-administrativa'),
    (r'direito civil|codigo civil', E, 'direito-civil'),
    (r'processo civil|processual civil', E, 'processo-civil'),
    (r'direito tributario|codigo tributario|tributos', E, 'direito-tributario'),
    (r'direito do trabalho|\bclt\b', E, 'direito-do-trabalho'),
    (r'processo do trabalho', E, 'processo-do-trabalho'),
    (r'direito penal|codigo penal', E, 'direito-penal'),
    (r'processo penal|processual penal', E, 'direito-processual-penal'),
    (r'direito ambiental|crimes ambientais|9\.?605|6\.?938|legislacao ambiental', E, 'meio-ambiente-legislacao'),
    (r'direito urbanistico|estatuto da cidade|10\.?257', E, 'estatuto-da-cidade'),
    (r'previdenciari|seguridade social', E, 'direito-previdenciario'),
    (r'consumidor|8\.?078', E, 'direito-do-consumidor'),
    (r'lei organica', E, 'lei-organica-municipal'),
    (r'protecao de dados|lgpd|13\.?709', E, 'protecao-de-dados-lgpd'),
    (r'responsabilidade fiscal|101/2000', E, 'lei-responsabilidade-fiscal'),
    # Específicos: contabilidade e administração
    (r'contabilidade publica|aplicada ao setor publico|mcasp|nbc tsp|4\.?320', E, 'contabilidade-publica'),
    (r'contabilidade geral|balanco patrimonial|demonstrac|escrituracao|patrimonio', E, 'contabilidade-geral'),
    (r'orcamento|ppa|ldo|loa|receita publica|despesa publica', E, 'orcamento-publico'),
    (r'auditoria', E, 'auditoria'),
    (r'controle (interno|externo)|tribunal de contas', E, 'controle-externo-tribunal-de-contas'),
    (r'redacao oficial|correspondencia oficial', E, 'redacao-oficial'),
    (r'arquivo|arquivologia|protocolo|documentos', E, 'arquivologia'),
    (r'atendimento ao publico|relacoes humanas|atendimento', E, 'atendimento-ao-publico'),
    (r'administracao publica|principios da administracao', E, 'principios-administracao-publica'),
    (r'servidores? publicos?|regime juridico|estatuto dos servidores', E, 'servidores-publicos'),
    (r'etica no servico publico|etica profissional', E, 'etica-profissional'),
    # Específicos: informática
    (r'informatica|windows|word|excel|planilha|internet|correio eletronico|navegador|libreoffice|microsoft office', E, 'nocoes-de-informatica'),
    (r'redes de computadores|hardware|sistemas operacionais|banco de dados|programacao|seguranca da informacao|linux|tcp', E, 'tecnologia-da-informacao'),
    # Específicos: saúde
    (r'8\.?080|8\.?142|lei organica da saude', E, 'sus-lei-8080-8142'),
    (r'sistema unico de saude|\bsus\b|principios e diretrizes do sus', E, 'sus-principios-e-diretrizes'),
    (r'atencao basica|atencao primaria|\bpnab\b|estrategia saude da familia|\besf\b', E, 'atencao-basica-pnab'),
    (r'vigilancia (em saude|epidemiologica|sanitaria)|notificacao compulsoria', E, 'vigilancia-em-saude'),
    (r'imuniza|vacina', E, 'imunizacao'),
    (r'doencas transmissiveis|dengue|tuberculose|hanseniase|infecciosas|arboviroses', E, 'doencas-transmissiveis'),
    (r'doencas cronicas|hipertensao|diabetes', E, 'doencas-cronicas'),
    (r'promocao da saude|educacao em saude', E, 'promocao-da-saude'),
    (r'agente comunitario|11\.?350', E, 'agente-comunitario-atribuicoes'),
    (r'agente comunitario|11\.?350|13\.?595', E, 'saude-acs-legislacao'),
    (r'territorializa|microarea|mapeamento', E, 'territorializacao-e-mapeamento'),
    (r'visita domiciliar', E, 'visita-domiciliar'),
    (r'saude da crianca|aleitamento|puericultura|crescimento e desenvolvimento', E, 'saude-da-crianca'),
    (r'saude da mulher|pre-natal|gestante|gestacao', E, 'saude-da-mulher'),
    (r'saude do idoso|envelhecimento', E, 'saude-do-idoso'),
    (r'saude do adolescente', E, 'saude-do-adolescente'),
    (r'procedimentos de enfermagem|sinais vitais|curativos|tecnicas de enfermagem|administracao de medicamentos', E, 'procedimentos-de-enfermagem'),
    (r'calculo de medicac|diluic|gotejamento', E, 'calculo-de-medicacao'),
    (r'biosseguranca|esteriliza|desinfec|central de material', E, 'biosseguranca-e-cme'),
    (r'urgencia|emergencia|suporte basico de vida|reanimacao', E, 'urgencia-e-emergencia'),
    (r'etica (e legislacao )?(profissional )?(de |da )?enfermagem|cofen|codigo de etica dos profissionais de enfermagem|7\.?498', E, 'saude-etica-enfermagem'),
    (r'seguranca do paciente', E, 'seguranca-do-paciente'),
    (r'odontolog|carie|periodont|endodont|dentistica|cirurgia oral|cavidade bucal|saude bucal|\bdentes?\b', E, 'odontologia-clinica'),
    (r'cirurgia (oral|bucomaxilo)|exodontia|anestesi\w* local', E, 'cirurgia-bucomaxilofacial'),
    (r'etica odontologica|codigo de etica odontologica|5\.?081|11\.?889', E, 'legislacao-profissional-odontologia'),
    (r'equipamentos odontologicos|instrumental|consultorio odontologico', E, 'equipamentos-medico-odontologicos'),
    (r'vigilancia sanitaria|alimentos|boas praticas|manipulacao de alimentos', E, 'higiene-e-manipulacao-de-alimentos'),
    (r'saneamento|agua|esgoto|residuos solidos|tratamento de agua', E, 'saneamento-basico'),
    (r'residuos|lixo|coleta seletiva|12\.?305', E, 'gerenciamento-de-residuos'),
    (r'direito sanitario|codigo sanitario', E, 'direito-sanitario'),
    # Específicos: obras, operacional
    (r'codigo de obras|posturas', E, 'codigo-de-obras-e-posturas-municipal'),
    (r'parcelamento do solo|6\.?766|loteamento', E, 'direito-urbanistico-parcelamento-do-solo'),
    (r'construcao civil|alvenaria|concreto|argamassa|fundac|edificac|obras', E, 'construcao-civil'),
    (r'desenho tecnico|leitura de projetos|plantas', E, 'desenho-tecnico-e-cad'),
    (r'acessibilidade|nbr 9050', E, 'acessibilidade-nbr-9050'),
    (r'topografia', E, 'topografia'),
    (r'instalacoes (hidraulicas|sanitarias|hidrossanitarias)', E, 'instalacoes-hidrossanitarias'),
    (r'seguranca do trabalho|\bepi\b|equipamentos? de protecao|normas regulamentadoras|\bnr\b', E, 'seguranca-do-trabalho-nrs'),
    (r'transito|\bctb\b|9\.?503|sinalizacao|habilitacao|infrac', E, 'legislacao-de-transito-ctb'),
    (r'direcao defensiva', E, 'direcao-defensiva'),
    (r'mecanica|manutencao (preventiva|de veiculos)|motor', E, 'mecanica-basica'),
    (r'maquinas|trator|retroescavadeira|motoniveladora|pa carregadeira|implementos', E, 'operacao-de-maquinas'),
    (r'limpeza|conservacao|higienizacao|produtos de limpeza', E, 'limpeza-e-conservacao'),
    (r'ferramentas', E, 'ferramentas-e-manutencao'),
    (r'jardinagem|capina|rocada|plantio', E, 'jardinagem'),
    (r'vigilancia patrimonial|vigia|seguranca patrimonial|rondas?', E, 'seguranca-patrimonial-vigia'),
    (r'incendio|extintor', E, 'prevencao-e-combate-a-incendio'),
    (r'relacoes humanas|trabalho em equipe', E, 'relacoes-humanas-no-trabalho'),
    (r'transporte escolar|monitor(ia)? de transporte', E, 'inspetor-de-alunos-atribuicoes'),
    (r'meio ambiente|ambiental|licenciamento', E, 'ambiental-legislacao'),
]


# Grupo de cada slug dos específicos e grupos que cada área do cargo aceita (evita "acidentes" virar
# odontologia no Monitor). Slug fora do mapa vale para todas as áreas.
GRUPOS = {
    'edu': 'fundamentos-da-educacao didatica-e-avaliacao desenvolvimento-e-aprendizagem gestao-escolar ldb-lei-9394 '
           'legislacao-educacional bncc educacao-infantil educacao-especial-inclusiva alfabetizacao-e-letramento '
           'tecnologias-na-educacao plano-nacional-de-educacao convivencia-escolar libras-linguistica '
           'libras-legislacao-e-historia ensino-de-ciencias-e-biologia biologia quimica fisica ensino-de-geografia '
           'ensino-de-historia ensino-de-lingua-portuguesa ensino-de-matematica ensino-de-arte historia-da-arte musica '
           'ensino-de-arte-e-danca ensino-de-arte-e-teatro ensino-de-educacao-fisica ensino-de-educacao-fisica-esportes '
           'atividade-fisica-e-saude lingua-inglesa teologia-e-religioes filosofia sociologia '
           'psicologia-escolar-e-educacional inspetor-de-alunos-atribuicoes',
    'psi': 'psicologia psicopatologia avaliacao-psicologica etica-profissional-psicologia saude-mental',
    'soc': 'servico-social-fundamentos regulamentacao-profissao-servico-social etica-profissional-servico-social '
           'politica-de-assistencia-suas loas-e-beneficios estatuto-da-pessoa-idosa lei-maria-da-penha '
           'acolhimento-e-convivencia-familiar educador-social',
    'jur': 'direito-constitucional direito-administrativo licitacoes-lei-14133 improbidade-administrativa direito-civil '
           'processo-civil direito-tributario direito-do-trabalho processo-do-trabalho direito-penal '
           'direito-processual-penal estatuto-da-cidade direito-previdenciario direito-do-consumidor '
           'protecao-de-dados-lgpd lei-responsabilidade-fiscal',
    'adm': 'contabilidade-publica contabilidade-geral orcamento-publico auditoria controle-externo-tribunal-de-contas '
           'redacao-oficial arquivologia principios-administracao-publica servidores-publicos',
    'ti': 'nocoes-de-informatica tecnologia-da-informacao',
    'sau': 'sus-lei-8080-8142 sus-principios-e-diretrizes atencao-basica-pnab vigilancia-em-saude imunizacao '
           'doencas-transmissiveis doencas-cronicas promocao-da-saude agente-comunitario-atribuicoes saude-acs-legislacao '
           'territorializacao-e-mapeamento visita-domiciliar saude-da-crianca saude-da-mulher saude-do-idoso '
           'saude-do-adolescente procedimentos-de-enfermagem calculo-de-medicacao biosseguranca-e-cme '
           'urgencia-e-emergencia saude-etica-enfermagem seguranca-do-paciente higiene-e-manipulacao-de-alimentos '
           'direito-sanitario',
    'odo': 'odontologia-clinica cirurgia-bucomaxilofacial legislacao-profissional-odontologia '
           'equipamentos-medico-odontologicos',
    'amb': 'meio-ambiente-legislacao ambiental-legislacao saneamento-basico gerenciamento-de-residuos',
    'obr': 'codigo-de-obras-e-posturas-municipal direito-urbanistico-parcelamento-do-solo construcao-civil '
           'desenho-tecnico-e-cad acessibilidade-nbr-9050 topografia instalacoes-hidrossanitarias',
    'ope': 'legislacao-de-transito-ctb direcao-defensiva mecanica-basica operacao-de-maquinas limpeza-e-conservacao '
           'ferramentas-e-manutencao jardinagem seguranca-patrimonial-vigia',
}
GRUPO_DO_SLUG = {s: g for g, ss in GRUPOS.items() for s in ss.split()}
AREAS = {
    'educacao': {'edu'},
    'social_juridico': {'soc', 'jur', 'psi', 'edu'},
    'administrativo': {'adm', 'jur', 'ti', 'obr', 'amb'},
    'saude_superior': {'sau', 'odo', 'psi', 'soc', 'edu', 'amb'},
    'saude_medio': {'sau', 'odo', 'amb'},
    'operacional': {'ope', 'obr', 'amb'},
    'servicos_gerais': {'ope', 'edu'},
}


def norm(t: str) -> str:
    t = unicodedata.normalize('NFKD', t)
    return ''.join(c for c in t if not unicodedata.combining(c)).lower()


def temas(texto: str, disciplinas: set[str], grupos: set[str] | None = None) -> dict[str, list[str]]:
    n = norm(texto)
    achados: dict[str, list[tuple[int, str]]] = {}
    for expr, disc, slug in REGRAS:
        if disc not in disciplinas or (grupos is not None and GRUPO_DO_SLUG.get(slug, '*') not in grupos | {'*'}):
            continue
        m = re.search(expr, n)
        if m and slug not in [s for _, s in achados.get(disc, [])]:
            achados.setdefault(disc, []).append((m.start(), slug))
    return {d: [s for _, s in sorted(v)] for d, v in achados.items()}


def disciplina_da_materia(nome: str) -> str:
    n = norm(nome)
    if 'portugu' in n:
        return P
    if 'matemat' in n or 'raciocinio' in n:
        return M
    if 'informat' in n:
        return E
    return G


def gerar(slug: str) -> None:
    d = json.loads((RAIZ / 'dados/editais' / slug / 'edital.json').read_text(encoding='utf-8'))
    X, pasta = d['constante'], EDITAIS / d['pasta']
    saida = {}
    for c in d['cargos']:
        nivel = c.get('comuns') or (c['prova'] if c.get('prova') in d.get('comuns', {}) else c.get('nivel'))
        por: dict[str, list[str]] = {P: [], M: [], G: [], E: []}
        for materia, texto in d.get('comuns', {}).get(nivel, {}).items():
            disc = disciplina_da_materia(materia)
            for k, v in temas(texto, {disc}, {'ti'} if disc == E else None).items():
                por[k] += [s for s in v if s not in por[k]]
        for k, v in temas(c.get('especificos') or '', {E}, AREAS[c['area']]).items():
            por[k] += [s for s in v if s not in por[k]]
        saida[c['codigo']] = por  # as 4 disciplinas, mesmo vazias (o tipo pede todas)
    cab = (f"/* Gerado por dados/editais/gerar_temas.py a partir de dados/editais/{slug}/edital.json"
           " (conteúdo programático), conferido à mão. */\n")
    corpo = ''.join(
        f"  // {c['nome']}\n  {c['codigo']}: {json.dumps(saida[c['codigo']], ensure_ascii=False)},\n"
        for c in d['cargos'])
    (pasta / 'temas.ts').write_text(
        cab + "import type { PacoteEdital } from '../pacote.js';\n\n"
        f"/** D54/D81: slugs dos assuntos que o edital pede de cada cargo, por disciplina. */\n"
        f"export const TEMAS_DO_EDITAL_{X}: PacoteEdital['temasDoEdital'] = {{\n{corpo}}};\n",
        encoding='utf-8', newline='\n')
    print(f'{slug}: temas.ts com {len(saida)} cargos')


if __name__ == '__main__':
    for s in sys.argv[1:]:
        gerar(s)
