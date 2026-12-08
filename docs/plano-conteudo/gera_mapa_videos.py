"""Mapa questão -> videoaula (cobertura de 100%) e extensão da fila a partir do n 301.

Entrada: pasta com a exportação só de leitura da produção (ver EXPORTA abaixo) e os arquivos do repo.
Saída: mapa-questao-video.csv, mapa-questao-video-excluidas.csv e fila-videos.json (itens 1–300 intactos,
exceto o campo novo "concurso").
Uso: python docs/plano-conteudo/gera_mapa_videos.py <pasta-da-exportacao>
(Rodar sobre a fila-videos.json só com os itens 1–300: os itens 301+ são gerados de novo.)

EXPORTA (na VPS, docker exec fuseaprova-postgres psql -U fuse -d fuse):
  q.csv      \\copy (select q.id, d.nome disciplina, a.nome assunto, q.aula->>'titulo' titulo, q.videoaula,
             p.cargo, p.ano, p.municipio, false img, left(q.enunciado,300) enun from questoes q join disciplinas d
             on d.id=q.disciplina_id join assuntos a on a.id=q.assunto_id left join provas_origem p on
             p.id=q.prova_origem_id where q.status='publicada') to stdout with csv header
  img.csv    id, alt_img (alternativas com '![') , md_img (enunciado/apoio com '![') e ref_img: o texto, sem o
             markdown da imagem, cita figura/imagem/ilustração/gráfico/esquema/desenho seguido de abaixo, acima,
             a seguir, seguinte, mostrado, representado... ou "observe/analise/veja a figura" (regex ~* do Postgres)
  cargos.txt ordem|nome|area|alunos com acesso pago (psql -A -F '|')
  prof.json  profissaoDoNomeDeCargo de cada cargo de prova + CARGOS_PALMITAL com PROFISSOES_DO_CARGO_PALMITAL
"""
import csv, json, re, sys, unicodedata, pathlib, collections
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import AgglomerativeClustering

RAIZ = pathlib.Path(__file__).resolve().parents[2]
PC = RAIZ / 'docs/plano-conteudo'
EXP = pathlib.Path(sys.argv[1])

def sem_acento(s):
    return unicodedata.normalize('NFD', s or '').encode('ascii', 'ignore').decode().lower()

def slugify(s, n=6):
    pal = [p for p in re.findall(r'[a-z0-9]+', sem_acento(s)) if p not in STOP]
    return '-'.join(pal[:n]) or 'video'

STOP = set('a o as os de da do das dos e em no na nos nas um uma para por com que se ao aos sua seu suas seus como qual quais sobre entre ou mais the of'.split())

# ------------------------------------------------------------------ questões
Q = {r['id']: r for r in csv.DictReader(open(EXP / 'q.csv', encoding='utf-8'))}
for r in Q.values():
    r['origem'] = 'publicada'
IMG = {r['id']: r for r in csv.DictReader(open(EXP / 'img.csv', encoding='utf-8'))}
PROF = json.load(open(EXP / 'prof.json', encoding='utf-8'))
ALUNOS = {}
for ln in open(EXP / 'cargos.txt', encoding='utf-8').read().splitlines()[1:]:
    p = ln.split('|')
    if len(p) == 4 and p[3].isdigit():
        ALUNOS[p[1]] = ALUNOS.get(p[1], 0) + int(p[3])
CARGOS = PROF['palmital']  # 49 cargos do edital
for c in CARGOS:
    c['alunos'] = ALUNOS.get(c['nome'], 0)
assert len(CARGOS) == 49 and sum(c['alunos'] for c in CARGOS) == 26, sum(c['alunos'] for c in CARGOS)
COD = {c['codigo']: c for c in CARGOS}

