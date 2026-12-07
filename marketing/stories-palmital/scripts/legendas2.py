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

from saiu import EXTRAS, POSTS, RAIZ, SAIDA, TAGS, dia_pasta

SEMANA = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']
# 06/12: cronograma refeito a partir de hoje (sorteio passou para 14/12 e o R$ 197 foi até 21/12). Os vídeos de antes
# de 06/12 falam do R$ 197 "até 05/12" e saem da página; os extras entram hoje e amanhã (arquivo campanha-vNN.mp4).
DESDE = 56
QUANDO_EXTRA = {78: ('06/12', '19h30'), 80: ('06/12', '20h'), 79: ('07/12', '21h'), 81: ('07/12', '18h')}
HORA = {56: '21h'}  # hoje o 56 vai depois do sorteio e do grupo
POSTS = [x for x in POSTS if x[0] >= DESDE]
TOTAL = len(POSTS) + len(EXTRAS)


def capa(arq) -> str:
    jpg = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', '3.5', '-i', str(arq), '-frames:v', '1', '-vf', 'scale=360:-2',
                          '-q:v', '4', '-f', 'image2pipe', '-c:v', 'mjpeg', '-'], check=True, capture_output=True).stdout
    assert jpg, arq
    return 'data:image/jpeg;base64,' + base64.b64encode(jpg).decode()


capas, dias, arquivos = {}, {}, {}
posts = [(n, dia, HORA.get(n, '12h'), titulo, legenda, f'{dia_pasta(dia)}-v{n}.mp4') for n, dia, titulo, legenda in POSTS]
posts += [(n, *QUANDO_EXTRA[n], titulo, legenda, f'campanha-v{n}.mp4') for n, _, titulo, _, legenda in EXTRAS]
for n, dia, hora, titulo, legenda, arq in posts:
    d, m = map(int, dia.split('/'))
    capas[str(n)] = capa(SAIDA / arq)
    arquivos[str(n)] = arq
    dias.setdefault(dia, {'d': dia, 's': SEMANA[datetime.date(2026, m, d).weekday()], 'p': []})['p'].append([hora, str(n), titulo, legenda])
dias = sorted(dias.values(), key=lambda x: x['d'][3:] + x['d'][:2])
for x in dias:
    x['p'].sort()
assert sorted(int(p[1]) for x in dias for p in x['p']) == list(range(DESDE, 82))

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
bloco(r'^const DIAS = \[.*?^\];$', f'const DIAS = {json.dumps(dias, ensure_ascii=False, indent=1)};' + '\n' + f'const ARQS = {json.dumps(arquivos)};')
bloco(r'<p>24 vídeos do preparatório.*?</p>',
      f'<p>{TOTAL} vídeos de 06/12 a 27/12, o último dia de inscrição no concurso da Prefeitura de Palmital. Hoje (06/12): o vídeo oficial do sorteio (fixe no perfil), o do grupo de estudos e o do dia; amanhã, mais o da amostra grátis. Depois, um por dia às 12h. Escolha os vídeos '
      'uma vez e, em cada dia, toque em <b>Postar</b>: a legenda é copiada e, se o celular permitir, o vídeo já vai para o Instagram. '
      'Se não, escolha o vídeo na galeria e cole a legenda. Depois, marque como postado.</p>')
bloco(r'    <h3>⚠️ No dia 06/12</h3>.*?(?=\n  </div>)',
      '    <h3>⚠️ Preço e sorteio</h3>\n    Até 21/12 os vídeos anunciam R$ 197 em até 6x sem juros. No dia 22/12, antes de postar o vídeo 72, '
      'confira se o site já cobra R$ 297 no Pix. O sorteio é ao vivo no dia 14/12.')
troca('<title>Legendas da campanha R$ 197 · Fuse Aprova</title>', '<title>Legendas 2 · Saiu o concurso · Fuse Aprova</title>')
troca('<h1>Legendas da campanha <b>R$ 197</b></h1>', '<h1>Legendas 2: <b>Saiu o concurso</b></h1>')
troca('1-v23.mp4, 2-v24.mp4…', '06-12-v56.mp4, 07-12-v57.mp4…')
troca('(1-v23.mp4 → 23)', '(06-12-v56.mp4 → 56)')
troca("'legendas-197-postados'", "'legendas-2-postados'")  # não mistura com os postados da primeira página
troca('`${pasta(x.d)}/${i+1}-v${v}.mp4`', 'ARQS[v]')
troca('`${i+1}-v${p[1]}.mp4`', 'ARQS[p[1]]')
troca(' · ${x.p.length}</small>', ' · ${x.p.map(p => "v" + p[1]).join("+")}</small>')
troca("|| `capas/v${v}.jpg`", '')
troca('de 24 postados', f'de {TOTAL} postados', 2)
troca('postados.size / 24', f'postados.size / {TOTAL}')
troca('n === 24', f'n === {TOTAL}', 2)
troca('Os 24 vídeos', f'Os {TOTAL} vídeos')
troca('${n} de 24 vídeos', f'${{n}} de {TOTAL} vídeos')

saida = SAIDA / 'LEGENDAS-2.html'
saida.write_text(html, encoding='utf-8')
print(saida, f'{saida.stat().st_size / 1e6:.1f} MB')
