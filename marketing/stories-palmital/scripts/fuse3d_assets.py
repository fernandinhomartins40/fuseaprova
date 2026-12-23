"""Fontes, letras 3D e imagens da marca para os vídeos 3D do Fuse Aprova: python scripts/fuse3d_assets.py (de stories-palmital; precisa de fonttools, brotli, skia-pathops e pillow)"""
import json, pathlib, shutil
from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from PIL import Image
D = pathlib.Path('public-fuse3d'); F = pathlib.Path('../../design/fonts')
for a, b in (('baloo-2-latin-800-normal', 'baloo-800'), ('nunito-latin-700-normal', 'nunito-700'), ('nunito-latin-900-normal', 'nunito-900')):
    shutil.copy(F / f'{a}.woff2', D / f'fonts/{b}.woff2')
f = TTFont(D / 'fonts/baloo-800.woff2'); removeOverlaps(f, ignoreErrors=True); gs, cm = f.getGlyphSet(), f.getBestCmap(); g = {}
for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$,.?!%/ºáéíóúâêôãõçÁÉÍÓÚÂÊÔÃÕÇ-+ ':
    if ord(c) not in cm: print('falta', c); continue
    p = SVGPathPen(gs); r = DecomposingRecordingPen(gs); gs[cm[ord(c)]].draw(r); r.replay(p); g[c] = {'d': p.getCommands(), 'a': gs[cm[ord(c)]].width}
cap = getattr(f['OS/2'], 'sCapHeight', 0) or 620
json.dump({'upm': f['head'].unitsPerEm, 'cap': cap, 'g': g}, open('src/fuse3d/glifos.json', 'w', encoding='utf-8'), ensure_ascii=False); print('upm', f['head'].unitsPerEm, 'cap', cap)
A = pathlib.Path('../../Fuse_Aprova_Assets_4K'); K = pathlib.Path('../kit-redes-sociais/08-marca')
def corta(orig, nome, lado):
    i = Image.open(orig).convert('RGBA'); i = i.crop(i.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()); i.thumbnail((lado, lado), Image.LANCZOS); i.save(D / f'img/{nome}.png'); print(nome, i.size)
for n in 'boas_vindas celebrando constancia estudando explicando incentivando corpo_inteiro_nova_geracao'.split(): corta(A / f'mascote/mascote_{n}_4k.png', f'capi_{n.split("_nova")[0]}', 1400)
corta(K / 'logo-oficial-transparente.png', 'logo', 1600); corta(K / 'simbolo-oficial-transparente.png', 'simbolo', 1000)
for d, l in (('portugues', ('licao-1', 'licao-2', 'emblema')), ('matematica', ('licao-1', 'licao-2')), ('gerais', ('licao-1', 'licao-2')), ('administrativo', ('licao-1', 'licao-2', 'bau', 'trofeu'))):
    for n in l: corta(A / f'trilha/{d}/{n}.png', f'no_{d}_{n}', 640)
