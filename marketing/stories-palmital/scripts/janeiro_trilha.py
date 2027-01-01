"""Três trilhas autorais (sintetizadas, sem sample) da campanha de janeiro: python scripts/janeiro_trilha.py"""
import pathlib
import trilha as t
t.SAIDA = pathlib.Path(__file__).resolve().parent.parent / 'public-fuse3d' / 'audio'
t.ESTILOS.update({
    'ja': dict(bpm=122, acordes=[[64, 68, 71, 75], [61, 64, 68, 71], [57, 61, 64, 68], [59, 63, 66, 69]], baixos=[28, 37, 33, 35], bumbo=.55, baixo=.32, brilho=.9, chimbal=.7, semente=301, groove='disco', entra=1),
    'jb': dict(bpm=112, acordes=[[62, 65, 69, 72], [58, 62, 65, 69], [65, 69, 72, 76], [60, 64, 67, 70]], baixos=[38, 34, 41, 36], bumbo=.58, baixo=.33, brilho=.9, chimbal=.7, semente=302, entra=1),
    'jc': dict(bpm=126, acordes=[[65, 69, 72, 76], [62, 65, 69, 72], [58, 62, 65, 69], [60, 64, 67, 70]], baixos=[29, 38, 34, 36], bumbo=.52, baixo=.3, brilho=.95, chimbal=.7, semente=303, groove='disco', entra=1),
})
t.DURACAO = 46.0
for v in ('ja', 'jb', 'jc'):
    t.usa_estilo(v); (t.SAIDA / v).mkdir(parents=True, exist_ok=True); t.grava(f'{v}/trilha.wav', t.trilha())