# Autorais em rascunho (dados/autorais/**): id sintético "autoral:<arquivo>#<i>"
AUT_DEST = {  # arquivo -> (tipo, destino, concurso)
    'comum-concordancia': ('no-ar', 'concordancia', None),
    'edu-referencial-pr': ('roteiro', 'referencial-curricular-parana', None),
    'edu-novo-pne': ('roteiro', 'novo-pne-2026-2036', None),
    'palmital-codigo-obras': ('roteiro', 'codigo-de-obras-palmital', 'palmital-2026'),
    'palmital-lei-organica': ('roteiro', 'lei-organica-palmital', 'palmital-2026'),
    'palmital-historia-geografia': ('roteiro', 'palmital-historia-geografia', 'palmital-2026'),
}
AUT_FILES = {}
for f in sorted((RAIZ / 'dados/autorais').rglob('*.json')):
    d = json.load(open(f, encoding='utf-8'))
    AUT_FILES[f.stem] = d
    for i, q in enumerate(d['questoes'], 1):
        qid = f'autoral:{f.parent.name}/{f.stem}#{i}'
        disc = {'comuns': 'Comuns', 'educacao': 'Conhecimentos Específicos', 'palmital': 'Conhecimentos Gerais'}[f.parent.name]
        Q[qid] = dict(id=qid, disciplina=disc, assunto=d['nome'], titulo=(q.get('aula') or {}).get('titulo', ''),
                      videoaula='', cargo='', origem='autoral', arquivo=f.stem, cargos_aut=d.get('cargos', []))
PUB = [k for k, r in Q.items() if r['origem'] == 'publicada']
print('publicadas', len(PUB), '· autorais em rascunho', len(Q) - len(PUB))

# ------------------------------------------------------------------ área e cargos de cada questão
AREA_PROF = {}
for p in 'medicina veterinaria enfermagem psicologia odontologia farmacia fisioterapia fonoaudiologia nutricao tecnico_enfermagem acs endemias saneamento vigilancia_saude radiologia farmacia_tecnico saude_bucal'.split():
    AREA_PROF[p] = 'Saúde'
for p in 'servico_social educador_social'.split():
    AREA_PROF[p] = 'Social'
AREA_PROF['professor'] = 'Educação'
for p in 'administrativo administracao contabilidade controle_interno licitacao fiscal_tributos ti jornalismo'.split():
    AREA_PROF[p] = 'Gestão pública'
for p in 'fiscal_obras arquitetura agronomia tecnico_agricola meio_ambiente'.split():
    AREA_PROF[p] = 'Obras/ambiente'
for p in 'motorista operador_maquinas mecanico eletricista pedreiro vigia coletor servicos_gerais'.split():
    AREA_PROF[p] = 'Operacional'

def comum(r):
    d = r['disciplina']
    if d.startswith('Língua'): return 'Português'
    if d.startswith('Matem'): return 'Matemática'
    if d.startswith('Conhecimentos Gerais'): return 'Geral'
    if d == 'Comuns': return 'Português' if 'Reg' in r['assunto'] or 'Concord' in r['assunto'] else 'Matemática'
    return None

for r in Q.values():
    r['prof'] = PROF['prova'].get(r['cargo']) if r['cargo'] else None
    r['comum'] = comum(r)
    if r['origem'] == 'autoral' and r['arquivo'].startswith('edu-'):
        r['prof'] = 'professor'
# área do assunto: a mais comum entre as questões com profissão; sem nenhuma, por palavra-chave
por_assunto = collections.defaultdict(collections.Counter)
for r in Q.values():
    if not r['comum'] and r['prof']:
        por_assunto[r['assunto']][AREA_PROF[r['prof']]] += 1
def area_kw(a):
    s = sem_acento(a)
    if re.search(r'engenh|constru|ambient|agro|topograf|urban|edifica|solo|florest|zootec|desenho', s): return 'Obras/ambiente'
    if re.search(r'educa|pedag|ensino|didat|escol|infantil|artes?\b|fisica|danca|musica|lingua (ingl|espan)', s): return 'Educação'
    if re.search(r'saude|clinic|enferm|terapia|nutri|medic|farm|odont|anatom|patolog|doenc|cozinha|aliment', s): return 'Saúde'
    if re.search(r'mecan|eletric|maquin|transit|limpeza|seguranca|vigil|cozinh|obra', s): return 'Operacional'
    if re.search(r'social|assist|famil|idoso', s): return 'Social'
    return 'Gestão pública'
def area_q(r):
    if r['comum']: return r['comum']
    if r['prof']: return AREA_PROF[r['prof']]
    c = por_assunto.get(r['assunto'])
    return c.most_common(1)[0][0] if c else area_kw(r['assunto'])
for r in Q.values():
    r['area'] = area_q(r)

def cargos_da_questao(r):
    if r['origem'] == 'autoral':
        ca = r['cargos_aut']
        return [c['codigo'] for c in CARGOS] if 'todos' in ca else [int(x) for x in ca]
    if r['comum']: return [c['codigo'] for c in CARGOS]
    return [c['codigo'] for c in CARGOS if r['prof'] and r['prof'] in c['prof']]
