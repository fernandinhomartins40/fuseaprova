"""Narração do Trenzinho de Natal: python scripts/trem_voz.py [fala ...]"""
import json, pathlib, re, subprocess, sys, wave
import numpy as np, eleven
eleven.chave = lambda: eleven.env()['NOVA_ELEVENLABS_API_KEY']
from alinha import alinhar_wav
from fala import preparar
from palavras import palavras
R = pathlib.Path(__file__).resolve().parent.parent; A = R / 'public-trem/audio'; A.mkdir(parents=True, exist_ok=True)
r = json.loads((R / 'roteiros/trem.json').read_text(encoding='utf-8')); so = sys.argv[1:]; out = []
for i, (n, t) in enumerate(r['falas'].items()):
    w = A / f'{n}.wav'
    if not w.exists() or n in so:
        m = w.with_suffix('.mp3'); eleven.sintetizar(t, m, r['voz'], ajustes=r['ajustes'], modelo=r['modelo'], semente=r['semente'] + (so.index(n) + 7 if n in so else 0))
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(m), '-ac', '1', '-ar', '44100', str(w)], check=True); m.unlink()
        with wave.open(str(w)) as f: a = np.frombuffer(f.readframes(f.getnframes()), np.int16)
        v = np.nonzero(np.abs(a) > 400)[0]; a = a[max(0, v[0] - 1300): v[-1] + 3500].astype(float); a = (a / np.abs(a).max() * .93 * 32767).astype(np.int16)
        with wave.open(str(w), 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(44100); f.writeframes(a.tobytes())
        w.with_suffix('.alinha.json').unlink(missing_ok=True)
    limpo = preparar(re.sub(r'\[.*?\]\s*', '', t), {})
    with wave.open(str(w)) as f: s = f.getnframes() / f.getframerate()
    out.append({'nome': n, 'segundos': round(s, 3), 'texto': limpo, 'palavras': palavras(limpo, alinhar_wav(w, limpo))}); print(n, round(s, 2), out[-1]['palavras'])
(R / 'src/trem').mkdir(exist_ok=True); (R / 'src/trem/falas.json').write_text(json.dumps(out, ensure_ascii=False), encoding='utf-8')
