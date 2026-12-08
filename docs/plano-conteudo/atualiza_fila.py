"""Marca na fila os temas que ganharam roteiro nos arquivos da fábrica (roteiros-10/11/12).
Os roteiristas trabalham na ordem do campo n dentro da sua área, então o k-ésimo roteiro é o k-ésimo item sem roteiro.
Uso: python docs/plano-conteudo/atualiza_fila.py"""
import json, re, pathlib
RAIZ = pathlib.Path(__file__).resolve().parents[2]
FILA = RAIZ / 'docs/plano-conteudo/fila-videos.json'
ARQS = {'10': ('roteiros-10-saude.md', lambda a: a == 'Saúde'),
        '11': ('roteiros-11-gestao-publica.md', lambda a: a.startswith('Gest')),
        '12': ('roteiros-12-educacao-operacional-social.md', lambda a: a in ('Educação', 'Operacional', 'Social', 'Obras/ambiente', 'Geral'))}
# Temas que o roteirista pulou porque repetem um vídeo que já existe: as questões vão para esse vídeo.
PULADOS = {68: 'VA-075'}
fila = json.loads(FILA.read_text(encoding='utf-8'))
for x in fila:
    if x['n'] in PULADOS:
        x.update(estado='ligar-a-existente', roteiro=PULADOS[x['n']], arquivo_roteiro=None, slug_roteiro=None)
for num, (nome, da_area) in ARQS.items():
    arq = RAIZ / 'docs/videoaulas' / nome
    if not arq.exists():
        continue
    rots = re.findall(r'^## (VA-\d+) · .*\n`([a-z0-9-]+)`', arq.read_text(encoding='utf-8'), re.M)
    itens = sorted([x for x in fila if da_area(x['area']) and (x['estado'] == 'sem-roteiro' or x.get('arquivo_roteiro') == num) and x['n'] not in PULADOS], key=lambda x: x['n'])
    for x, (va, slug) in zip(itens, rots):
        x.update(roteiro=f'{va} ({num})', slug_roteiro=slug, arquivo_roteiro=num, estado='roteiro-pronto' if x['estado'] == 'sem-roteiro' else x['estado'])
    print(nome, len(rots), 'roteiros')
# Arquivos da fábrica a partir do 13 marcam o item da fila em cada roteiro: <!-- fila n=123 --> logo abaixo do cabeçalho.
por_n = {x['n']: x for x in fila}
for arq in sorted((RAIZ / 'docs/videoaulas').glob('roteiros-1[3-9]-*.md')) + sorted((RAIZ / 'docs/videoaulas').glob('roteiros-[2-9][0-9]-*.md')):
    num = arq.name[9:11]
    rots = re.findall(r'^## (VA-\d+) · .*\n`([a-z0-9-]+)`.*\n<!-- fila n=(\d+) -->', arq.read_text(encoding='utf-8'), re.M)
    for va, slug, n in rots:
        x = por_n[int(n)]
        x.update(roteiro=f'{va} ({num})', slug_roteiro=slug, arquivo_roteiro=num, estado='roteiro-pronto' if x['estado'] == 'sem-roteiro' else x['estado'])
    print(arq.name, len(rots), 'roteiros')
FILA.write_text(json.dumps(fila, ensure_ascii=False, indent=1), encoding='utf-8')
from collections import Counter
print(Counter(x['estado'] for x in fila))
