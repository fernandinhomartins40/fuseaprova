"""Monta os JSON das autorais de Gramado (Consulplan: 4 alternativas). Cada arquivo chama q(...) e grava().
A alternativa certa vem primeiro; a posição sai em rodízio (o importador embaralha de novo)."""
import json, re
from pathlib import Path
QS = []
LONGAS = []
def q(enun, certa, erradas, expl, titulo, aula, dica, bolso, fonte, dif=2):
    assert len(erradas) == 3, enun
    i = len(QS) * 3 % 4 if len(QS) % 8 < 4 else (len(QS) + 1) % 4
    alt = list(erradas); alt.insert(i, certa)
    assert len({a.lower() for a in alt}) == 4, enun
    tudo = ' '.join([enun, expl, aula, dica, bolso, *alt])
    assert '—' not in tudo and not re.search(r'\b(letra|alternativa) [A-E]\b', tudo), enun
    m = max(len(x) for x in erradas)
    if len(certa) > 1.25 * m: LONGAS.append(enun[:70])
    QS.append({'enunciado': enun, 'alternativas': [{'letra': 'ABCD'[k], 'texto': t} for k, t in enumerate(alt)],
               'gabarito': 'ABCD'[i], 'explicacao': expl, 'aula': {'titulo': titulo, 'texto': aula, 'exemplos': []},
               'dica': dica, 'dicaBolso': bolso, 'fonte': fonte, 'dificuldade': dif})
def grava(assunto, nome, cargos='todos'):
    d = {'assunto': assunto, 'nome': nome, 'cargos': cargos, 'status': 'rascunho', 'origem': 'autoral', 'questoes': QS}
    assert len({x['enunciado'] for x in QS}) == len(QS)
    p = Path(__file__).resolve().parent.parent / f'{assunto}.json'
    p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    from collections import Counter
    print(assunto, len(QS), dict(Counter(x['gabarito'] for x in QS)), 'certa bem maior:', len(LONGAS), LONGAS[:12])
