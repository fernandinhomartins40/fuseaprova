"""Narração dos vídeos da Apostila Certa (campanha própria, sem nada do Fuse Aprova).

Uso (de marketing/stories-palmital):
  python scripts/apostila_voz.py a1 a2 a3          # gera o que falta (roteiros/apostila.json)
  python scripts/apostila_voz.py a1 --so preco     # refaz uma fala (troque a semente em "sementes")

Voz: Eduardo sulista (uma das vozes padrão), diferente do narrador do Fuse Aprova. Chave: NOVA_ELEVENLABS_API_KEY do .env.
Grava public-apostila/audio/<v>/<fala>.wav e src/apostila/<v>.json com a duração e o início de cada palavra.
"""
import json, os, pathlib, subprocess, sys, wave
import numpy as np
import eleven
eleven.chave = lambda: eleven.env()['NOVA_ELEVENLABS_API_KEY']
from alinha import alinhar_wav
from fala import preparar
from palavras import palavras

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PUB = RAIZ / 'public-apostila'


def aparar(mp3, wav):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(mp3), '-ac', '1', '-ar', '44100', str(wav)], check=True)
    mp3.unlink()
    with wave.open(str(wav)) as w:
        t = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    v = np.nonzero(np.abs(a) > 400)[0]
    a = a[max(0, v[0] - int(.03 * t)): v[-1] + int(.06 * t)].astype(float)
    a = (a / np.abs(a).max() * .93 * 32767).astype(np.int16)
    with wave.open(str(wav), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(t); w.writeframes(a.tobytes())
    return len(a) / t


rot = json.loads((RAIZ / 'roteiros/apostila.json').read_text(encoding='utf-8'))
args = sys.argv[1:]
so = args[args.index('--so') + 1:] if '--so' in args else []
for v in (args[:args.index('--so')] if so else args):
    pasta = PUB / 'audio' / v; pasta.mkdir(parents=True, exist_ok=True)
    saida = []
    for nome, texto in rot['videos'][v].items():
        wav = pasta / f'{nome}.wav'
        falado = preparar(texto, rot['pronuncia'])
        if not wav.exists() or nome in so:
            mp3 = wav.with_suffix('.mp3')
            eleven.sintetizar(falado, mp3, rot['voz'], ajustes=rot['ajustes'], modelo=rot['modelo'],
                              semente=rot['sementes'].get(f'{v}:{nome}', rot['semente']))
            aparar(mp3, wav)
        with wave.open(str(wav)) as w:
            seg = w.getnframes() / w.getframerate()
        saida.append({'nome': nome, 'arquivo': f'audio/{v}/{nome}.wav', 'segundos': round(seg, 3), 'texto': texto,
                      'palavras': palavras(falado, alinhar_wav(wav, falado))})
        print(v, nome, f'{seg:.2f}s')
    (RAIZ / f'src/apostila/{v}.json').write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding='utf-8')
    print(v, 'fala:', round(sum(x['segundos'] for x in saida), 1))