for r in Q.values():
    r['cargos'] = cargos_da_questao(r)

# ------------------------------------------------------------------ excluídas (imagem e defeito)
EXCL = {}
for k, i in IMG.items():
    if i['alt_img'] == 't' or i['ref_img'] == 't':
        EXCL[k] = 'depende de imagem' + (' (imagem ausente)' if i['md_img'] == 'f' and i['alt_img'] == 'f' else '')
rev = (RAIZ / 'docs/conteudo/revisao-questoes-aulas.md').read_text(encoding='utf-8')
PREF = collections.defaultdict(list)
for k in PUB:
    PREF[k[:8]].append(k)
DEF_KW = re.compile(r'ERRAD|SEM AULA|defeito|Defeitos|Erros de enunciado|cortad|truncad|lixo|colad|contaminad|perdid|sem texto de apoio|Sem texto de apoio|outra quest|de outras quest|expoentes', re.I)
IMG_KW = re.compile(r'imagem|imagens|figura|ilustra', re.I)
secao_sem_aula = rev.split('## Apontamentos por lote')[0]
def marca(ids_txt, motivo):
    for p in re.findall(r'\b[0-9a-f]{8}\b', ids_txt):
        for k in PREF.get(p, []):
            EXCL.setdefault(k, motivo)
marca(secao_sem_aula, 'defeito: sem aula própria, gabarito provavelmente errado (revisao-questoes-aulas.md)')
for ln in rev.split('## Apontamentos por lote')[1].splitlines():
    linha_def = bool(re.search(r'ERRAD|SEM AULA|Enunciado com defeito|^- Defeitos|Erros de enunciado|Alternativas perdidas|Dados com falha', ln))
    for seg in re.split(r';|\. (?=[A-Z])', ln):
        if IMG_KW.search(seg) and not re.search(r'imagem do enunciado', seg, re.I):
            marca(seg, 'depende de imagem ausente (revisao-questoes-aulas.md)')
        elif linha_def or DEF_KW.search(seg):
            marca(seg, 'defeito no enunciado ou gabarito (revisao-questoes-aulas.md)')
# já ligadas a um vídeo no ar continuam no vídeo
for k in list(EXCL):
    if Q[k]['videoaula']:
        del EXCL[k]

# ------------------------------------------------------------------ texto e similaridade
def texto(r):
    return sem_acento((r['titulo'] or '') + ' ' + (r['titulo'] or '') + ' ' + re.sub(r'!\[[^\]]*\]\([^)]*\)', '', r.get('enun') or '')[:160])
IDS = list(Q)
POS = {k: i for i, k in enumerate(IDS)}
VEC = TfidfVectorizer(stop_words=list(STOP), min_df=2, sublinear_tf=True)
X = VEC.fit_transform([texto(Q[k]) for k in IDS])
def vec(ids):
    v = np.asarray(X[[POS[k] for k in ids]].mean(axis=0)).ravel()
    n = np.linalg.norm(v)
    return v / n if n else v

# ------------------------------------------------------------------ destino de cada questão
DEST = {}  # id -> (slug, tipo)
for k in Q:
    if Q[k]['videoaula']:
        DEST[k] = (Q[k]['videoaula'], 'no-ar')

FILA = json.loads((PC / 'fila-videos.json').read_text(encoding='utf-8'))
FILA = [x for x in FILA if x['n'] <= 300]
TEMAS = list(csv.DictReader(open(RAIZ / 'docs/conteudo/videos-temas.csv', encoding='utf-8-sig')))
TEMA_KEY = {t['tema'] + ' (' + t['assunto'] + ')': t for t in TEMAS}
VA_SLUG, VA_ARQ, VA_ASSUNTO = {}, {}, {}
for f in sorted((RAIZ / 'docs/videoaulas').glob('roteiros-*.md')):
    for m in re.finditer(r'^## (VA-\d+) · (.*)\n`([a-z0-9-]+)`[^·\n]*· ([^·\n]*) · (\d+) quest', f.read_text(encoding='utf-8'), re.M):
        VA_SLUG[m.group(1)] = m.group(3); VA_ARQ[m.group(1)] = f.name[9:11]; VA_ASSUNTO[m.group(1)] = (m.group(2), m.group(4).strip(), int(m.group(5)))

