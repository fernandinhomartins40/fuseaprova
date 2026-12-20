"""Confere os arquivos da biblioteca de autorais. Uso: python -I -X utf8 conferir.py [chave...]"""
import collections
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
AQUI = Path(__file__).parent
erros, total, vistos = [], 0, {}
so = set(sys.argv[1:])
for f in sorted(AQUI.glob('*.json')):
    try:
        d = json.loads(f.read_text(encoding='utf-8'))
    except ValueError as e:
        erros.append(f'{f.name}: JSON inválido: {e}')
        continue
    mostra = not so or f.stem in so
    e = lambda i, m: mostra and erros.append(f'{f.name} #{i}: {m}')
    if d.get('assunto') != f.stem or not f.stem.startswith('bib-'):
        e(0, 'assunto diferente do nome do arquivo ou sem bib-')
    if d.get('cargos') != 'todos' or d.get('origem') != 'autoral' or d.get('status') != 'rascunho' or not d.get('nome'):
        e(0, 'cabeçalho (nome, cargos, origem, status)')
    qs = d.get('questoes', [])
    gab, maior = collections.Counter(), 0
    for i, q in enumerate(qs, 1):
        for k in ('enunciado', 'explicacao', 'fonte', 'dica', 'dicaBolso'):
            if not str(q.get(k) or '').strip():
                e(i, f'falta {k}')
        a = q.get('alternativas') or []
        if [x.get('letra') for x in a] != list('ABCDE'):
            e(i, 'alternativas devem ser A a E')
            continue
        textos = [x['texto'].strip() for x in a]
        if len({t.lower() for t in textos}) != 5 or not all(textos):
            e(i, 'alternativa vazia ou repetida')
        if q.get('gabarito') not in list('ABCDE'):
            e(i, 'gabarito')
            continue
        if q.get('dificuldade') not in (1, 2, 3):
            e(i, 'dificuldade')
        au = q.get('aula') or {}
        if not all(isinstance(au.get(k), str) and au[k].strip() for k in ('titulo', 'texto')) or not isinstance(au.get('exemplos'), list):
            e(i, 'aula (titulo, texto, exemplos)')
        tudo = ' '.join([q.get('enunciado', ''), q.get('explicacao', ''), *textos])
        if re.search(r'(todas|nenhuma) (as|das) (anteriores|alternativas|acima)', tudo, re.I):
            e(i, 'todas/nenhuma das anteriores')
        if re.search(r'\balternativa [A-E]\b|\bletra [A-E]\b', q.get('explicacao', '')):
            e(i, 'a explicação cita a letra: a ordem das alternativas muda no app')
        if '—' in tudo:
            e(i, 'travessão')
        gab[q['gabarito']] += 1
        tam = [len(t) for t in textos]
        certa = tam['ABCDE'.index(q['gabarito'])]
        maior += certa == max(tam) and certa > 1.25 * sorted(tam)[-2]
        chave = re.sub(r'\W+', ' ', q['enunciado'].lower()).strip()
        if chave in vistos:
            e(i, f'enunciado repetido em {vistos[chave]}')
        vistos[chave] = f'{f.name} #{i}'
    n = len(qs)
    if n and max(gab.values()) > 0.4 * n and n >= 15:
        e(0, f'gabaritos concentrados: {dict(gab)}')
    if maior > 0.25 * max(n, 1):
        e(0, f'a certa é bem maior que as outras em {maior} de {n}')
    if mostra:
        total += n
        print(f'{n:4d}  {f.stem}  {dict(sorted(gab.items()))}')
print('\n'.join(erros[:80]))
print(f'{total} questões:', f'{len(erros)} ERROS' if erros else 'OK')
