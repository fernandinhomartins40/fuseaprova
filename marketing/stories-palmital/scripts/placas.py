"""Placas fotográficas dos vídeos "mundos": copia para public/img/mundos/ e acha a tela verde (chroma) dos celulares.

Uso: python scripts/placas.py <pasta_com_subpastas_png>
Para cada PNG com tela verde grava:
  <nome>.jpg        a placa com a tela apagada (sem verde vazando na borda)
  <nome>-tela.png   máscara da tela (branco = tela), um pouco dilatada
e em src/mundos/placas.json: { nome: { w, h, quad: [[x,y] TL, TR, BR, BL] | null } } em pixels da imagem.
"""
import json
import pathlib
import sys

import cv2
import numpy as np
from PIL import Image, ImageFilter

RAIZ = pathlib.Path(__file__).resolve().parent.parent
DEST = RAIZ / 'public' / 'img' / 'mundos'


def verde(a: np.ndarray) -> np.ndarray:
    r, g, b = (a[..., i].astype(int) for i in range(3))
    return (g > 120) & (g > r * 1.45) & (g > b * 1.45)


def quad(m: np.ndarray, folga=0.006):
    """Cantos TL, TR, BR, BL da tela: reta ajustada em cada lado (ignora os cantos arredondados) e interseções."""
    cs, _ = cv2.findContours(m.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    if not cs or cv2.contourArea(max(cs, key=cv2.contourArea)) < 2000:
        return None
    c = max(cs, key=cv2.contourArea)
    hull = cv2.convexHull(c)
    per = cv2.arcLength(hull, True)
    for k in np.linspace(0.01, 0.1, 40):
        ap = cv2.approxPolyDP(hull, k * per, True).reshape(-1, 2).astype(float)
        if len(ap) == 4:
            break
    else:
        return None
    pts = c.reshape(-1, 2).astype(float)
    linhas = []
    for i in range(4):
        a, b = ap[i], ap[(i + 1) % 4]
        d = (b - a) / np.linalg.norm(b - a)
        t = (pts - a) @ d
        dist = np.abs((pts - a) @ np.array([-d[1], d[0]]))
        L = np.linalg.norm(b - a)
        sel = pts[(t > 0.2 * L) & (t < 0.8 * L) & (dist < max(6, 0.04 * L))]
        vx, vy, x0, y0 = cv2.fitLine(sel.astype(np.float32), cv2.DIST_L2, 0, 0.01, 0.01).ravel()
        linhas.append((np.array([x0, y0]), np.array([vx, vy])))
    cantos = []
    for i in range(4):
        (p1, d1), (p2, d2) = linhas[i - 1], linhas[i]
        s = np.linalg.solve(np.array([d1, -d2]).T, p2 - p1)
        cantos.append(p1 + s[0] * d1)
    q = np.array(cantos)
    cen = q.mean(0)
    q = q[np.argsort(np.arctan2(q[:, 1] - cen[1], q[:, 0] - cen[0]))]  # horário na imagem
    lados = [np.linalg.norm(q[(i + 1) % 4] - q[i]) for i in range(4)]
    curtos = [i for i in range(4) if lados[i] <= lados[(i + 1) % 4]][:2] if lados[0] != lados[1] else [0, 2]
    topo = min(curtos, key=lambda i: (q[i][1] + q[(i + 1) % 4][1]))  # lado curto mais alto = topo da tela
    q = np.roll(q, -topo, axis=0)
    return ((q - cen) * (1 + folga) + cen).round(1).tolist()


if __name__ == '__main__':
    t = np.zeros((300, 200, 3), np.uint8)
    t[40:260, 50:150] = (0, 255, 0)
    q = quad(verde(t), 0)
    assert abs(q[0][0] - 50) < 1.5 and abs(q[0][1] - 40) < 1.5 and abs(q[2][0] - 149) < 1.5 and abs(q[2][1] - 259) < 1.5, q
    if sys.argv[1] == '--celular':
        # celular recortado: fundo magenta e tela verde viram transparência; a tela real fica POR BAIXO da moldura
        # (os cantos arredondados vêm da própria moldura). Grava public/img/celular/<nome>.png e src/mundos/celulares.json
        dest = RAIZ / 'public' / 'img' / 'celular'
        dest.mkdir(parents=True, exist_ok=True)
        arq = RAIZ / 'src' / 'mundos' / 'celulares.json'
        dados = {}
        for png in sorted(pathlib.Path(sys.argv[2]).glob('*/*.png')):
            a = np.array(Image.open(png).convert('RGB')).astype(float)
            r, g, b = a[..., 0], a[..., 1], a[..., 2]
            fundo = np.clip((np.minimum(r, b) - g - 60) / 110, 0, 1)  # magenta
            tela = verde(a.astype(np.uint8))
            q = quad(tela)
            buraco = np.array(Image.fromarray((tela * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))) > 0
            alfa = 1 - fundo
            alfa[buraco] = 0
            borda = (alfa > 0) & (alfa < 1)
            a[..., 0] = np.where(borda | (fundo > 0), np.minimum(r, g + 30), r)  # tira o magenta da borda
            a[..., 2] = np.where(borda | (fundo > 0), np.minimum(b, g + 30), b)
            a[..., 1] = np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2]) + 20)  # tira o verde da borda da tela
            out = np.dstack([a, alfa * 255]).clip(0, 255).astype(np.uint8)
            im = Image.fromarray(out, 'RGBA')
            bb = im.getbbox()
            im = im.crop(bb)
            q = [[x - bb[0], y - bb[1]] for x, y in q]
            im.save(dest / f'{png.stem}.png', optimize=True)
            dados[png.stem] = {'w': im.width, 'h': im.height, 'quad': q}
            print(png.stem, im.size)
        arq.write_text(json.dumps(dados, indent=1), encoding='utf-8')
        sys.exit(0)
    DEST.mkdir(parents=True, exist_ok=True)
    arq = RAIZ / 'src' / 'mundos' / 'placas.json'
    arq.parent.mkdir(exist_ok=True)
    dados = json.loads(arq.read_text(encoding='utf-8')) if arq.exists() else {}
    for png in sorted(pathlib.Path(sys.argv[1]).glob('*/*.png')):
        nome = png.stem
        im = Image.open(png).convert('RGB')
        a = np.array(im)
        m = verde(a)
        q = quad(m)
        if q:
            mask = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))
            mm = np.array(mask) > 0
            a[mm] = (6, 8, 12)  # tela apagada
            mask.filter(ImageFilter.GaussianBlur(1)).save(DEST / f'{nome}-tela.png')
        Image.fromarray(a).save(DEST / f'{nome}.jpg', quality=93)
        dados[nome] = {'w': im.width, 'h': im.height, 'quad': q}
        print(nome, 'tela' if q else '-')
    arq.write_text(json.dumps(dados, indent=1), encoding='utf-8')