def slug_fila(x):
    if x['roteiro'] and x['estado'] == 'ligar-a-existente':
        return VA_SLUG[x['roteiro']]
    return x.get('slug_roteiro') or x['slug']

# Grupos de destino: slug -> dict(tipo, ids, ...). Ordem de preferência: no-ar > roteiro > novo.
GRUPOS = collections.OrderedDict()
def grupo(slug, **kw):
    g = GRUPOS.setdefault(slug, dict(slug=slug, ids=[], **kw))
    return g
def atribui(k, slug):
    if k in DEST or k in EXCL: return
    g = GRUPOS[slug]
    DEST[k] = (slug, g['tipo']); g['ids'].append(k)

# no-ar: grupos com o assunto de cada vídeo
for k, (s, t) in list(DEST.items()):
    grupo(s, tipo='no-ar', assunto=Q[k]['assunto'], n=None)['ids'].append(k)
# temas do CSV de fase 1: o vídeo no ar é o mais comum entre as questões do tema
CSV_DEST = {}
for t in TEMAS:
    vs = collections.Counter(Q[i]['videoaula'] for i in t['ids'].split() if i in Q and Q[i]['videoaula'])
    if vs:
        CSV_DEST[t['tema'] + ' (' + t['assunto'] + ')'] = vs.most_common(1)[0][0]

# fila 1–300 (roteiro ou em produção)
FILA_SLUG = {}
for x in FILA:
    s = slug_fila(x)
    FILA_SLUG[x['n']] = s
    tipo = 'roteiro' if x['estado'] != 'sem-roteiro' else 'novo-tema'
    grupo(s, tipo=tipo, assunto=x['tema'].rsplit(' (', 1)[1][:-1] if ' (' in x['tema'] else '', n=x['n'])
for x in FILA:  # temas do CSV primeiro
    t = TEMA_KEY.get(x['tema'])
    if t:
        for i in t['ids'].split():
            if i in Q: atribui(i, FILA_SLUG[x['n']])
# os 20 roteiros da fase 2 que ficaram fora dos 300: tema do CSV pelo assunto e pela semelhança do título
NA_FILA = {x['roteiro'].split()[0] for x in FILA if x['roteiro']}
USADOS = {x['tema'] for x in FILA}
EXTRA_ROT = []
for va, (tit, ass, nq) in VA_ASSUNTO.items():
    if VA_ARQ[va] not in ('03', '04', '05', '06') or va in NA_FILA:
        continue
    cands = [t for t in TEMAS if sem_acento(t['assunto']).startswith(sem_acento(ass)[:12]) and t['tema'] + ' (' + t['assunto'] + ')' not in USADOS]
    if not cands:
        cands = [t for t in TEMAS if t['tema'] + ' (' + t['assunto'] + ')' not in USADOS]
    tv = VEC.transform([sem_acento(tit)]).toarray().ravel()
    def sc(t):
        ids = [i for i in t['ids'].split() if i in Q]
        return float(vec(ids) @ tv) if ids else 0
    best = max(cands, key=sc)
    key = best['tema'] + ' (' + best['assunto'] + ')'
    USADOS.add(key)
    s = VA_SLUG[va]
    grupo(s, tipo='roteiro', assunto=best['assunto'], n=None, va=va, tema=tit + ' (' + best['assunto'] + ')', arquivo=VA_ARQ[va])
    EXTRA_ROT.append((va, tit, key))
    for i in best['ids'].split():
        if i in Q: atribui(i, s)
# os temas novos da fila (sem linha no CSV): as questões do assunto mais parecidas com o nome do tema
for x in FILA:
    if x['tema'] in TEMA_KEY: continue
    s = FILA_SLUG[x['n']]
    label, ass = x['tema'].rsplit(' (', 1)
    ass = ass[:-1]
    pool = [k for k in PUB if Q[k]['assunto'] == ass and k not in DEST and k not in EXCL]
    if not pool: continue
    P = X[[POS[k] for k in pool]]
    tv = VEC.transform([sem_acento(label)]).toarray().ravel()
    sims = P @ tv
    top = [pool[i] for i in np.argsort(-sims)[:x['questoes']] if sims[i] > 0]
    if top:
        cv = vec(top)
        sims = P @ cv
        top = [pool[i] for i in np.argsort(-sims)[:x['questoes']] if sims[i] >= 0.2]
    for k in top: atribui(k, s)
