"""Monta o edital.json de Cascavel-PR (Edital 440/2026, FAFIPA) a partir do texto do PDF oficial.

Uso: python -X utf8 dados/editais/cascavel-pr-2026/montar.py <edital.pdf>
Vagas, vencimentos, requisitos e quadros de provas foram conferidos à mão no PDF; os conteúdos saem do texto.
"""
import json
import re
import sys
from pathlib import Path

import pymupdf

t = '\n'.join(p.get_text(sort=True) for p in pymupdf.open(sys.argv[1]))
t = '\n'.join(re.sub(r'\s+', ' ', x).strip() for x in t.splitlines())
t = re.sub(r'\n(?:Edital de Abertura n\.º 440/2026 – PMC Página \d+ de \d+)?(?=\n)', '', t)
t = re.sub(r'\nEdital de Abertura n\.º 440/2026 – PMC Página \d+ de \d+', '', t)
ini = t.index('A N E X O I I – D O C O N T E')
an = t[ini:t.index('A N E X O I I I - D O C R O N')]


def limpa(s):
    return re.sub(r'\s+', ' ', re.sub(r'(\w)-\n(?=\w)', r'\1-', s)).strip()


def entre(a, b, base=an):
    i = base.index(a) + len(a)
    j = base.index(b, i) if b else len(base)
    return limpa(base[i:j]).lstrip(': ')


fund = an[an.index('CONHECIMENTOS COMUNS – NÍVEL FUNDAMENTAL'):an.index('CONHECIMENTOS COMUNS - NÍVEL MÉDIO/TÉCNICO')]
medio = an[an.index('CONHECIMENTOS COMUNS - NÍVEL MÉDIO/TÉCNICO'):an.index('CONHECIMENTOS COMUNS E ESPECÍFICOS –')]
prof = an[an.index('CONHECIMENTOS COMUNS E ESPECÍFICOS –'):an.index('CONHECIMENTOS COMUNS - NÍVEL SUPERIOR')]
sup = an[an.index('CONHECIMENTOS COMUNS - NÍVEL SUPERIOR'):an.index('\nCONHECIMENTOS ESPECÍFICOS\n')]
esp = an[an.index('\nCONHECIMENTOS ESPECÍFICOS\n'):]

educ = {
    'Língua Portuguesa': entre('Língua Portuguesa:', '\nMatemática:', prof),
    'Matemática': entre('\nMatemática:', '\nHistória:', prof),
    'História': entre('\nHistória:', '\nGeografia:', prof),
    'Geografia': entre('\nGeografia:', '\nCiências:', prof),
    'Ciências': entre('\nCiências:', '\nNoções de Higiene', prof),
}
HIG = 'Noções de Higiene, Primeiros Socorros e Cuidados Infantis'
leg_sup = limpa(sup[sup.index('Legislação Geral (Arq'):sup.index('\nSaúde Pública (')]).split('Psicólogo): ', 1)[1]
comuns = {
    'fundamental': {
        'Língua Portuguesa': entre('Língua Portuguesa:', '\nRaciocínio Lógico:', fund),
        'Raciocínio Lógico': entre('Raciocínio Lógico:', '\nLegislação Geral:', fund),
        'Legislação Geral': entre('Legislação Geral:', None, fund),
    },
    'medio': {
        'Língua Portuguesa': entre('Língua Portuguesa:', '\nRaciocínio Lógico:', medio),
        'Raciocínio Lógico': entre('Raciocínio Lógico:', '\nNoções de Informática:', medio),
        'Noções de Informática': entre('Noções de Informática:', '\nLegislação Geral:', medio),
        'Legislação Geral': entre('Legislação Geral:', None, medio),
    },
    'professor': educ,
    'professor_infantil': {**educ, HIG: entre('(Professor de Educação Infantil):', '\nFundamentos da Educação', prof)},
    'superior': {
        'Língua Portuguesa': limpa(sup[sup.index('Língua Portuguesa ('):sup.index('\nLegislação Geral (')]).split('Esportivo): ', 1)[1],
        'Legislação Geral': leg_sup,
    },
    'superior_saude': {
        'Saúde Pública': limpa(sup[sup.index('Saúde Pública ('):]).split('Psicólogo): ', 1)[1],
        'Legislação Geral': leg_sup,
    },
}
i_ei = prof.index('Fundamentos da Educação (Professor de Educação Infantil)')
i_pr = prof.index('Fundamentos da Educação (Professor):')
ESP_EI = limpa(prof[i_ei:i_pr]).split('Infantil): ')[-1]
ESP_PR = limpa(prof[i_pr:]).split('(Professor): ', 1)[1]


