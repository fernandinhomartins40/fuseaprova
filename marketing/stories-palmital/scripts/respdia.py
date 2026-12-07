"""Vídeos de resposta do diário do grupo (uma questão por dia, 07/12 a 20/02).

    python scripts/respdia.py dados <questoes.json> <pasta das capturas>   # imagens em public/img/respdia + src/respdia/dados.json
    python scripts/respdia.py render [n ...]                                # out/resposta-do-dia/<dd-mm>-resposta.mp4

As capturas vêm do app real (apps/web em modo mock com VITRINE_QUESTAO) pelo e2e/_cap.cjs: para cada questão,
pag0/pag1/pag2 (página inteira sem o que é fixo), rod0/rod1 (rodapé do VERIFICAR) e folha (folha de feedback).
"""
import json
import pathlib
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
IMG = RAIZ / 'public' / 'img' / 'respdia'
DADOS = RAIZ / 'src' / 'respdia' / 'dados.json'
SAIDA = RAIZ / 'out' / 'resposta-do-dia'
FFMPEG = RAIZ / 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
SEMANA = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo']
NOME = {'portugues': 'Português', 'matematica': 'Matemática', 'gerais': 'Conhecimentos Gerais'}


def ff(*args: str) -> None:
    subprocess.run([str(FFMPEG), '-loglevel', 'error', '-y', *args], check=True)


def dados(arq_qs: str, pasta: str) -> None:
    import datetime
    qs = json.loads(pathlib.Path(arq_qs).read_text(encoding='utf-8'))
    cap = pathlib.Path(pasta)
    meta = {}
    for m in cap.glob('meta-*.json'):
        meta |= {int(k): v for k, v in json.loads(m.read_text(encoding='utf-8')).items()}
    assert sorted(meta) == list(range(len(qs))), f'capturas faltando: {sorted(set(range(len(qs))) - set(meta))}'
    IMG.mkdir(parents=True, exist_ok=True)
    saida = []
    for n, q in enumerate(qs):
        m = meta[n]
        for nome in ('pag0', 'pag1', 'pag2'):
            ff('-i', str(cap / f'{n}-{nome}.png'), '-q:v', '2', str(IMG / f'{n}-{nome}.jpg'))
        for nome in ('rod0', 'rod1', 'folha'):
            (IMG / f'{n}-{nome}.png').write_bytes((cap / f'{n}-{nome}.png').read_bytes())
        d = datetime.date.fromisoformat(q['data'])
        saida.append({'n': n, 'data': f'{d:%d/%m}', 'semana': SEMANA[d.weekday()], 'disc': NOME[q['disc']], 'gab': q['gabarito'],
                      'nEnun': len(q['enunciado']), 'nExpl': len(q['explicacao']), 'a0': m['altura0'], 'a1': m['altura1'], 'a2': m['altura2'],
                      'certa': m['certa'], 'verificar': m['verificar'], 'folha': m['folha']})
    DADOS.write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding='utf-8')
    print(DADOS, len(saida), 'questões')


def render(ns: list[int]) -> None:
    todos = json.loads(DADOS.read_text(encoding='utf-8'))
    SAIDA.mkdir(parents=True, exist_ok=True)
    for d in [todos[n] for n in ns] if ns else todos:
        nome = SAIDA / f"{d['data'].replace('/', '-')}-resposta.mp4"
        props = SAIDA / 'props.json'  # arquivo: o JSON na linha de comando quebra as aspas no shell do Windows
        props.write_text(json.dumps({'n': d['n']}), encoding='utf-8')
        subprocess.run(['npx', 'remotion', 'render', 'src/index.ts', 'respdia', str(nome), f'--props={props}',
                        '--codec=h264', '--crf=20', '--log=error'], check=True, cwd=RAIZ, shell=True)
        print(nome)


if __name__ == '__main__':
    if sys.argv[1] == 'dados':
        dados(sys.argv[2], sys.argv[3])
    else:
        render([int(x) for x in sys.argv[2:]])
