"""Efeitos próprios do Fuse Aprova (sintetizados; nenhum é usado na Apostila Certa): python scripts/gigante_sons.py"""
import pathlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
R = 44100; S = pathlib.Path(__file__).resolve().parent.parent / 'public-fuse3d/audio/gig'; S.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)
T = lambda s: np.arange(int(s * R)) / R
def grava(n, x, pico=.8): x = x / np.abs(x).max() * pico; x[-300:] *= np.linspace(1, 0, 300); sf.write(S / f'{n}.wav', x, R)
def tom(f, t, q): return np.sin(2 * np.pi * f * t) * np.exp(-t * q)
# baque: número gigante assenta (grave macio, com pele)
t = T(.5); f = 48 + 90 * np.exp(-t * 26); grava('baque', np.sin(2 * np.pi * np.cumsum(f) / R) * np.exp(-t * 9) + .12 * rng.normal(size=t.size) * np.exp(-t * 90))
# ar: plano que sobe (ruído filtrado com subida e descida)
t = T(.45); r = rng.normal(size=t.size); a = sosfilt(butter(2, [300, 1400], 'band', fs=R, output='sos'), r); b = sosfilt(butter(2, [1400, 5200], 'band', fs=R, output='sos'), r); m = t / t[-1]; grava('ar', (a * (1 - m) + b * m) * np.sin(np.pi * m) ** 2, .6)
# mergulho: a câmera atravessa o número
t = T(.6); f = 90 * 2 ** (t / .6 * 2.4); m = t / t[-1]; grava('mergulho', np.sin(2 * np.pi * np.cumsum(f) / R) * m ** 2 * (1 - m) ** .5 + .25 * sosfilt(butter(2, 900, 'low', fs=R, output='sos'), rng.normal(size=t.size)) * m ** 2 * (1 - m) ** .5, .7)
# tique: marimba curta; acerto: duas notas de marimba; soma: rufo curto de tiques
mar = lambda f, s=.35: tom(f, T(s), 14) + .35 * tom(f * 3.93, T(s), 38)
grava('tique', mar(784, .2), .6)
x = np.zeros(int(.7 * R))
for i, n in enumerate((523.25, 783.99, 1046.5)): k = int(i * .085 * R); y = mar(n, .5); x[k:k + y.size] += y
grava('acerto', x)
x = np.zeros(int(1.3 * R))
for i in range(24): k = int(i * .04 * R); y = mar(392 * 2 ** (i / 24), .12); x[k:k + y.size] += y * (.5 + i / 48)
grava('soma', x, .6)
