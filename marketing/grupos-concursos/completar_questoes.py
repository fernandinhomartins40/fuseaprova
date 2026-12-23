"""Completa a questão do dia dos grupos até a véspera da prova, com questões nossas ainda não usadas no grupo.

Só agenda os dias que faltam: o que já está programado fica como está. A questão sai marcada como nossa, "no estilo da banca".
Uso: python -I -X utf8 completar_questoes.py [--confirmar] [<slug>...]   (sem slug: todos os grupos)
"""
import datetime as dt
import json
import pathlib
import sys
import time
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import criar_grupos as cg  # noqa: E402
import montar_questoes as mq  # noqa: E402
import questao_do_dia as qd  # noqa: E402


def faltam(inicio: str, n: int, prova: str) -> int:
    """Dias sem questão entre a última agendada e a véspera da prova."""
    ultima = dt.date.fromisoformat(inicio) + dt.timedelta(days=n - 1)
    return max((dt.date.fromisoformat(prova[:10]) - dt.timedelta(days=1) - ultima).days, 0)


def main() -> None:
    sys.stdout.reconfigure(encoding='utf-8')
    confirmar, so = '--confirmar' in sys.argv, [a for a in sys.argv[1:] if not a.startswith('--')]
    grupos = json.loads(cg.ESTADO.read_text(encoding='utf-8'))
    vit = {c['slug']: c for c in json.loads(urllib.request.urlopen(f'{cg.VITRINE}?t={time.time():.0f}', timeout=60).read())['concursos']}
    banco = json.loads((cg.CASA / 'bancos' / 'autoral.json').read_text(encoding='utf-8'))
    for slug in so or sorted(grupos):
        arq = cg.CASA / 'questoes' / f'{slug}.json'
        if not arq.exists():
            print(slug, 'SEM QUESTÕES')
            continue
        sel, c = json.loads(arq.read_text(encoding='utf-8')), vit[slug]
        n = faltam(sel['inicio'], len(sel['questoes']), c['dataProva'])
        if not n:
            continue
        usados = {q['en'] for q in sel['questoes']}
        novas = [mq.reduz(q, len(sel['questoes'][0]['alt']), c['banca']) for q in banco if q['en'] not in usados][-n:]
        if len(novas) < n:
            print(f'{slug}: faltam {n} dias e só há {len(novas)} questões novas')
            continue
        todas = {**sel, 'questoes': sel['questoes'] + novas}
        es = qd.envios(todas, c)[-3 * n:]
        r = cg.mcp('agendar_lote', {'lote': f'Questão do dia - {slug}', 'padrao': {'grupo': grupos[slug]['id']}, 'envios': es, 'simular': not confirmar})
        if confirmar:
            arq.write_text(json.dumps(todas, ensure_ascii=False, indent=1), encoding='utf-8')
        print(f'{slug}: +{n} dias, de {es[0]["quando"]} a {es[-1]["quando"]}', ' '.join(r.split())[:160], flush=True)


if __name__ == '__main__':
    assert faltam('2026-12-23', 26, '2027-01-24') == 6 and faltam('2026-12-24', 40, '2027-01-31') == 0
    main()
