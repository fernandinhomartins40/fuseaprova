"""Trilha e efeitos do Trenzinho de Natal, sintetizados. Melodia: Jingle Bells (James Pierpont, 1857, domínio público)."""
import pathlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
R = 44100; A = pathlib.Path(__file__).resolve().parent.parent / 'public-trem/audio'; (A / 'sfx').mkdir(parents=True, exist_ok=True)
g = np.random.default_rng(24); BPM = 176; B = 60 / BPM; DUR = 40.0; N = int(DUR * R)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
filt = lambda x, a, b=None: sosfilt(butter(2, [a, b] if b else a, 'band' if b else 'high', fs=R, output='sos'), x)
def sino(m, s=.9):
    t = np.arange(int(s * R)) / R; f = hz(m); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * q) for k, a, q in ((1, 1, 5), (2.76, .35, 9), (5.4, .15, 16)))
def metal(m, s):
    t = np.arange(int(s * R)) / R; f = hz(m); e = np.minimum(1, t / .02) * np.minimum(1, (s - t) / .05); return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.3 for k in range(1, 8)) * e
def pizz(m):
    t = np.arange(int(.35 * R)) / R; return sum(np.sin(2 * np.pi * hz(m) * k * t) / k ** 1.6 * np.exp(-t * (8 + 3 * k)) for k in range(1, 6))
def baixo(m):
    t = np.arange(int(.3 * R)) / R; return (np.sin(2 * np.pi * hz(m) * t) + .3 * np.sin(4 * np.pi * hz(m) * t)) * np.exp(-t * 9)
def guizo(v):
    t = np.arange(int(.12 * R)) / R; return filt(g.normal(size=t.size), 6000) * np.exp(-t * 34) * v + sum(np.sin(2 * np.pi * f * t) for f in (5230, 6480, 7710)) * np.exp(-t * 30) * v * .16
L = np.zeros(N + R * 2); D = np.zeros(N + R * 2)
def poe(x, b, v, p=0.):
    i = int(b * B * R)
    if i + x.size < L.size and i >= 0: L[i:i + x.size] += x * v * (1 - p) ; D[i:i + x.size] += x * v * (1 + p)
E, F, G, C, Dn = 76, 77, 79, 72, 74
ref = [(E,1),(E,1),(E,2),(E,1),(E,1),(E,2),(E,1),(G,1),(C,1.5),(Dn,.5),(E,4),(F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5)]
mel = ref + [(E,1),(Dn,1),(Dn,1),(E,1),(Dn,2),(G,2)] + ref + [(G,1),(G,1),(F,1),(Dn,1),(C,4)]
ac = [(48,64,67)]*4 + [(53,65,69),(48,64,67),(50,66,69),(55,65,71)] + [(48,64,67)]*4 + [(53,65,69),(48,64,67),(55,65,71),(48,64,67)]
tot = int(DUR / B); b = 0; volta = 0
while b < tot:
    tr = 2 if volta % 2 else 0; x = b
    for m, d in mel:
        poe(sino(m + 12 + tr), x, .16, .25); poe(metal(m + tr - (0 if volta else 12), d * B * .8), x, .05 if volta else .035, -.2); x += d
    for i, (r, t1, t2) in enumerate(ac):
        for k in (0, 2): poe(baixo((r if k == 0 else r - 5) + tr), b + i * 4 + k, .42)
        for k in (1, 3): poe(pizz(t1 + tr), b + i * 4 + k, .13, .3); poe(pizz(t2 + tr), b + i * 4 + k, .13, -.3)
    b += 64; volta += 1
for k in np.arange(0, tot, .5): poe(guizo(.32 if k % 1 == 0 else .16), k, 1, .15 * (-1) ** int(k * 2))
for k in range(tot):  # bumbo e caixa com vassourinha: anda como trem
    t = np.arange(int(.2 * R)) / R
    if k % 2 == 0: poe(np.sin(2 * np.pi * np.cumsum(50 + 70 * np.exp(-t * 40)) / R) * np.exp(-t * 16), k, .5)
    else: poe(filt(g.normal(size=t.size), 1800) * np.exp(-t * 28), k, .13)
x = np.stack([L[:N], D[:N]], 1); x /= np.abs(x).max() / .8; sf.write(A / 'trilha.wav', x.astype(np.float32), R)
def grava(n, x, p=.85): sf.write(A / f'sfx/{n}.wav', (x / np.abs(x).max() * p).astype(np.float32), R)
def apito(s):
    t = np.arange(int(s * R)) / R; e = np.minimum(1, t / .05) * np.minimum(1, (s - t) / .12); b = 1 - .05 * np.exp(-t * 14)
    return (sum(np.sin(2 * np.pi * np.cumsum(f * b) / R + .3 * np.sin(2 * np.pi * 6 * t)) + .3 * np.sin(4 * np.pi * np.cumsum(f * b) / R) for f in (466, 587, 698)) + .5 * filt(g.normal(size=t.size), 500, 3000)) * e
z = np.zeros(int(.09 * R)); grava('apito', np.concatenate([apito(.32), z, apito(.85)])); grava('piuí', apito(.5)); (A / 'sfx/piuí.wav').replace(A / 'sfx/piui.wav')
q = np.zeros(int(1.8 * R))
for i in range(12):
    t = np.arange(int(.13 * R)) / R; k = int(i * .145 * R); q[k:k + t.size] += filt(g.normal(size=t.size), 250, 2600) * np.sin(np.pi * t / .13) ** .5 * (1 if i % 4 == 0 else .55)
t = np.arange(q.size) / q.size; grava('trem', q * np.sin(np.pi * t) ** .6, .7)
q = np.zeros(int(1.5 * R))
for i, m in enumerate((84, 88, 91, 96, 100, 103, 108)): k = int(i * .055 * R); s = sino(m, 1.0); q[k:k + s.size] += s
grava('brilho', q, .6)
t = np.arange(int(.5 * R)) / R; grava('baque', np.sin(2 * np.pi * np.cumsum(55 + 110 * np.exp(-t * 28)) / R) * np.exp(-t * 9))
q = np.zeros(int(.7 * R))
for i in range(6): s = guizo(1); k = int(i * .075 * R); q[k:k + s.size] += s
grava('guizo', q, .6); print('ok')