# autorais com destino conhecido
for k, r in Q.items():
    if r['origem'] == 'autoral' and r['arquivo'] in AUT_DEST:
        tipo, s, conc = AUT_DEST[r['arquivo']]
        if s not in GRUPOS:
            va = next(v for v, sl in VA_SLUG.items() if sl == s)
            grupo(s, tipo='roteiro', assunto=r['assunto'], n=None, va=va, tema=VA_ASSUNTO[va][0] + ' (' + r['assunto'] + ')', arquivo=VA_ARQ[va], concurso=conc)
        DEST[k] = (s, GRUPOS[s]['tipo']); GRUPOS[s]['ids'].append(k)
# temas de 5+ do CSV ainda sem vídeo nem roteiro: novo-tema com o nome do levantamento
SLUGS_USADOS = set(GRUPOS) | {x['slug'] for x in FILA}
def slug_unico(base):
    s, i = base, 2
    while s in SLUGS_USADOS:
        s = f'{base}-{i}'; i += 1
    SLUGS_USADOS.add(s)
    return s
for t in TEMAS:
    key = t['tema'] + ' (' + t['assunto'] + ')'
    if key in USADOS: continue
    ids = [i for i in t['ids'].split() if i in Q and i not in DEST and i not in EXCL]
    if key in CSV_DEST:
        for i in ids: atribui(i, CSV_DEST[key])
        continue
    if len(ids) < 5:
        continue  # o que sobrou vai para o agrupamento
    s = slug_unico(slugify(t['tema']))
    grupo(s, tipo='novo-tema', assunto=t['assunto'], n=None, tema=key)
    for i in ids: atribui(i, s)

# Questões novas (FAU 2026 e outras) que tratam de um tema que já tem grupo: mesmo assunto, similaridade >= 0,3
def anexa_por_similaridade(lim=0.3):
    por_ass = collections.defaultdict(list)
    for s, g in GRUPOS.items():
        if g['ids']:
            ass = collections.Counter(Q[k]['assunto'] for k in g['ids']).most_common(1)[0][0]
            por_ass[ass].append(s)
    cent = {s: vec(g['ids']) for s, g in GRUPOS.items() if g['ids']}
    for k in Q:
        if k in DEST or k in EXCL: continue
        cs = por_ass.get(Q[k]['assunto'])
        if not cs: continue
        v = X[POS[k]].toarray().ravel()
        sims = [(float(cent[s] @ v), s) for s in cs]
        sim, s = max(sims)
        if sim >= lim:
            atribui(k, s)
anexa_por_similaridade()

# ------------------------------------------------------------------ o que sobrou: temas novos e pacotes
def titulo_topico(c):
    cv = vec(c)
    rep = max(c, key=lambda k: float(X[POS[k]].toarray().ravel() @ cv))
    return Q[rep]['titulo'] or Q[rep]['assunto']

SOBRA = [k for k in Q if k not in DEST and k not in EXCL]
print('sobraram para agrupar', len(SOBRA))
por_ass = collections.defaultdict(list)
for k in SOBRA:
    por_ass[(Q[k]['area'], Q[k]['assunto'])].append(k)
TOPICOS = collections.defaultdict(list)  # (area, assunto) -> [[ids], ...]
for (area, ass), ids in sorted(por_ass.items()):
    if Q[ids[0]]['origem'] == 'autoral':  # cada arquivo autoral é um tema
        clusters = [ids]
    elif len(ids) == 1:
        clusters = [ids]
    else:
        M = X[[POS[k] for k in ids]].toarray()
        lab = AgglomerativeClustering(n_clusters=None, metric='cosine', linkage='average', distance_threshold=0.65).fit_predict(M)
        cl = collections.defaultdict(list)
        for k, l in zip(ids, lab): cl[l].append(k)
        clusters = list(cl.values())
        # grupos pequenos com o mesmo título de mini-aula são o mesmo tópico
        pequenos = collections.defaultdict(list)
        for c in [c for c in clusters if len(c) < 5]:
            pequenos[sem_acento(titulo_topico(c))].extend(c)
        clusters = [c for c in clusters if len(c) >= 5] + list(pequenos.values())
    for c in clusters:
        if len(c) >= 5:
            # nome: o título mais central do grupo
            cv = vec(c)
            rep = max(c, key=lambda k: float(X[POS[k]].toarray().ravel() @ cv))
            nome = Q[c[0]]['assunto'] if Q[c[0]]['origem'] == 'autoral' else (Q[rep]['titulo'] or ass)
            s = slug_unico(slugify(nome))
            conc = 'palmital-2026' if Q[c[0]]['origem'] == 'autoral' and Q[c[0]]['arquivo'].startswith('palmital') else None
            grupo(s, tipo='novo-tema', assunto=ass, n=None, tema=nome + ' (' + ass + ')', concurso=conc)
            for k in c: atribui(k, s)
        else:
            TOPICOS[(area, ass)].append(c)

