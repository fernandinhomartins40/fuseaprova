"""Gera out/saiu-o-concurso/LEGENDAS-2.html (v49–v77) a partir da LEGENDAS.html da campanha anterior.

    python scripts/legendas2.py

Reaproveita o visual, as fontes e os botões da primeira página; troca textos, capas e nomes dos arquivos.
Os textos dos posts vêm de scripts/saiu.py. A página é um arquivo só e fica na mesma pasta dos vídeos.
"""
import base64
import datetime
import json
import re
import subprocess

from saiu import POSTS, RAIZ, SAIDA, TAGS, dia_pasta

SEMANA = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']
TOTAL = len(POSTS)


def capa(arq) -> str:
    jpg = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', '3.5', '-i', str(arq), '-frames:v', '1', '-vf', 'scale=360:-2',
                          '-q:v', '4', '-f', 'image2pipe', '-c:v', 'mjpeg', '-'], check=True, capture_output=True).stdout
    assert jpg, arq
    return 'data:image/jpeg;base64,' + base64.b64encode(jpg).decode()


capas, dias = {}, []
for n, dia, titulo, legenda in POSTS:
    d, m = map(int, dia.split('/'))
    hora = '15h' if (m, d) <= (12, 5) else '12h'  # até 05/12 a outra campanha já ocupa 12h e 19h
    capas[str(n)] = capa(SAIDA / f'{dia_pasta(dia)}-v{n}.mp4')
    dias.append({'d': dia, 's': SEMANA[datetime.date(2026, m, d).weekday()], 'p': [[hora, str(n), titulo, legenda]]})
assert [int(x['p'][0][1]) for x in dias] == list(range(49, 78))

html = (RAIZ / 'out' / 'campanha-ate-05-12' / 'LEGENDAS.html').read_text(encoding='utf-8')


def troca(a: str, b: str, vezes: int = 1) -> None:
    global html
    assert html.count(a) == vezes, (html.count(a), a)
    html = html.replace(a, b)


def bloco(padrao: str, novo: str) -> None:
    global html
    html, k = re.subn(padrao, lambda _: novo, html, flags=re.S | re.M)
    assert k == 1, padrao


bloco(r'^const CAPAS = .*?;$', f'const CAPAS = {json.dumps(capas)};')
bloco(r'^const TAGS = .*?;$', f"const TAGS = '{TAGS}';")
bloco(r'^const DIAS = \[.*?^\];$', f'const DIAS = {json.dumps(dias, ensure_ascii=False, indent=1)};')
bloco(r'<p>24 vídeos do preparatório.*?</p>',
      f'<p>{TOTAL} vídeos, um por dia, de 29/11 a 27/12, o último dia de inscrição no concurso da Prefeitura de Palmital. Escolha os vídeos '
      'uma vez e, em cada dia, toque em <b>Postar</b>: a legenda é copiada e, se o celular permitir, o vídeo já vai para o Instagram. '
      'Se não, escolha o vídeo na galeria e cole a legenda. Depois, marque como postado.</p>')
bloco(r'    <h3>⚠️ No dia 06/12</h3>.*?(?=\n  </div>)',
      '    <h3>⚠️ No dia 06/12</h3>\n    Antes de postar o vídeo 56, confira se o site já cobra R$ 297 no Pix. '
      'Os vídeos e as legendas de 06/12 a 27/12 anunciam esse valor.')
troca('<title>Legendas da campanha R$ 197 · Fuse Aprova</title>', '<title>Legendas 2 · Saiu o concurso · Fuse Aprova</title>')
troca('<h1>Legendas da campanha <b>R$ 197</b></h1>', '<h1>Legendas 2: <b>Saiu o concurso</b></h1>')
troca('1-v23.mp4, 2-v24.mp4…', '29-11-v49.mp4, 30-11-v50.mp4…')
troca('(1-v23.mp4 → 23)', '(29-11-v49.mp4 → 49)')
troca("'legendas-197-postados'", "'legendas-2-postados'")  # não mistura com os postados da primeira página
troca('`${pasta(x.d)}/${i+1}-v${v}.mp4`', '`${pasta(x.d)}-v${v}.mp4`')
troca('`${i+1}-v${p[1]}.mp4`', '`${pasta(x.d)}-v${p[1]}.mp4`')
troca('x.p.forEach((p, i) =>', 'x.p.forEach(p =>')
troca('<span class="ordem">${i+1}º post do dia</span>', '<span class="ordem">📅 ${x.d}</span>')
troca('.map(([h, v, t, leg], i) => {', '.map(([h, v, t, leg]) => {')
troca(' · ${x.p.length}</small>', ' · v${x.p[0][1]}</small>')
troca("|| `capas/v${v}.jpg`", '')
troca('de 24 postados', f'de {TOTAL} postados', 2)
troca('postados.size / 24', f'postados.size / {TOTAL}')
troca('n === 24', f'n === {TOTAL}', 2)
troca('Os 24 vídeos', f'Os {TOTAL} vídeos')
troca('${n} de 24 vídeos', f'${{n}} de {TOTAL} vídeos')

saida = SAIDA / 'LEGENDAS-2.html'
saida.write_text(html, encoding='utf-8')
print(saida, f'{saida.stat().st_size / 1e6:.1f} MB')
