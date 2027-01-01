"""Mede os números gigantes dos vídeos de janeiro: tamanho que cabe na tela e o ponto mais grosso do traço (onde a câmera
mergulha), e a largura de cada letra para o texto nunca passar da margem. Grava src/fuse-janeiro/medidas.json."""
import io, json, pathlib
import numpy as np
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt
R = pathlib.Path(__file__).resolve().parent.parent
tt = TTFont(R / 'public-fuse3d/fonts/baloo-800.woff2'); tt.flavor = None
up = tt['head'].unitsPerEm; cm = tt.getBestCmap(); hm = tt['hmtx']; hh = tt['hhea']
adv = {chr(c): round(hm[g][0] / up, 4) for c, g in cm.items() if c < 0x2100}
b = io.BytesIO(); tt.save(b)
LS = -0.075
nums = ['197', '247', '297', '2.936', '3.242', '60', '40', '50', '25', '21', '14', '30', '20', '5', '6', '18', '7', '10x', '4h', '29,70', 'FAU', 'bl']
out = {}
for n in nums:
    w = sum(adv[c] for c in n) + LS * (len(n) - 1); tam = int(min(1000, 965 / w))
    f = ImageFont.truetype(io.BytesIO(b.getvalue()), tam); im = Image.new('L', (1080, 1920)); d = ImageDraw.Draw(im)
    base = 945 + (hh.ascent + hh.descent) / 2 / up * tam; x = 540 - w * tam / 2
    for c in n:
        d.text((x, base), c, font=f, fill=255, anchor='ls'); x += (adv[c] + LS) * tam
    a = np.asarray(im) > 128; e = distance_transform_edt(a); y, x0 = np.unravel_index(e.argmax(), e.shape); l = np.nonzero(a.any(1))[0]
    out[n] = dict(tam=tam, ponto=[int(x0), int(y)], topo=int(l[0]), base=int(l[-1]))
(R / 'src/fuse-janeiro/medidas.json').write_text(json.dumps({'nums': out, 'adv': adv}, ensure_ascii=False), encoding='utf-8')
print(out)
