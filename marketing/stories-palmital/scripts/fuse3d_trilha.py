"""Trilhas autorais (sintetizadas, sem sample) dos vídeos 3D do Fuse Aprova: python scripts/fuse3d_trilha.py"""
import json, pathlib
import trilha as t
RAIZ = pathlib.Path(__file__).resolve().parent.parent
t.SAIDA = RAIZ / 'public-fuse3d' / 'audio'
t.ESTILOS.update({
    # f1: disco-house confiante, Sol maior
    'f1': dict(bpm=124, acordes=[[67, 71, 74, 78], [64, 67, 71, 74], [60, 64, 67, 71], [62, 66, 69, 74]], baixos=[31, 40, 36, 38], bumbo=.55, baixo=.32, brilho=.9, chimbal=.7, semente=127, groove='disco', entra=1),
    # f2: pulsante, Dó menor que resolve em maior
    'f2': dict(bpm=116, acordes=[[60, 63, 67, 70], [56, 60, 63, 67], [63, 67, 70, 74], [58, 62, 65, 70]], baixos=[36, 32, 39, 34], bumbo=.58, baixo=.33, brilho=.95, chimbal=.75, semente=140, entra=1),
    # f3: saltitante e leve, Si bemol maior
    'f3': dict(bpm=120, acordes=[[58, 62, 65, 69], [55, 58, 62, 65], [63, 67, 70, 74], [65, 69, 72, 75]], baixos=[34, 31, 39, 41], bumbo=.5, baixo=.3, brilho=.85, chimbal=.65, semente=55, groove='disco', entra=1),
})
t.DURACAO = 44.0
for v in ('f1', 'f2', 'f3'):
    t.usa_estilo(v); (t.SAIDA / v).mkdir(parents=True, exist_ok=True); t.grava(f'{v}/trilha.wav', t.trilha())