def m(*x):
    return [{'nome': n, 'questoes': q, 'valor': v, 'total': q * v} for n, q, v in x]


provas = [
    {'nivel': 'fundamental', 'materias': m(('Língua Portuguesa', 10, 3.0), ('Raciocínio Lógico', 10, 3.0),
                                           ('Legislação Geral', 5, 3.0), ('Conhecimentos Específicos', 5, 5.0))},
    {'nivel': 'medio', 'materias': m(('Língua Portuguesa', 5, 2.0), ('Raciocínio Lógico', 5, 2.0),
                                     ('Noções de Informática', 5, 2.0), ('Legislação Geral', 5, 2.0),
                                     ('Conhecimentos Específicos', 20, 3.0))},
    {'nivel': 'superior', 'materias': m(('Língua Portuguesa', 10, 2.0), ('Legislação Geral', 10, 2.0),
                                        ('Conhecimentos Específicos', 20, 3.0))},
    {'nivel': 'superior_saude', 'materias': m(('Saúde Pública', 10, 2.0), ('Legislação Geral', 10, 2.0),
                                              ('Conhecimentos Específicos', 20, 3.0))},
    {'nivel': 'professor', 'materias': m(('Língua Portuguesa', 5, 2.0), ('Matemática', 5, 2.0), ('História', 5, 1.0),
                                         ('Geografia', 5, 1.0), ('Ciências', 5, 2.0),
                                         ('Conhecimentos Específicos - Fundamentos da Educação', 15, 4.0))},
    {'nivel': 'professor_infantil', 'materias': m(
        ('Língua Portuguesa', 5, 2.0), ('Matemática', 5, 2.0), ('História', 5, 2.0), ('Geografia', 5, 2.0),
        ('Ciências', 5, 2.0), (HIG, 5, 2.0), ('Conhecimentos Específicos - Fundamentos da Educação', 10, 4.0))},
]
for p in provas:
    assert sum(x['total'] for x in p['materias']) == 100, p['nivel']

CRM = 'registro no CRM com apresentação de RQE.'
PRATICA = [{'nome': 'Prova prática', 'carater': 'eliminatório e classificatório', 'detalhe': 'Nota mínima de 50 pontos (item 15 do edital).'}]
PROF = [{'nome': 'Prova dissertativa', 'carater': 'eliminatório e classificatório',
         'detalhe': 'Redação sobre os conhecimentos específicos, no mesmo dia da objetiva, com nota mínima de 60 pontos (item 13).'},
        {'nome': 'Prova de títulos', 'carater': 'classificatório', 'detalhe': 'Item 14 do edital.'}]
