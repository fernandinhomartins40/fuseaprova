"""Troca as duas vozes de uma conversa gerada por IA (Wan) pelas vozes padrão, por speech-to-speech da ElevenLabs.

Uso: python scripts/troca_voz.py <entrada.mp4> <saida.mp4> <voz_pessoa1> <voz_pessoa2> '<trechos da pessoa 2>' [semente]
  trechos = JSON [[ini, fim], ...] em segundos, os pedaços em que a pessoa 2 fala (o resto é da pessoa 1).
  Ache os trechos ouvindo o vídeo ou pela transcrição com falantes (STT da ElevenLabs, diarize).
Padrão da conversa na paróquia (piloto de Sengés, 20/12): pessoa 1 = Nina (GM2UA3fbsIaLHcswCDX9), pessoa 2 = Bea (cabLxBh81HurPAAJfEHo).
Chave: RESERVA_ELEVENLABS_API_KEY no .env do stories-palmital. Nunca TTS ajustado por tempo (dono, 19/12).
"""
import json
import pathlib
import subprocess
import sys
import tempfile

import requests

RAIZ = pathlib.Path(__file__).resolve().parent.parent
K = [l.split('=', 1)[1].strip() for l in open(RAIZ / '.env', encoding='utf8') if l.startswith('RESERVA_ELEVENLABS_API_KEY=')][0]
SRC, OUT, VA, VB = sys.argv[1:5]
B = json.loads(sys.argv[5])
SEMENTE = sys.argv[6] if len(sys.argv) > 6 else '1'  # outra semente = outra leitura, quando a troca embola uma palavra
T = pathlib.Path(tempfile.mkdtemp(prefix='troca_voz_'))
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', SRC]))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vn', '-ac', '1', '-ar', '44100', str(T / 'orig.wav')], check=True)


def so(inverso: bool, out: pathlib.Path) -> None:
    cond = '+'.join(f'between(t,{a},{b})' for a, b in B)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(T / 'orig.wav'), '-af',
                    f"volume='if({cond},{0 if inverso else 1},{1 if inverso else 0})':eval=frame", str(out)], check=True)


def troca(inp: pathlib.Path, voz: str, out: pathlib.Path) -> None:
    r = requests.post(f'https://api.elevenlabs.io/v1/speech-to-speech/{voz}?output_format=mp3_44100_128', headers={'xi-api-key': K},
                      files={'audio': open(inp, 'rb')}, data={'model_id': 'eleven_multilingual_sts_v2', 'remove_background_noise': 'true', 'seed': SEMENTE,
                      'voice_settings': '{"stability":0.5,"similarity_boost":0.85,"style":0.2}'}, timeout=300)
    r.raise_for_status()
    out.write_bytes(r.content)


if B:
    so(True, T / 'a.wav')
    so(False, T / 'b.wav')
    troca(T / 'a.wav', VA, T / 'a_novo.mp3')
    troca(T / 'b.wav', VB, T / 'b_novo.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(T / 'a_novo.mp3'), '-i', str(T / 'b_novo.mp3'), '-filter_complex',
                    f'[0][1]amix=inputs=2:normalize=0,apad=whole_dur={dur}[m]', '-map', '[m]', '-ac', '2', '-ar', '48000', str(T / 'voz.wav')], check=True)
else:  # uma pessoa só (apresentador): trechos = []
    troca(T / 'orig.wav', VA, T / 'a_novo.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(T / 'a_novo.mp3'), '-af', f'apad=whole_dur={dur}', '-ac', '2', '-ar', '48000',
                    str(T / 'voz.wav')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-i', str(T / 'voz.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT], check=True)
print(OUT, dur)
