"""Trilhas autorais (sintetizadas, sem sample) dos vídeos da Apostila Certa: python scripts/apostila_trilha.py"""
import json, pathlib
import trilha as t
RAIZ = pathlib.Path(__file__).resolve().parent.parent
t.SAIDA = RAIZ / 'public-apostila' / 'audio'
t.ESTILOS.update({
    # a1: disco-house confiante, Mi maior
    'a1': dict(bpm=118, acordes=[[64, 68, 71, 75], [61, 64, 68, 71], [57, 61, 64, 68], [59, 63, 66, 71]], baixos=[28, 37, 33, 35], bumbo=.55, baixo=.32, brilho=.9, chimbal=.7, semente=97, groove='disco', entra=1),
    # a2: pulsante, Lá menor que resolve em maior
    'a2': dict(bpm=122, acordes=[[57, 60, 64, 67], [53, 57, 60, 64], [60, 64, 67, 71], [55, 59, 62, 67]], baixos=[33, 29, 36, 31], bumbo=.58, baixo=.33, brilho=.95, chimbal=.75, semente=49, entra=1),
    # a3: saltitante e leve, Sol maior
    'a3': dict(bpm=112, acordes=[[55, 59, 62, 66], [52, 55, 59, 62], [60, 64, 67, 71], [62, 66, 69, 72]], baixos=[31, 28, 36, 38], bumbo=.5, baixo=.3, brilho=.85, chimbal=.65, semente=21, groove='disco', entra=1),
})
t.DURACAO = 44.0
for v in ('a1', 'a2', 'a3'):
    t.usa_estilo(v); (t.SAIDA / v).mkdir(parents=True, exist_ok=True); t.grava(f'{v}/trilha.wav', t.trilha())
