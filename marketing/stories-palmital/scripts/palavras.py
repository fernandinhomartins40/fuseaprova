"""Início de cada palavra falada, para o texto na tela entrar palavra por palavra no tempo da voz.

Uso: python scripts/palavras.py v83 v84 v85
Grava em src/<v>/narracao.json, em cada fala: "palavras": [[palavra_minuscula_sem_acento_e_pontuacao, segundos], ...]
Usa o alinhamento forçado da ElevenLabs (alinha.alinhar_wav, com cache ao lado do WAV).
"""
import json
import pathlib
import re
import sys
import unicodedata

from alinha import alinhar_wav
from fala import preparar

RAIZ = pathlib.Path(__file__).resolve().parent.parent


def chave(p: str) -> str:
    p = unicodedata.normalize('NFD', p.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in p if unicodedata.category(c) != 'Mn'))


def palavras(texto: str, inicios: list[float]) -> list[list]:
    return [[chave(m.group()), round(inicios[m.start()], 3)] for m in re.finditer(r'\S+', texto) if chave(m.group())]


if __name__ == '__main__':
    assert palavras('Olá, mundo!', [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1.0]) == [['ola', 0], ['mundo', .5]]
    for v in sys.argv[1:]:
        rot = json.loads((RAIZ / 'roteiros' / f'{v}.json').read_text(encoding='utf-8'))
        arq = RAIZ / 'src' / v / 'narracao.json'
        nar = json.loads(arq.read_text(encoding='utf-8'))
        for falas in nar.values():
            for f in falas:
                falado = preparar(f['texto'], rot.get('pronuncia'))
                f['palavras'] = palavras(falado, alinhar_wav(RAIZ / 'public' / f['arquivo'], falado))
        arq.write_text(json.dumps(nar, ensure_ascii=False, indent=2), encoding='utf-8')
        print(v, 'ok')