S, M, F = 'saude_superior', 'saude_medio', 'operacional'
ME = ['medicina_especialidade', 'medicina']
# nome, nível, prova, vagas, salário, carga, requisitos, área, profissões, título no Anexo II, fases
C = [
    ('Administrador Hospitalar', 'superior', 'superior_saude', None, 'R$ 6.301,24', '40h', ['Ensino Superior em Administração Hospitalar; ou Ensino Superior em Administração/Administração de Empresas com Especialização em Administração Hospitalar.', 'Registro no Conselho de Classe específico.'], 'administrativo', ['administracao'], 'ADMINISTRADOR HOSPITALAR', []),
    ('Agente Comunitário de Saúde', 'medio', 'medio', 2, 'R$ 3.279,25', '40h', ['Ensino médio completo.', 'Residir na área da comunidade em que for atuar desde a data da publicação do edital.', 'Ter concluído, com aproveitamento, curso de formação inicial, com carga horária mínima de 40h.'], M, ['acs'], 'AGENTE COMUNITÁRIO DE SAÚDE', []),
    ('Agente de Combate às Endemias', 'medio', 'medio', None, 'R$ 3.279,25', '40h', ['Ensino Médio Completo.'], M, ['endemias'], 'AGENTE DE COMBATE ÀS ENDEMIAS', []),
    ('Agente Funerário', 'medio', 'medio', None, 'R$ 3.597,61', '40h em regime de escala ou turno', ['Ensino Médio Completo.', 'Conhecimentos básicos de informática (operação de computador, editor de textos e planilha eletrônica).', 'Habilitação pelo DETRAN na Categoria "B" ou superior.'], 'servicos_gerais', ['servicos_gerais'], 'AGENTE FUNERÁRIO', []),
    ('Analista de Laboratório em Análises Clínicas', 'superior', 'superior_saude', None, 'R$ 4.764,56', '30h', ['Ensino Superior em Farmácia com habilitação em Bioquímica; ou Ensino Superior em Biomedicina.', 'Registro no Conselho de Classe correspondente.'], S, ['farmacia'], 'ANALISTA DE LABORATÓRIO EM ANÁLISES CLÍNICAS', []),
    ('Arquiteto', 'superior', 'superior', None, 'R$ 8.730,85', '40h', ['Curso Superior em Arquitetura.', 'Registro no Conselho de Classe específico.'], 'administrativo', ['arquitetura'], 'ARQUITETO', []),
    ('Auditor Fiscal de Tributos Municipais', 'superior', 'superior', None, 'R$ 4.764,56', '40h', ['Curso Superior em Ciências Contábeis, Administração, Direito ou Economia.'], 'administrativo', ['fiscal_tributos'], 'AUDITOR FISCAL DE TRIBUTOS MUNICIPAIS', []),
    ('Enfermeiro', 'superior', 'superior_saude', 2, 'R$ 4.764,56', '30h', ['Curso Superior em Enfermagem.', 'Registro no Conselho de Classe específico (COREN).'], S, ['enfermagem'], 'ENFERMEIRO', []),
    ('Engenheiro Agrônomo', 'superior', 'superior', None, 'R$ 8.730,85', '40h', ['Curso Superior em Agronomia.', 'Registro no Conselho de Classe específico (CREA).'], 'administrativo', ['agronomia'], 'ENGENHEIRO AGRÓNOMO', []),
    ('Engenheiro Ambiental', 'superior', 'superior', None, 'R$ 8.730,85', '40h', ['Curso Superior em Engenharia Ambiental.', 'Registro no Conselho de Classe específico (CREA).'], 'administrativo', ['meio_ambiente'], 'ENGENHEIRO AMBIENTAL', []),
    ('Engenheiro Civil', 'superior', 'superior', None, 'R$ 8.730,85', '40h', ['Curso Superior em Engenharia Civil.', 'Registro no Conselho de Classe específico (CREA).'], 'administrativo', ['engenharia_civil'], 'ENGENHEIRO CIVIL', []),
    ('Engenheiro Eletricista', 'superior', 'superior', None, 'R$ 8.730,85', '40h', ['Curso Superior em Engenharia Elétrica.', 'Registro no Conselho de Classe específico (CREA).'], 'administrativo', ['eletricista'], 'ENGENHEIRO ELETRICISTA', []),
    ('Mecânico de Veículos à Diesel', 'fundamental', 'fundamental', 1, 'R$ 2.528,43', '40h', ['Ensino Fundamental Completo.'], F, ['mecanico'], 'MECÃNICO DE VEÍCULOS À DIESEL', PRATICA),
    ('Médico 40h - Generalista', 'superior', 'superior_saude', 3, 'R$ 27.645,07', '40h', ['Curso Superior em Medicina com Especialização de acordo com a área de atuação; ' + CRM], S, ['medicina'], 'MÉDICO 40H - GENERALISTA', []),
    ('Médico 40h - Medicina da Família e Comunidade', 'superior', 'superior_saude', None, 'R$ 27.645,07', '40h', ['Curso Superior em Medicina com Especialização de acordo com a área de atuação; ' + CRM], S, ['medicina'], 'MÉDICO 40H - MEDICINA DA FAMÍLIA E COMUNIDADE', []),
    ('Médico Especialista - Cardiologista', 'superior', 'superior_saude', None, 'R$ 13.744,20', '20h', ['Curso Superior em Medicina com Especialização na área específica de atuação; ' + CRM], S, ME, 'MÉDICO ESPECIALISTA - CARDIOLOGISTA', []),
    ('Médico Especialista - Dermatologista', 'superior', 'superior_saude', None, 'R$ 13.744,20', '20h', ['Curso Superior em Medicina com Especialização na área específica de atuação; ' + CRM], S, ME, 'MÉDICO ESPECIALISTA - DERMATOLOGISTA', []),
    ('Médico Especialista - Generalista', 'superior', 'superior_saude', None, 'R$ 13.744,20', '20h', ['Curso Superior em Medicina com Especialização de acordo com a área de atuação; ' + CRM], S, ['medicina'], 'MÉDICO ESPECIALISTA - GENERALISTA', []),
    ('Médico Especialista - Infectologista', 'superior', 'superior_saude', None, 'R$ 13.744,20', '20h', ['Curso Superior em Medicina com Especialização na área específica de atuação; ' + CRM], S, ME, 'MÉDICO ESPECIALISTA - INFECTOLOGISTA', []),
    ('Médico Especialista - Neuropediatria', 'superior', 'superior_saude', None, 'R$ 13.744,20', '20h', ['Curso Superior em Medicina com Especialização na área específica de atuação; ' + CRM], S, ME, 'MÉDICO ESPECIALISTA - NEUROPEDIATRIA', []),
    ('Operador de Máquinas Leves', 'fundamental', 'fundamental', None, 'R$ 2.528,43', '40h', ['Ensino Fundamental Completo.', 'Habilitação pelo DETRAN na Categoria "B" ou superior.', 'Conhecimentos na operação de máquinas leves.'], F, ['operador_maquinas'], 'OPERADOR DE MÁQUINAS LEVES', PRATICA),
    ('Operador de Máquinas Pesadas', 'fundamental', 'fundamental', None, 'R$ 3.388,32', '40h', ['Ensino Fundamental Completo.', 'Habilitação pelo DETRAN na Categoria "C" ou superior.', 'Conhecimentos na operação de máquinas pesadas.'], F, ['operador_maquinas'], 'OPERADOR DE MÁQUINAS PESADAS', PRATICA),
    ('Orientador Técnico Esportivo', 'superior', 'superior', None, 'R$ 3.132,74', '20h', ['Curso Superior em Educação Física.', 'Registro no Conselho de Classe específico (CREF).'], 'educacao', ['educacao_fisica'], 'ORIENTADOR TÉCNICO ESPORTIVO', []),
    ('Pedreiro', 'fundamental', 'fundamental', 2, 'R$ 2.787,58', '40h', ['Ensino Fundamental Incompleto (6ª série).'], F, ['pedreiro'], 'PEDREIRO', PRATICA),
    ('Professor', 'superior', 'professor', None, 'De R$ 2.808,84 a R$ 3.738,59, conforme a formação', '20h', ['Formação em nível superior em curso de licenciatura de graduação plena em Pedagogia e/ou Normal Superior.'], 'educacao', ['professor'], None, PROF),
    ('Professor de Educação Infantil', 'medio', 'professor_infantil', None, 'De R$ 4.255,90 a R$ 7.477,16, conforme a formação', '40h', ['Ensino Médio Completo na modalidade Normal (Magistério); ou Licenciatura Plena em Pedagogia (com habilitação para Educação Infantil ou Séries Iniciais); ou Normal Superior; ou Programa de Capacitação em Serviço para docência das séries iniciais do ensino fundamental e educação infantil, com licenciatura plena e habilitação nas séries iniciais, conforme legislação específica.'], 'educacao', ['professor'], None, PROF),
    ('Psicólogo', 'superior', 'superior_saude', None, 'R$ 4.764,56', '30h', ['Curso Superior em Psicologia.', 'Registro no Conselho de Classe específico (CRP).'], S, ['psicologia'], 'PSICÓLOGO', []),
    ('Técnico em Farmácia', 'medio', 'medio', None, 'R$ 2.234,23', '30h', ['Ensino Médio Completo.', 'Curso profissionalizante de Técnico em Farmácia legalmente reconhecido com carga horária mínima de 1.200 horas.', 'Conhecimentos em informática.'], M, ['farmacia_tecnico'], 'TÉCNICO EM FARMÁCIA', []),
]
tits = sorted((esp.index('\n' + c[9] + '\n'), c[9]) for c in C if c[9])
TXT = {}
for k, (i, x) in enumerate(tits):
    TXT[x] = limpa(esp[i + len(x) + 2:tits[k + 1][0] if k + 1 < len(tits) else len(esp)])
