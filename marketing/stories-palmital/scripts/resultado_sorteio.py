"""Áudio do vídeo do resultado do sorteio (14/12/2026): narração (Isabela, ElevenLabs) e efeitos sintetizados.

Uso: python scripts/resultado_sorteio.py   -> public/audio/resultado-sorteio/*.mp3|wav + falas.json
"""
import json
import pathlib
import subprocess
import sys
import wave

import numpy as np

RAIZ = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / 'scripts'))
import eleven  # noqa: E402

PASTA = RAIZ / 'public' / 'audio' / 'resultado-sorteio'
VOZ = 'rpNe0HOx7heUulPiOEaG'  # Diego, locutor de comercial: masculina, séria e com credibilidade (pedido do dono)
# tom de locutor: estável e firme, com energia só na medida
AJUSTES = {'stability': 0.5, 'similarity_boost': 0.8, 'style': 0.35, 'use_speaker_boost': True, 'speed': 1.05}

# chave -> texto. Os nomes vão escritos como se falam (o @ não é lido).
FALAS = {
    'abre': 'Chegou a hora, Palmital. Este é o resultado oficial do sorteio do Fuse Aprova.',
    'premio': 'Três acessos completos ao preparatório do concurso de Palmital.',
    'g1': 'Silvana Vitor Caetano. Parabéns!',
    'vez2': 'Agora, o segundo acesso.',
    'g2': 'Lucas Burgo. Parabéns!',
    'vez3': 'E o terceiro acesso vai para...',
    'g3': 'Giseli Visentin. Parabéns!',  # "Gi" saía com sotaque francês
    'direct': 'Parabéns aos três ganhadores! Chamem a gente no Direct do Fuse Aprova para liberar o acesso de vocês.',
    'fecha': 'E se você não ganhou, não fique para trás: comece a estudar grátis no Fuse Aprova. O link está na bio.',
}

TAXA = 48000


def duracao(arq: pathlib.Path) -> float:
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(arq)], capture_output=True, text=True, check=True)
    return round(float(r.stdout.strip()), 3)


def grava(nome: str, a: np.ndarray) -> None:
    a = np.clip(a, -1, 1)
    with wave.open(str(PASTA / f'{nome}.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(TAXA)
        w.writeframes((a * 32767).astype(np.int16).tobytes())


def efeitos() -> None:
    t = lambda s: np.arange(int(TAXA * s)) / TAXA  # noqa: E731
    # tique da contagem: clique curto e seco
    x = t(0.12)
    grava('tique', 0.6 * np.sin(2 * np.pi * 1800 * x) * np.exp(-x * 60))
    # whoosh: ruído filtrado subindo, para as transições
    x = t(0.7)
    ruido = np.random.default_rng(7).standard_normal(len(x))
    ruido = np.convolve(ruido, np.ones(40) / 40, mode='same')
    grava('whoosh', 0.9 * ruido * np.sin(np.pi * x / 0.7) ** 2)
    # revelação: acorde brilhante (dó maior) com brilho e cauda
    x = t(2.2)
    acorde = sum(np.sin(2 * np.pi * f * x) for f in (523.25, 659.25, 783.99, 1046.5)) / 4
    brilho = 0.3 * np.sin(2 * np.pi * 2093 * x) * np.exp(-x * 6)
    grava('revela', 0.55 * (acorde + brilho) * np.exp(-x * 1.6) * np.minimum(1, x * 80))
    # impacto grave na abertura
    x = t(1.0)
    grava('impacto', 0.9 * np.sin(2 * np.pi * (70 - 30 * x) * x) * np.exp(-x * 5))


def main() -> None:
    PASTA.mkdir(parents=True, exist_ok=True)
    eleven.garantir_na_biblioteca(VOZ)
    falas = {}
    chaves = list(FALAS)
    for i, k in enumerate(chaves):
        arq = PASTA / f'voz-{k}.mp3'
        if not arq.exists():
            eleven.sintetizar(FALAS[k], arq, VOZ, ajustes=AJUSTES, semente=1414)
        falas[k] = {'arquivo': f'audio/resultado-sorteio/voz-{k}.mp3', 'segundos': duracao(arq), 'texto': FALAS[k]}
        print(k, falas[k]['segundos'])
    efeitos()
    (RAIZ / 'src' / 'resultado-sorteio').mkdir(exist_ok=True)
    (RAIZ / 'src' / 'resultado-sorteio' / 'falas.json').write_text(json.dumps(falas, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    main()
