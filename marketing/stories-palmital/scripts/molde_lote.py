"""Gera os vídeos de todos os concursos do plano, pela data da prova, até a cota do ElevenLabs acabar.

    python scripts/molde_lote.py            # pula o que já tem .mp4 final; para antes de estourar a cota
    python scripts/molde_lote.py --so-render  # só renderiza o que já tem voz (sem gastar cota)
    python scripts/molde_lote.py --so-voz     # só gera as vozes, à frente de um lote que renderiza

Registra o andamento em out/concursos/ANDAMENTO.md (para retomar se a sessão cair).
"""
import datetime
import json
import pathlib
import subprocess
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import eleven  # noqa: E402
import molde  # noqa: E402
from fala import preparar  # noqa: E402

RAIZ = molde.RAIZ
ANDAMENTO = RAIZ / 'out' / 'concursos' / 'ANDAMENTO.md'
FOLGA = 3000  # caracteres reservados para refazer falas


def chars(d: dict, n: int) -> int:
    return sum(len(preparar(molde.separa(t)[0], {'Fuse': 'Fúzi', 'Aprova': 'Apróva'})) for ts in molde.falas(d, n).values() for t in ts)


def tem_voz(d: dict, n: int) -> bool:
    return (RAIZ / 'src' / molde.vid(d['slug'], n) / 'legendas.json').exists()


def tem_video(d: dict, n: int) -> bool:
    return (RAIZ / 'out' / 'concursos' / d['slug'] / f'{n}-{molde.NOMES[n]}.mp4').exists()


def resta() -> int:
    s = eleven.chamar('GET', '/user/subscription')
    return s['character_limit'] - s['character_count']


def andamento(dados: list[dict], nota: str) -> None:
    linhas = ['# Andamento do molde dos concursos', '', f'Atualizado em {datetime.datetime.now():%d/%m/%Y %H:%M}. {nota}', '',
              'Retomar: `python scripts/molde_lote.py` (pula o que já está pronto). Vídeos em `out/concursos/<slug>/`, cópias leves em `Downloads/concursos-previa`.', '',
              '| Prova | Concurso | Nível | Vídeos prontos | Faltam |', '|---|---|---|---|---|']
    for d in dados:
        prontos = [n for n in d['videos'] if tem_video(d, n)]
        faltam = [n for n in d['videos'] if n not in prontos]
        linhas.append(f"| {molde.dm(d['prova'])} | {d['slug']} | {d['nivel']} | {', '.join(map(str, prontos)) or '-'} | {', '.join(map(str, faltam)) or 'nada'} |")
    ANDAMENTO.parent.mkdir(parents=True, exist_ok=True)
    ANDAMENTO.write_text('\n'.join(linhas) + '\n', encoding='utf-8')


if __name__ == '__main__':
    so_render = '--so-render' in sys.argv
    so_voz = '--so-voz' in sys.argv
    dados = sorted(json.loads(molde.DADOS.read_text(encoding='utf-8')), key=lambda d: (d['prova'], d['slug']))
    parou = ''
    for d in dados:
        molde.legendas_md(d)
        falta_voz = [n for n in d['videos'] if not tem_voz(d, n)]
        if falta_voz and not so_render:
            custo = sum(chars(d, n) for n in falta_voz)
            r = resta()
            if custo + FOLGA > r:
                parou = f"Parou em {d['slug']}: precisa de {custo:,} caracteres e restam {r:,} na cota do ElevenLabs."
                print(parou)
                break
            for n in falta_voz:
                molde.roteiro(d, n)
                molde.voz(d, n)
        for n in d['videos']:
            if not so_voz and tem_voz(d, n) and not tem_video(d, n):
                print(f"== render {d['slug']} {n}", flush=True)
                try:
                    molde.render(d, n, False)
                except subprocess.CalledProcessError as e:
                    print(f'!! falhou {d["slug"]} {n}: {e}', flush=True)
        if not so_voz:
            andamento(dados, parou or 'Em andamento.')
    andamento(dados, parou or 'Lote completo.')
    print(parou or 'lote completo')