TAXA = {'fundamental': 'R$ 60,00', 'medio': 'R$ 100,00', 'superior': 'R$ 120,00'}
cargos = []
for k, (nome, niv, prova, v, sal, ch, req, area, pr, tit, fases) in enumerate(C, 1):
    e = TXT[tit] if tit else (ESP_PR if nome == 'Professor' else ESP_EI)
    assert len(e) > 700, (nome, len(e))
    c = {'codigo': k, 'nome': nome, 'nivel': niv, 'vagas': v, 'vagasTexto': f'{v:02d} + CR' if v else 'CR', 'salario': sal,
         'carga': ch, 'taxa': TAXA[niv], 'requisitos': req, 'especificos': e, 'area': area, 'profissoes': pr, 'fases': fases}
    if prova != niv:
        c['prova'] = prova
    cargos.append(c)

CR = '''2026-12-22|2026-12-24|Período para protocolização de impugnação em face do edital de abertura
2027-01-01|2027-01-05|Período para solicitação de isenção da taxa de inscrição
2027-01-01|2027-01-31|Período para solicitação de inscrição
2027-01-01|2027-01-31|Período para juntada de laudo médico (PcD e condição especial)
2027-01-12||Divulgação do deferimento das solicitações de isenção
2027-01-13|2027-01-15|Período para recurso contra o indeferimento das isenções
2027-01-21||Homologação das isenções
2027-02-01||Período para pagamento da taxa de inscrição
2027-02-10||Divulgação do deferimento da inscrição
2027-02-11|2027-02-15|Período para recurso contra o indeferimento da inscrição
2027-02-18||Homologação das inscrições
2027-02-23||Divulgação do horário e local de aplicação das provas
2027-02-28||Aplicação da prova objetiva e dissertativa
2027-03-01||Divulgação do gabarito preliminar e do caderno de questões
2027-03-02|2027-03-04|Período para recurso contra o gabarito preliminar e o caderno de questões
2027-04-06||Divulgação do parecer dos recursos e do resultado preliminar da prova objetiva
2027-04-07|2027-04-09|Período para recurso contra o resultado preliminar da prova objetiva
2027-04-15||Resultado definitivo da prova objetiva e convocações para as próximas fases
2027-04-16|2027-04-20|Período para cadastro dos títulos (formulário online)
2027-04-24|2027-04-25|Banca de validação (PPP)
2027-04-25||Aplicação da prova prática
2027-05-04||Resultado preliminar da prova dissertativa
2027-05-05|2027-05-07|Período para recurso contra o resultado preliminar da prova dissertativa
2027-05-11||Resultado preliminar da prova prática e da prova de títulos
2027-05-12|2027-05-14|Período para recurso contra o resultado preliminar da prova prática e de títulos
2027-05-20||Resultado final e classificação
2027-05-21|2027-05-25|Período para recurso contra o resultado final e classificação
2027-06-02||Homologação do resultado final e classificação'''
cron = []
for l in CR.splitlines():
    a, b, x = l.split('|')
    cron.append({'inicio': a, 'texto': x, **({'fim': b} if b else {})})