def cadeia(tops):
    """Ordena os tópicos pelo vizinho mais parecido, para que cada pacote junte tópicos próximos."""
    cents = [vec(c) for c in tops]
    resto, ordem = list(range(1, len(tops))), [0]
    while resto:
        u = cents[ordem[-1]]
        j = max(resto, key=lambda i: float(cents[i] @ u))
        resto.remove(j); ordem.append(j)
    return [tops[i] for i in ordem]

def fatia(tops):
    n = -(-len(tops) // 6)
    base, extra = divmod(len(tops), n)
    out, i = [], 0
    for j in range(n):
        t = base + (1 if j < extra else 0)
        out.append(tops[i:i + t]); i += t
    return out

PACOTES = []  # (area, nome_assunto, [tópicos])
sobra_area = collections.defaultdict(list)
for (area, ass), tops in sorted(TOPICOS.items()):
    if len(tops) < 3:
        sobra_area[area].extend(tops); continue
    for p in fatia(cadeia(tops)):
        PACOTES.append((area, ass, p))
for area, tops in sorted(sobra_area.items()):
    if len(tops) >= 3:
        for p in fatia(cadeia(tops)):
            asss = collections.Counter(Q[k]['assunto'] for c in p for k in c)
            PACOTES.append((area, ' · '.join(a for a, _ in asss.most_common(3)), p))
    else:  # menos de 3 tópicos na área inteira: entram no pacote menor da mesma área
        alvo = min((x for x in PACOTES if x[0] == area), key=lambda x: len(x[2]), default=None)
        if alvo is None:
            PACOTES.append((area, 'Outros assuntos', tops))
        else:
            alvo[2].extend(tops)
cont = collections.Counter()
for area, ass, tops in PACOTES:
    nome_ass = ass if len(ass) < 60 else ass[:57] + '…'
    cont[nome_ass] += 1
    s = slug_unico('pontos-' + slugify(ass.split(' · ')[0], 4) + f'-{cont[nome_ass]}')
    grupo(s, tipo='novo-pacote', assunto=ass, n=None, tema=f'Pontos que mais caem em {nome_ass} · {cont[nome_ass]} ({ass.split(" · ")[0]})',
          topicos=[titulo_topico(c) for c in tops])
    for c in tops:
        for k in c: atribui(k, s)

# ------------------------------------------------------------------ conferência: 100% das questões
faltam = [k for k in Q if k not in DEST and k not in EXCL]
assert not faltam, len(faltam)
assert not (set(DEST) & set(EXCL))
for s, g in GRUPOS.items():
    assert all(DEST[k][0] == s for k in g['ids'])
pub_map = sum(1 for k in PUB if k in DEST)
pub_exc = sum(1 for k in PUB if k in EXCL)
assert pub_map + pub_exc == len(PUB)
print(f'publicadas {len(PUB)} = no mapa {pub_map} + excluídas {pub_exc}')
for area, _, tops in PACOTES:
    assert 3 <= len(tops) or sum(1 for x in PACOTES if x[0] == area) == 1, (area, len(tops))

# ------------------------------------------------------------------ gravação do mapa
with open(PC / 'mapa-questao-video.csv', 'w', encoding='utf-8', newline='') as f:
    w = csv.writer(f)
    w.writerow(['id_questao', 'slug_video', 'tipo', 'concurso'])  # concurso vazio = serve a qualquer concurso
    for k in IDS:
        if k in DEST:
            w.writerow([k, *DEST[k], GRUPOS[DEST[k][0]].get('concurso') or ''])
with open(PC / 'mapa-questao-video-excluidas.csv', 'w', encoding='utf-8', newline='') as f:
    w = csv.writer(f)
    w.writerow(['id_questao', 'motivo'])
    for k in IDS:
        if k in EXCL:
            w.writerow([k, EXCL[k]])

# ------------------------------------------------------------------ itens novos da fila
ABREV = [(r'Médico Clínico Geral (40h|20h)', 'Médico CG'), (r'Enfermeiro 12/36', 'Enfermeiro'), (r'Vigia 12X36', 'Vigia'),
         (r'Técnico Controle .*', 'Técnico de Controle')]
def nomes(cods):
    out = []
    for c in sorted(cods):
        n = COD[c]['nome']
        for a, b in ABREV:
            n = re.sub('^' + a + '$', b, n)
        if n not in out: out.append(n)
    return out
def cargos_e_peso(ids, minimo):
    cnt = collections.Counter(c for k in ids for c in Q[k]['cargos'])
    cods = {c for c, n in cnt.items() if n >= minimo}
    alunos = sum(COD[c]['alunos'] for c in cods)
    txt = 'todos' if len(cods) == 49 else (f'{len(cods)}: ' + ', '.join(nomes(cods)) if cods else '0')
    return txt, alunos, 0.5 * len(cods) / 49 + 0.5 * alunos / 26, cods

LACUNAS = [  # 03-lacunas-edital-por-cargo.md: itens do Anexo II sem nenhuma questão no app nem autoral pronta
    ('bens-publicos', 'Bens públicos: classificação e regime jurídico (Direito administrativo)', 'Gestão pública', [305, 127], None),
    ('servicos-publicos', 'Serviços públicos: conceito, modalidades e formas de prestação (Direito administrativo)', 'Gestão pública', [305, 127], None),
    ('leitura-projetos-mapas-urbanos', 'Leitura de projetos e mapas urbanos: escala e convenções (Obras e urbanismo)', 'Obras/ambiente', [305, 103], None),
    ('cau-normas-projeto', 'Exercício da arquitetura (Lei 12.378/2010) e normas de projeto NBR 6492, 13532 e 15575 (Arquitetura)', 'Obras/ambiente', [103], None),
    ('bim-modelagem', 'BIM: modelagem da informação da construção (Arquitetura)', 'Obras/ambiente', [103], None),
    ('codigo-tributario-palmital', 'Código Tributário de Palmital: IPTU, ITBI, ISS, taxas e obrigações acessórias (Legislação municipal)', 'Gestão pública', [108], 'palmital-2026'),
    ('tratamento-agua-reagentes', 'Tratamento da água: fases, reagentes e preparo de soluções (Saneamento)', 'Saúde', [101], None),
    ('codigo-saude-parana', 'Código de Saúde do Paraná (Lei 13.331/2001) (Vigilância sanitária)', 'Saúde', [101], None),
    ('politica-ambiental-parana', 'Política ambiental do Paraná (Legislação ambiental)', 'Obras/ambiente', [307], None),
    ('politica-ambiental-palmital', 'Política municipal de meio ambiente de Palmital (Legislação municipal)', 'Obras/ambiente', [307], 'palmital-2026'),
    ('biodiversidade-biosseguranca', 'Convenção da Diversidade Biológica e Lei de Biossegurança (Lei 11.105/2005) (Legislação ambiental)', 'Obras/ambiente', [307], None),
    ('planejamento-estrategico', 'Planejamento estratégico: missão, cenários e análise SWOT (Administração)', 'Gestão pública', [122, 123, 124, 125, 126, 127, 128, 129], None),
    ('gerenciamento-projetos', 'Gerenciamento de projetos: escopo, tempo, custos e riscos (Administração)', 'Gestão pública', [122, 123, 124, 125, 126, 127, 128, 129], None),
    ('siafic-prestacao-contas', 'SIAFIC (Decreto 10.540/2020) e prestação de contas ao Tribunal de Contas (Contabilidade pública)', 'Gestão pública', [122, 123, 124, 125, 126, 127, 128, 129], None),
    ('pericia-previdenciaria', 'Análise previdenciária: perícia, incapacidade e benefícios do INSS (Medicina)', 'Saúde', [115], None),
    ('lei-8112-servidor-federal', 'Lei 8.112/1990: regime jurídico do servidor (Servidores públicos)', 'Gestão pública', [110], None),
    ('legislacao-comunicacao-social', 'Leis da comunicação pública: agências (12.232/2010), direito de resposta (13.188/2015) e ética do jornalista (Jornalismo)', 'Gestão pública', [111], None),
    ('relacoes-etnico-raciais', 'Relações étnico-raciais no Brasil (Serviço social)', 'Social', [102], None),
    ('alienacao-parental-reducao-danos', 'Alienação parental (Lei 12.318/2010), redução de danos e população de rua (Educação social)', 'Social', [303], None),
    ('infeccao-hospitalar-portaria-2616', 'Controle de infecção hospitalar (Portaria 2.616/1998) (Radiologia)', 'Saúde', [309], None),
    ('legislacao-tecnico-radiologia', 'Lei 7.394/1985 e RDC 611/2022: o técnico em radiologia e a proteção radiológica (Radiologia)', 'Saúde', [309], None),
    ('farmacoeconomia-farmacoepidemiologia', 'Farmacoeconomia e farmacoepidemiologia (Farmácia)', 'Saúde', [107], None),
]

NOVOS = []
for s, g in GRUPOS.items():
    if g.get('n') is not None or g['tipo'] == 'no-ar' or not g['ids']:
        continue
    minimo = 1 if g['tipo'] == 'novo-pacote' else 2
    ctxt, alunos, peso, _ = cargos_e_peso(g['ids'], minimo)
    area = collections.Counter(Q[k]['area'] for k in g['ids']).most_common(1)[0][0]
    item = dict(slug=s, tema=g.get('tema') or s, questoes=len(g['ids']), area=area, cargos=ctxt, alunos=alunos,
                roteiro=None, estado='sem-roteiro', tipo=g['tipo'], concurso=g.get('concurso'))
    if g['tipo'] == 'roteiro':
        item.update(roteiro=f"{g['va']} ({g['arquivo']})", estado='roteiro-pronto', slug_roteiro=s, arquivo_roteiro=g['arquivo'])
    if g['tipo'] == 'novo-pacote':
        item['topicos'] = g['topicos']
    item['_prio'] = len(g['ids']) * peso
    NOVOS.append(item)
for s, tema, area, cods, conc in LACUNAS:
    cods = set(cods)
    alunos = sum(COD[c]['alunos'] for c in cods)
    peso = 0.5 * len(cods) / 49 + 0.5 * alunos / 26
    NOVOS.append(dict(slug=slug_unico(s), tema=tema, questoes=0, area=area, cargos=f'{len(cods)}: ' + ', '.join(nomes(cods)),
                      alunos=alunos, roteiro=None, estado='sem-roteiro', tipo='lacuna-edital', concurso=conc, _prio=5 * peso))
NOVOS.sort(key=lambda x: (-x['_prio'], -x['questoes'], x['slug']))
fila_tot = json.loads((PC / 'fila-videos.json').read_text(encoding='utf-8'))[:300]
for x in fila_tot:
    x.setdefault('concurso', None)
for i, x in enumerate(NOVOS, 301):
    del x['_prio']
    fila_tot.append({'n': i, **x})
(PC / 'fila-videos.json').write_text(json.dumps(fila_tot, ensure_ascii=False, indent=1), encoding='utf-8')

# ------------------------------------------------------------------ números para a FABRICA-VIDEOS.md
tipos = collections.Counter(x.get('tipo', 'fila-300') for x in fila_tot)
print('fila', len(fila_tot), dict(tipos))
noar = {s for s, g in GRUPOS.items() if g['tipo'] == 'no-ar'}
print('vídeos no ar', len(noar), '· total de vídeos para 100%:', len(noar) + len(fila_tot) - 1)  # n 68 vai para o VA-075
cnt = collections.Counter(t for _, t in DEST.values())
print('mapa por tipo (todas):', dict(cnt))
print('mapa por tipo (publicadas):', dict(collections.Counter(DEST[k][1] for k in PUB if k in DEST)))
print('excluídas:', dict(collections.Counter(EXCL.values())))
print('EXTRA_ROT', *EXTRA_ROT, sep='\n  ')
json.dump(dict(Q={k: dict(area=r['area'], cargos=r['cargos'], origem=r['origem'], comum=r['comum']) for k, r in Q.items()},
               DEST=DEST, EXCL=EXCL, noar=sorted(noar), cargos=CARGOS), open(EXP / 'resultado.json', 'w', encoding='utf-8'), ensure_ascii=False)
