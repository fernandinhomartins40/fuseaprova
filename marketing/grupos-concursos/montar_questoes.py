"""Monta ~/.zapfuse/questoes/<slug>.json para um grupo novo, a partir do banco de questões nossas (autorais).

Só para banca sem caderno público: a questão sai marcada como nossa, "no estilo da banca". Banca com caderno
(criar_grupos.COM_CADERNO) precisa de seleção lida por uma pessoa e é recusada aqui.
O banco fica fora do repositório: ~/.zapfuse/bancos/autoral.json, com 5 alternativas por questão.

Uso: python -I -X utf8 montar_questoes.py <slug> <AAAA-MM-DD do início> [nº de alternativas, padrão 4]
"""
import json
import pathlib
import sys
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import criar_grupos as cg  # noqa: E402


def reduz(q: dict, n: int, banca: str) -> dict:
    """Tira alternativas erradas do fim até sobrarem n e refaz as letras."""
    alt = list(q['alt'])
    certa = next(a['texto'] for a in alt if a['letra'] == q['gab'])
    while len(alt) > n:
        alt.remove([a for a in alt if a['texto'] != certa][-1])
    textos = [a['texto'] for a in alt]
    return {**q, 'banca': banca, 'gab': 'ABCDE'[textos.index(certa)],
            'alt': [{'letra': 'ABCDE'[i], 'texto': t} for i, t in enumerate(textos)]}


def main() -> None:
    slug, inicio, n = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 4
    c = next(x for x in json.loads(urllib.request.urlopen(cg.VITRINE).read())['concursos'] if x['slug'] == slug)
    if not cg.autoral(c):
        raise SystemExit(f'{slug}: a {c["banca"]} tem caderno público; escolha as questões à mão')
    qs = [reduz(q, n, c['banca']) for q in json.loads((cg.CASA / 'bancos' / 'autoral.json').read_text(encoding='utf-8'))]
    for q in qs:
        assert len(q['alt']) == n and q['prova']['fonte'] == 'autoral', q['id']
    dst = cg.CASA / 'questoes' / f'{slug}.json'
    if dst.exists():
        raise SystemExit(f'{dst} já existe')
    dst.write_text(json.dumps({'slug': slug, 'inicio': inicio, 'questoes': qs}, ensure_ascii=False, indent=1), encoding='utf-8')
    print(slug, c['banca'], len(qs), 'questões', n, 'alternativas; prova', c['dataProva'][:10])


if __name__ == '__main__':
    q = {'gab': 'E', 'alt': [{'letra': x, 'texto': x} for x in 'ABCDE']}
    r = reduz(q, 4, 'X')
    assert r['gab'] == 'D' and [a['texto'] for a in r['alt']] == ['A', 'B', 'C', 'E']
    main()