d = {
    'slug': 'cascavel-pr-2026', 'pasta': 'cascavel2026', 'constante': 'CASCAVEL', 'municipio': 'Cascavel', 'uf': 'PR',
    'ano': 2026, 'banca': 'FAFIPA', 'dataProva': '2027-02-28', 'cadastroReserva': True,
    'orgao': 'Prefeitura Municipal de Cascavel', 'numero': 'Concurso Público, Edital de Abertura n.º 440/2026',
    'publicacao': '2026-12-22', 'regime': 'Estatutário (item 1.2).',
    'validade': '02 (dois) anos, a contar da homologação do resultado final, prorrogável por igual período (item 1.3).',
    'links': [
        {'titulo': 'Página do concurso na Fundação FAFIPA', 'url': 'https://fafipa.selecao.net.br/concurso/4247-concurso-publico-do-municipio-de-cascavel-pr'},
        {'titulo': 'Edital de Abertura n.º 440/2026', 'url': 'https://anexos-r2.selecao.net.br/uploads/281/concursos/4247/anexos/51562a14-05ed-46d2-9624-bd9f056ae947.pdf'}],
    'cronograma': cron, 'inscricoes': {'inicio': '2027-01-01', 'fim': '2027-01-31'}, 'provas': provas,
    'notaMinima': 'Nota igual ou superior a 60 (sessenta) pontos, numa escala de 0 a 100, do total da prova objetiva (item 11.25).',
    'retificacoes': [], 'cargos': cargos, 'comuns': comuns,
}
Path(__file__).with_name('edital.json').write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
print(len(cargos), 'cargos,', sum(c['vagas'] or 0 for c in cargos), 'vagas')
for k, v in comuns.items():
    print(k, {a: len(b) for a, b in v.items()})
for c in cargos:
    print(c['codigo'], c['nome'], len(c['especificos']), '…', c['especificos'][-60:])
