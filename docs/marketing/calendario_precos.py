"""Calendário de preços dos concursos (D85, plano de lançamento de 19/12/2026).

Lê a vitrine pública (JSON salvo de /api/publico/concursos) e o nível de cada concurso no
PLANO-LANCAMENTO-CONCURSOS.md. Concurso que não está no plano ganha o nível pela regra do
MANUAL-CAMPANHAS.md (seção 6): A só os 5 grandes; B cidade grande;
C câmara, processo seletivo ou até 5 cargos;
B o resto. Palmital fica de fora (segue o preço global).

Regra das datas (a mesma do plano):
  anúncios começam em max(23/12/2026, prova - 45/30/21 dias para A/B/C);
  R$ 197 vale até min(início + 10 dias, prova - 7 dias); depois, R$ 297 até a prova.

Uso: python calendario_precos.py <vitrine.json>
Gera precos-concursos.json (entrada do `concurso:precos`) e CALENDARIO-PRECOS.md, nesta pasta.
"""
import datetime as dt
import json
import pathlib
import re
import sys

PASTA = pathlib.Path(__file__).resolve().parent
INICIO_MIN = dt.date(2026, 12, 23)
DIAS_ANTES = {'A': 45, 'B': 30, 'C': 21}
PROMO, CHEIO = 19700, 29700
GRANDES = {'chapeco-sc-2026', 'itapema-sc-2026', 'santa-luzia-mg-2026', 'sao-jose-dos-pinhais-pr-2026', 'extrema-mg-2026'}
FORA = {'palmital-pr-2026'}
# Cidade ou órgão grande com poucos cargos fica no B, como Pinhais e Piraquara no plano.
CIDADE_GRANDE = {'sao-goncalo-rj-2026', 'defensoria-df-2026', 'balneario-camboriu-sc-2026'}


def niveis_do_plano() -> dict[str, str]:
    texto = (PASTA / 'PLANO-LANCAMENTO-CONCURSOS.md').read_text(encoding='utf-8')
    return {m[1]: m[2] for m in re.finditer(r'^\| ([a-z0-9-]+) \| ([ABC]) \|', texto, re.M)}


def nivel_pela_regra(c: dict) -> str:
    if c['slug'] in GRANDES:
        return 'A'
    if c['slug'] in CIDADE_GRANDE:
        return 'B'
    n = c['cargos'] if isinstance(c['cargos'], int) else len(c['cargos'] or [])
    if c['slug'].startswith('camara-') or c['slug'].endswith('-ps') or n <= 5:
        return 'C'
    return 'B'


def br(d: dt.date) -> str:
    return d.strftime('%d/%m/%Y')


def main() -> None:
    vitrine = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
    concursos = vitrine['concursos'] if isinstance(vitrine, dict) else vitrine
    plano = niveis_do_plano()
    itens, linhas = [], []
    for c in sorted(concursos, key=lambda c: (c['dataProva'] or '9999', c['slug'])):
        if c['slug'] in FORA or not c['dataProva']:
            continue
        prova = dt.date.fromisoformat(c['dataProva'][:10])
        nivel = plano.get(c['slug']) or nivel_pela_regra(c)
        origem = 'plano' if c['slug'] in plano else 'regra'
        inicio = max(INICIO_MIN, prova - dt.timedelta(days=DIAS_ANTES[nivel]))
        ate = min(inicio + dt.timedelta(days=10), prova - dt.timedelta(days=7))
        itens.append({'slug': c['slug'], 'precoCentavos': CHEIO, 'precoDeCentavos': None,
                      'promoCentavos': PROMO, 'promoAte': ate.isoformat()})
        linhas.append(f"| {c['slug']} | {c['banca']} | {nivel} ({origem}) | {br(prova)} | {br(inicio)} | {br(ate)} |")
    (PASTA / 'precos-concursos.json').write_text(json.dumps(itens, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    md = [
        '# Calendário de preços dos concursos',
        '',
        'Gerado por `calendario_precos.py` a partir da vitrine pública e do PLANO-LANCAMENTO-CONCURSOS.md.',
        'R$ 197 até o último dia da coluna (23:59, São Paulo); depois volta sozinho a R$ 297 até a prova, sem prorrogar.',
        'Nível "regra" = concurso que não estava no plano de 19/12, classificado pelo MANUAL-CAMPANHAS.md (seção 6).',
        '',
        '| Concurso | Banca | Nível | Prova | Anúncios a partir de | R$ 197 até |',
        '|---|---|---|---|---|---|',
        *linhas,
        '',
    ]
    (PASTA / 'CALENDARIO-PRECOS.md').write_text('\n'.join(md), encoding='utf-8')
    print(len(itens), 'concursos;', sum(1 for l in linhas if '(regra)' in l), 'fora do plano')


main()
