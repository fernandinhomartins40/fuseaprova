"""Cola nas falas o "Fuse Aprova" do v82 (leitura aprovada pelo dono), no lugar do nome gerado.

    python scripts/nome_certo.py v83 v84 v85
A voz sorteia a leitura do nome a cada geração (Fúzi, Fúze, Fuse a Prova) e a mesma semente não repete o som,
então nenhuma semente garante o nome certo. Aqui o trecho do nome é achado pelo alinhamento forçado nas duas falas
e trocado pelo recorte do v82, com volume igualado e emendas de 12 ms. Rode depois de narracao.py e antes de palavras.py.
"""
import json
import pathlib
import sys

import numpy as np
import soundfile as sf

from alinha import alinhar_wav
from fala import preparar

RAIZ = pathlib.Path(__file__).resolve().parent.parent
NOME, FIM = 'Fúzi', 'Aprôva'


def trecho(wav: pathlib.Path, falado: str) -> tuple[np.ndarray, int, int]:
    """Áudio e as amostras de início e fim do nome (do "F" até o começo do caractere seguinte a "Aprôva")."""
    ini = alinhar_wav(wav, falado)
    y, sr = sf.read(str(wav), dtype='float32')
    k0 = falado.index(NOME)
    k1 = falado.index(FIM, k0) + len(FIM)
    a = int(ini[k0] * sr)
    b = int(ini[k1] * sr) if k1 < len(falado) else len(y)
    return y, a, b


def rms(x: np.ndarray) -> float:
    return float(np.sqrt(np.mean(x ** 2)) + 1e-9)


def colar(y: np.ndarray, a: int, b: int, clip: np.ndarray, sr: int) -> np.ndarray:
    clip = clip * (rms(y[a:b]) / rms(clip))
    n = int(0.012 * sr)
    clip = clip.copy()
    clip[:n] *= np.linspace(0, 1, n)
    clip[-n:] *= np.linspace(1, 0, n)
    antes, depois = y[:a].copy(), y[b:].copy()
    antes[-n:] *= np.linspace(1, 0, n)
    depois[:n] *= np.linspace(0, 1, n)
    return np.concatenate([antes, clip, depois])


if __name__ == '__main__':
    r82 = json.loads((RAIZ / 'roteiros' / 'v82.json').read_text(encoding='utf-8'))
    y82, a82, b82 = trecho(RAIZ / 'public' / 'audio' / 'v82' / 'voz-oque-1.wav', preparar(r82['falas']['oque'][0], r82['pronuncia']))
    CLIP = y82[a82:b82]
    t = colar(np.ones(10000, "float32"), 4000, 6000, np.ones(3000, "float32"), 44100)
    assert len(t) == 11000 and abs(t[5500] - 1) < 1e-6  # troca 2000 amostras por 3000
    for v in sys.argv[1:]:
        rot = json.loads((RAIZ / 'roteiros' / f'{v}.json').read_text(encoding='utf-8'))
        arq = RAIZ / 'src' / v / 'narracao.json'
        nar = json.loads(arq.read_text(encoding='utf-8'))
        for falas in nar.values():
            for f in falas:
                if 'Fuse' not in f['texto']:
                    continue
                wav = RAIZ / 'public' / f['arquivo']
                y, a, b = trecho(wav, preparar(f['texto'], rot['pronuncia']))
                sr = sf.info(str(wav)).samplerate
                novo = colar(y, a, b, CLIP, sr)
                sf.write(str(wav), novo, sr, subtype='PCM_16')
                f['segundos'] = round(len(novo) / sr, 3)
                print(v, f['arquivo'], f'nome {a / sr:.2f}-{b / sr:.2f}s trocado', flush=True)
        arq.write_text(json.dumps(nar, ensure_ascii=False, indent=2), encoding='utf-8')
