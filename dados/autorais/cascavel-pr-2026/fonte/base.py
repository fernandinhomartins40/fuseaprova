"""Monta os JSON das autorais de Cascavel. Cada arquivo de questões chama q(...) e grava().
A alternativa certa vem primeiro; a posição é sorteada em rodízio (o app reordena de novo)."""
import json, re
from pathlib import Path
QS = []
def q(enun, certa, erradas, expl, titulo, aula, dica, bolso, fonte, dif=2, atencao=None):
    assert len(erradas) == 4, enun
    i = len(QS) * 2 % 5
    alt = list(erradas); alt.insert(i, certa)
    assert len({a.lower() for a in alt}) == 5, enun
    a = {'titulo': titulo, 'texto': aula, 'exemplos': []}
    if atencao: a['atencao'] = atencao
    tudo = ' '.join([enun, expl, aula, dica, bolso, *alt])
    assert '—' not in tudo and not re.search(r'\b(letra|alternativa) [A-E]\b', tudo), enun
    m = max(len(x) for x in erradas)
    if len(certa) > 1.35 * m: print('certa longa:', enun[:70], len(certa), m)
    QS.append({'enunciado': enun, 'alternativas': [{'letra': 'ABCDE'[k], 'texto': t} for k, t in enumerate(alt)],
               'gabarito': 'ABCDE'[i], 'explicacao': expl, 'aula': a, 'dica': dica, 'dicaBolso': bolso, 'fonte': fonte, 'dificuldade': dif})
def grava(assunto, nome, cargos='todos'):
    d = {'assunto': assunto, 'nome': nome, 'cargos': cargos, 'status': 'rascunho', 'origem': 'autoral', 'questoes': QS}
    assert len({x['enunciado'] for x in QS}) == len(QS)
    p = Path(__file__).resolve().parent.parent / f'{assunto}.json'
    p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    print(assunto, len(QS))
