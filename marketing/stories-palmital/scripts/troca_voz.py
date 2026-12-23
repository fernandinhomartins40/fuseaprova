"""Troca as duas vozes de uma conversa gerada por IA (Wan) pelas vozes padrão, por speech-to-speech da ElevenLabs.

Uso: python scripts/troca_voz.py <entrada.mp4> <saida.mp4> <voz_pessoa1> <voz_pessoa2> '<trechos da pessoa 2>' [semente ou semente1,semente2] ['<trechos da pessoa 1>']
  trechos = JSON [[ini, fim], ...] em segundos, os pedaços em que a pessoa 2 fala (o resto é da pessoa 1).
  Ache os trechos ouvindo o vídeo ou pela transcrição com falantes (STT da ElevenLabs, diarize).
Padrão da conversa na paróquia (piloto de Sengés, 20/12): pessoa 1 = Nina (GM2UA3fbsIaLHcswCDX9), pessoa 2 = Bea (cabLxBh81HurPAAJfEHo).
Chave: RESERVA_ELEVENLABS_API_KEY no .env do stories-palmital. Nunca TTS ajustado por tempo (dono, 19/12).
"""
import hashlib
import json
import pathlib
import subprocess
import sys
import tempfile
import wave

import numpy as np
import requests

RAIZ = pathlib.Path(__file__).resolve().parent.parent
K = [l.split('=', 1)[1].strip() for l in open(RAIZ / '.env', encoding='utf8') if l.startswith('RESERVA_ELEVENLABS_API_KEY=')][0]
SRC, OUT, VA, VB = sys.argv[1:5]
B = json.loads(sys.argv[5])
SA, SB = ((sys.argv[6] if len(sys.argv) > 6 else '1') + ',1').split(',')[:2]  # outra semente = outra leitura; uma por pessoa
A = json.loads(sys.argv[7]) if len(sys.argv) > 7 else None  # trechos da pessoa 1; sem isso, tudo que não é da 2
T = pathlib.Path(tempfile.mkdtemp(prefix='troca_voz_'))
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', SRC]))
if A is None:
    bordas = [0.0, *[x for t in B for x in t], dur]
    A = [[bordas[i], bordas[i + 1]] for i in range(0, len(bordas), 2)]


def wave_mono(p: pathlib.Path) -> np.ndarray:
    with wave.open(str(p)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16)


def grava(p: pathlib.Path, x: np.ndarray) -> None:
    with wave.open(str(p), 'wb') as w:
        w.setparams((1, 2, 44100, 0, 'NONE', ''))
        w.writeframes(x.tobytes())


subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vn', '-ac', '1', '-ar', '44100', str(T / 'orig.wav')], check=True)


TAXA, PAUSA = 44100, 0.2
orig = wave_mono(T / 'orig.wav')


def troca(partes: list, voz: str, semente: str) -> None:
    """Manda só os pedaços falados, emendados (a ElevenLabs cobra por segundo, silêncio também), e devolve cada um ao seu lugar."""
    if not partes:
        return
    partes = [(max(0, int(a * TAXA)), min(len(orig), int(b * TAXA))) for a, b in partes]
    junto = np.concatenate([np.concatenate([orig[a:b], np.zeros(int(PAUSA * TAXA), np.int16)]) for a, b in partes])
    # guardado ao lado do clipe: repetir a mesma leitura não gasta de novo
    chave = hashlib.md5(junto.tobytes() + voz.encode() + semente.encode()).hexdigest()[:12]
    mp3 = pathlib.Path(SRC).with_name(f'troca-{chave}.mp3')
    if not mp3.exists():
        grava(T / 'junto.wav', junto)
        r = requests.post(f'https://api.elevenlabs.io/v1/speech-to-speech/{voz}?output_format=mp3_44100_128', headers={'xi-api-key': K},
                          files={'audio': open(T / 'junto.wav', 'rb')}, data={'model_id': 'eleven_multilingual_sts_v2', 'remove_background_noise': 'true', 'seed': semente,
                          'voice_settings': '{"stability":0.5,"similarity_boost":0.85,"style":0.2}'}, timeout=300)
        r.raise_for_status()
        mp3.write_bytes(r.content)
        print(f'voz: {len(junto) / TAXA:.1f} s enviados', flush=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp3), '-ac', '1', '-ar', str(TAXA), str(T / 'novo.wav')], check=True)
    novo, pos = wave_mono(T / 'novo.wav'), 0
    for a, b in partes:
        peda = novo[pos:pos + b - a]
        voz_nova[a:a + len(peda)] += peda
        pos += b - a + int(PAUSA * TAXA)


voz_nova = np.zeros(len(orig), np.int32)
troca(A, VA, SA)
troca(B, VB, SB)
grava(T / 'voz.wav', np.clip(voz_nova, -32768, 32767).astype(np.int16))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-i', str(T / 'voz.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-ar', '48000', '-shortest', OUT], check=True)
print(OUT, dur)
