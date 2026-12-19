"""Molde dos vídeos de venda de cada concurso: roteiro, voz, render e entrega, a partir de dados/concursos-campanha.json.

    python scripts/molde.py <slug> [video] [etapa]     # video: 1 a 5 (padrão: os do nível do concurso)
    etapas: roteiro | voz | previa | render | tudo (padrão)

  roteiro  escreve roteiros/concursos/<slug>/<n>.json (falas + legendas) e out/concursos/<slug>/LEGENDAS.md
  voz      narracao.py (Paulo) -> nome_certo.py -> palavras.py -> confere o nome da cidade no STT -> legenda no tempo da voz
  previa   render rápido em 40% e mosaico de quadros em out/concursos/<slug>/previa-<n>.png (conferir o meio das animações)
  render   render final (crf 18) + master.py -> out/concursos/<slug>/<n>-<nome>.mp4 e cópia crf 26 em Downloads/concursos-previa
  bundle   refaz o bundle (depois de mudar o código em src/)
  cota     consumo previsto do lote inteiro e a cota do ElevenLabs

Voz do Paulo e nome "Fúzi Apróva" colado do áudio aprovado (regras do dono em voz-masculina). Copy: "curso preparatório
pra você passar no <concurso>" na abertura/oferta. Nada de "grátis", nada de prometer aprovação.
"""
import json
import math
import os
import pathlib
import re
import shutil
import subprocess
import sys
import unicodedata

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from fala import por_extenso, preparar  # noqa: E402

RAIZ = pathlib.Path(__file__).resolve().parent.parent
DADOS = RAIZ / 'dados' / 'concursos-campanha.json'
BUNDLE = RAIZ / 'tmp' / 'bundle-molde'
DOWNLOADS = pathlib.Path.home() / 'Downloads' / 'concursos-previa'
NOMES = {1: 'saiu-o-edital', 2: 'descubra-seu-cargo', 3: 'como-funciona', 4: 'oferta-com-prazo', 5: 'ultima-chance'}
TITULOS = {1: 'Saiu o edital', 2: 'Descubra seu cargo', 3: 'Como funciona', 4: 'Oferta com prazo', 5: 'Última chance'}
MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
ESTILO_TRILHA = {1: 'v22', 2: 'v19', 3: 'v5', 4: 'v19', 5: 'v22'}
VOZ = {
    'voz': 'Qrdut83w0Cr152Yb4Xn3', 'nomeVoz': 'Paulo', 'modelo': 'eleven_v4', 'semente': 1414,
    'ajustes': {'stability': 0.5, 'similarity_boost': 0.8, 'style': 0.35, 'use_speaker_boost': True, 'speed': 1.05},
    'nomeOrigem': {'wav': 'audio/nome-paulo.wav', 'texto': 'o aplicativo do Fúzi Apróva.'},
}
FECHO = '{{Acesse fuseaprova.com.br|Acesse: Fuse Aprova, ponto com, ponto bê érre.}}'


# ---- texto ------------------------------------------------------------------------------------------------
def dia(iso: str) -> str:
    a, m, d = (int(x) for x in iso.split('-'))
    return f"{'primeiro' if d == 1 else por_extenso(d)} de {MESES[m - 1]}"


def dm(iso: str) -> str:
    return f'{iso[8:10]}/{iso[5:7]}'


def seguinte(iso: str) -> str:
    import datetime
    return (datetime.date.fromisoformat(iso) + datetime.timedelta(days=1)).isoformat()


def num(n: int, singular: str, plural: str, fem: bool = False) -> str:
    """'{{91 vagas|noventa e uma vagas}}': número na legenda, por extenso na voz."""
    palavra = singular if n == 1 else plural
    return f'{{{{{n} {palavra}|{por_extenso(n, fem)} {palavra}}}}}'


def salario(v: float) -> str:
    """Salário dito sem centavos e sem arredondar para cima: R$ 5.978,40 -> 'mais de cinco mil e novecentos reais'."""
    redondo = int(v // 100 * 100)
    falado = f"{'' if redondo == v else 'mais de '}{por_extenso(redondo)} reais"
    return f"{{{{R$ {v:,.2f}|{falado}}}}}".replace(',', 'X').replace('.', ',').replace('X', '.')


def cargo_falado(nome: str) -> str:
    return re.split(r'\s+[-–]\s+|\s*\(', nome)[0].strip()


R197 = '{{R$ 197|cento e noventa e sete reais}}'
R297 = '{{R$ 297|duzentos e noventa e sete reais}}'


def falas(d: dict, n: int) -> dict[str, list[str]]:
    alvo, ate = d['alvo'], d['r197_ate']
    curso = f'curso preparatório pra você passar no {alvo}'
    data = lambda iso: f'{{{{{dm(iso)}|{dia(iso)}}}}}'  # noqa: E731
    if n == 1:
        qtd = (f"{'É' if d['vagas'] == 1 else 'São'} {num(d['vagas'], 'vaga', 'vagas', True)} em {num(d['cargos'], 'cargo', 'cargos')}." if d['vagas']
               else f"{'É' if d['cargos'] == 1 else 'São'} {num(d['cargos'], 'cargo', 'cargos')}, com cadastro reserva.")
        gancho = f'Saiu o edital do {alvo}! {qtd}' if d['fala_inscricoes'] else f"A prova do {alvo} é no dia {data(d['prova'])}. {qtd}"
        datas = (f"As inscrições vão até {data(d['inscricoes']['fim'])}, e a prova é no dia {data(d['prova'])}. Dá tempo, mas tem que começar agora."
                 if d['fala_inscricoes'] else 'Quem se inscreveu tem poucas semanas pra estudar, e cada dia conta.')
        return {
            'gancho': [gancho], 'datas': [datas],
            'app': ['E o Fuse Aprova tem o curso preparatório pra você passar nesse concurso: questões da banca explicadas, simulados e o conteúdo do seu cargo, tudo no celular.'],
            'oferta': [f"O {curso} custa {R197} até {data(ate)}, em até seis vezes. Depois, sobe para {R297}."],
            'fecho': [FECHO],
        }
    if n == 2:
        cargos = [f"{cargo_falado(c['nome'])}: {salario(c['salario'])}." for c in d['destaques'] if c['salario']]
        niv = [x.replace('Ensino ', '') for x in d['niveis']]
        nivel = (f'todos de ensino {niv[0]}' if len(niv) == 1 else f'do ensino {niv[0]} ao {niv[-1]}') if niv else ''
        total = f"No total, {'é' if d['cargos'] == 1 else 'são'} {num(d['cargos'], 'cargo', 'cargos')}{', ' + nivel if nivel else ''}."
        return {
            'gancho': [f"Vai fazer o {alvo}? Veja quanto pagam {'alguns dos cargos' if len(cargos) > 1 else 'o cargo'}."],
            'cargos': cargos or [f"{'É' if d['cargos'] == 1 else 'São'} {num(d['cargos'], 'cargo', 'cargos')} no edital."],
            'total': [total],
            'oferta': [f"No {curso}, você estuda o conteúdo do seu cargo, com questões da banca explicadas. São {R197} até {data(ate)}."],
            'fecho': [FECHO],
        }
    if n == 3:
        return {
            'gancho': [f'{curso[0].upper()}{curso[1:]}: veja como funciona por dentro.'],
            'trilha': ['Você escolhe o seu cargo, e o aplicativo monta a sua trilha com o conteúdo do edital.'],
            'questoes': ['As questões são da banca do concurso. Errou? A explicação aparece na hora.'],
            'simulado': ['E no simulado, você treina no formato da prova, com o tempo marcado.'],
            'oferta': [f'Tudo isso no Fuse Aprova, por {R197} até {data(ate)}, em até seis vezes.'],
            'fecho': [FECHO],
        }
    if n == 4:
        return {
            'gancho': [f'{curso[0].upper()}{curso[1:]}: {R197}, só até {data(ate)}.'],
            'depois': [f'Depois dessa data, o preço sobe para {R297}. Sem prorrogação.'],
            'inclui': ['Você leva a trilha do seu cargo, questões da banca com explicação e simulados no formato da prova.'],
            'parcelas': ['{{São 6x de R$ 32,83|São seis vezes de trinta e dois reais e oitenta e três centavos}} no cartão, ou à vista no Pix.'],
            'fecho': ['{{Garanta o seu acesso: fuseaprova.com.br|Garanta o seu acesso: Fuse Aprova, ponto com, ponto bê érre.}}'],
        }
    if n == 5:
        return {
            'gancho': [f'Últimos dias! O preço de {R197} acaba em {data(ate)}.'],
            'prova': [f"A prova é no dia {data(d['prova'])}. Quem começa agora chega mais preparado."],
            'oferta': [f'Garanta o {curso} por {R197}, em até seis vezes. A partir de {data(seguinte(ate))}, {R297}.'],
            'fecho': [FECHO],
        }
    raise ValueError(n)


def separa(texto: str) -> tuple[str, list[list]]:
    """'{{tela|voz}}' -> texto falado e a legenda [[texto na tela, índice da palavra falada], ...]."""
    falado: list[str] = []
    leg: list[list] = []
    for i, parte in enumerate(re.split(r'\{\{(.+?)\}\}', texto)):
        if i % 2:
            tela, voz = parte.split('|')
            leg.append([tela, len(falado)])
            falado += voz.split()
        else:
            for w in parte.split():
                if falado and not re.search(r'\w', w):  # pontuação logo depois de um {{...}} gruda na palavra anterior
                    falado[-1] += w
                    leg[-1][0] += w
                    continue
                leg.append([w, len(falado)])
                falado.append(w)
    return ' '.join(falado), leg


def tela(texto: str) -> str:
    return ' '.join(w for w, _ in separa(texto)[1])


# ---- etapas -----------------------------------------------------------------------------------------------
def vid(slug: str, n: int) -> str:
    return f'concursos/{slug}/{n}'


def roteiro(d: dict, n: int) -> None:
    fs = falas(d, n)
    rot = dict(VOZ, titulo=f"{d['slug']} · {n}. {TITULOS[n]}", pronuncia={'Fuse': 'Fúzi', 'Aprova': 'Apróva', **d.get('pronuncia', {})},
               falas={c: [separa(t)[0] for t in ts] for c, ts in fs.items()},
               legendas={c: [separa(t)[1] for t in ts] for c, ts in fs.items()})
    arq = RAIZ / 'roteiros' / f'{vid(d["slug"], n)}.json'
    arq.parent.mkdir(parents=True, exist_ok=True)
    anterior = json.loads(arq.read_text(encoding='utf-8')) if arq.exists() else {}
    if anterior.get('falas') == rot['falas'] and anterior.get('pronuncia') == rot['pronuncia']:
        rot['sementes'] = anterior.get('sementes', {})
    arq.write_text(json.dumps(rot, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def legendas_md(d: dict) -> None:
    linhas = [f"# Legendas: {d['selo']}", '',
              f"Página do concurso: {d['link']}  ", f"Prova: {dm(d['prova'])} · R$ 197 até {dm(d['r197_ate'])}, depois R$ 297 · nível {d['nivel']}", '']
    link = d['link'] + '?utm_source=meta&utm_medium=anuncio&utm_campaign=' + d['slug']
    for n in d['videos']:
        fs = falas(d, n)
        fala = ' '.join(tela(t) for c, ts in fs.items() if c != 'fecho' for t in ts)
        curso = f"Curso preparatório pra você passar no {d['alvo']}"
        corpo = {
            1: f"Saiu o edital do {d['alvo']}! " + (f"{d['vagas']} vagas em {d['cargos']} cargos." if d['vagas'] else f"{d['cargos']} cargos, com cadastro reserva."),
            2: f"Quanto paga o seu cargo no {d['alvo']}? " + ' · '.join(f"{c['nome']}: {c['texto_salario']}" for c in d['destaques'] if c['salario']),
            3: f"{curso}: trilha do seu cargo, questões da banca explicadas e simulados no formato da prova, tudo no celular.",
            4: f"{curso}: R$ 197 só até {dm(d['r197_ate'])}. Depois, R$ 297, sem prorrogação.",
            5: f"Últimos dias do R$ 197: acaba em {dm(d['r197_ate'])}. A prova é dia {dm(d['prova'])}.",
        }[n]
        if n == 1 and not d['fala_inscricoes']:
            corpo = f"A prova do {d['alvo']} é dia {dm(d['prova'])}. " + corpo.split('! ', 1)[1]
        linhas += [f'## {n}. {TITULOS[n]}', '', '**Legenda do Reels/anúncio:**', '', '```',
                   corpo, '',
                   f"{curso}, no celular: questões da banca explicadas, simulados e o conteúdo do seu cargo." if n not in (3, 4) else
                   'Em até 6x de R$ 32,83 no cartão ou à vista no Pix.',
                   f"R$ 197 até {dm(d['r197_ate'])}, depois R$ 297.", '', f"Acesse: {link}", '',
                   'Curso preparatório independente, sem vínculo com o órgão nem com a banca.', '```', '',
                   f'**Texto do vídeo:** {fala}', '']
    out = RAIZ / 'out' / 'concursos' / d['slug'] / 'LEGENDAS.md'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text('\n'.join(linhas), encoding='utf-8')


def py(*args: str) -> None:
    subprocess.run([sys.executable, *args], check=True, cwd=RAIZ)


def sem_acento(s: str) -> str:
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')


def confere_cidade(d: dict, n: int) -> None:
    """Transcreve a fala que diz o nome do órgão e avisa se o nome da cidade não aparece (pronúncia errada)."""
    from confere_nome import transcreve
    rot = json.loads((RAIZ / 'roteiros' / f'{vid(d["slug"], n)}.json').read_text(encoding='utf-8'))
    alvo = d['orgao'].split(' de ', 1)[-1]
    for cena, fs in rot['falas'].items():
        for i, t in enumerate(fs):
            if alvo in t:
                ouvido = transcreve(RAIZ / 'public' / 'audio' / vid(d['slug'], n) / f'voz-{cena}-{i + 1}.wav')
                ok = sem_acento(alvo) in sem_acento(ouvido)
                print(f"  cidade {'ok' if ok else '!! CONFERIR'}: {ouvido}")
                if not ok:
                    with open(RAIZ / 'out' / 'concursos' / 'PRONUNCIA.md', 'a', encoding='utf-8') as fp:
                        fp.write(f"- {d['slug']} {n} {cena}: esperado \"{alvo}\", ouvido \"{ouvido}\"\n")
                return


def voz(d: dict, n: int) -> None:
    v = vid(d['slug'], n)
    py('scripts/narracao.py', v)
    py('scripts/nome_certo.py', v)
    py('scripts/palavras.py', v)
    confere_cidade(d, n)
    # legenda no tempo da voz: cada pedaço de tela entra quando a sua primeira palavra falada começa
    from alinha import alinhar_wav
    rot = json.loads((RAIZ / 'roteiros' / f'{v}.json').read_text(encoding='utf-8'))
    arq = RAIZ / 'src' / v / 'narracao.json'
    nar = json.loads(arq.read_text(encoding='utf-8'))
    leg = {}
    for cena, fs in nar.items():
        for i, f in enumerate(fs):
            falado = preparar(f['texto'], rot['pronuncia'])
            ini = alinhar_wav(RAIZ / 'public' / f['arquivo'], falado)
            pos = [m.start() for m in re.finditer(r'\S+', falado)]
            n_orig = len(f['texto'].split())
            par = rot['legendas'][cena][i]
            if len(pos) == n_orig:
                leg[f['arquivo']] = [[w, ini[pos[k]]] for w, k in par]
            else:  # a pronúncia mudou o número de palavras: tempo proporcional
                leg[f['arquivo']] = [[w, ini[pos[min(len(pos) - 1, round(k * len(pos) / n_orig))]]] for w, k in par]
    (RAIZ / 'src' / v / 'legendas.json').write_text(json.dumps(leg, ensure_ascii=False, indent=1), encoding='utf-8')


def props(d: dict, n: int) -> pathlib.Path:
    v = vid(d['slug'], n)
    p = {'n': n, 'dados': d, 'narracao': json.loads((RAIZ / 'src' / v / 'narracao.json').read_text(encoding='utf-8')),
         'legendas': json.loads((RAIZ / 'src' / v / 'legendas.json').read_text(encoding='utf-8'))}
    arq = RAIZ / 'tmp' / 'props' / f"{d['slug']}-{n}.json"
    arq.parent.mkdir(parents=True, exist_ok=True)
    arq.write_text(json.dumps(p, ensure_ascii=False), encoding='utf-8')
    # amostra para o Studio (defaultProps)
    am = RAIZ / 'src' / 'concursos' / 'amostra.gerado.json'
    a = json.loads(am.read_text(encoding='utf-8')) if am.exists() else {}
    a[str(n)] = p
    am.write_text(json.dumps(a, ensure_ascii=False), encoding='utf-8')
    return arq


def trilhas() -> None:
    """Uma trilha por tipo de vídeo (80 s), igual para todos os concursos; o volume abaixa sob a voz e some no fim."""
    import trilha as T
    for n, est in ESTILO_TRILHA.items():
        if (T.SAIDA / 'concursos' / '_trilha' / f'{n}.wav').exists():
            continue
        (T.SAIDA / 'concursos' / '_trilha').mkdir(parents=True, exist_ok=True)
        T.usa_estilo(est)
        T.DURACAO = 80.0
        T.grava(f'concursos/_trilha/{n}.wav', T.trilha())


def sh(cmd: str) -> None:
    subprocess.run(cmd, check=True, cwd=RAIZ, shell=True)


def bundle() -> None:
    """public enxuto com hard links (disco apertado) e bundle único do molde."""
    slim = RAIZ / 'tmp' / 'public-slim-molde'
    if slim.exists():
        shutil.rmtree(slim)
    slim.mkdir(parents=True)
    for pasta in ['fonts', 'telas', 'img']:
        sh(f'cp -al public/{pasta} tmp/public-slim-molde/{pasta}')
    (slim / 'audio').mkdir()
    for a in ['sfx-whoosh.wav', 'sfx-ding.wav', 'sfx-pop.wav']:
        os.link(RAIZ / 'public' / 'audio' / a, slim / 'audio' / a)
    trilhas()
    sh('cp -al public/audio/concursos tmp/public-slim-molde/audio/concursos')
    if BUNDLE.exists():
        shutil.rmtree(BUNDLE)
    sh(f'npx remotion bundle src/index.ts --public-dir=tmp/public-slim-molde --out-dir={BUNDLE.relative_to(RAIZ).as_posix()} --log=error')


def liga_audio(d: dict, n: int) -> None:
    """Áudio novo entra no bundle por hard link, sem refazer o bundle."""
    v = vid(d['slug'], n)
    dst = BUNDLE / 'public' / 'audio' / v
    if dst.exists():
        shutil.rmtree(dst)
    dst.mkdir(parents=True)
    for f in (RAIZ / 'public' / 'audio' / v).glob('*.wav'):
        os.link(f, dst / f.name)


def render(d: dict, n: int, previa: bool) -> pathlib.Path:
    if not BUNDLE.exists():
        bundle()
    liga_audio(d, n)
    p = props(d, n).relative_to(RAIZ).as_posix()
    pasta = RAIZ / 'out' / 'concursos' / d['slug']
    pasta.mkdir(parents=True, exist_ok=True)
    nome = f'{n}-{NOMES[n]}'
    if previa:
        bruto = RAIZ / 'tmp' / 'previa' / f"{d['slug']}-{nome}.mp4"
        bruto.parent.mkdir(exist_ok=True)
        sh(f'npx remotion render {BUNDLE.relative_to(RAIZ).as_posix()} molde-{n} {bruto.relative_to(RAIZ).as_posix()} --props={p} --scale=0.4 --crf=30 --log=error --gl=angle')
        img = pasta / f'previa-{n}.png'
        # 1 quadro a cada 0,5 s: pega o meio das animações, não só o fim das cenas
        subprocess.run(f'ffmpeg -loglevel error -y -i {bruto.relative_to(RAIZ).as_posix()} -vf "fps=2,scale=216:-1,tile=10x8" -frames:v 1 -update 1 {img.relative_to(RAIZ).as_posix()}', check=True, cwd=RAIZ, shell=True)
        return img
    bruto = pasta / f'{nome}.bruto.mp4'
    rel = bruto.relative_to(RAIZ).as_posix()
    sh(f'npx remotion render {BUNDLE.relative_to(RAIZ).as_posix()} molde-{n} {rel} --props={p} --codec=h264 --crf=18 --log=error --gl=angle')
    py('scripts/master.py', rel)
    final = pasta / f'{nome}.mp4'
    (pasta / f'{nome}.bruto-final.mp4').replace(final)
    bruto.unlink()
    DOWNLOADS.mkdir(parents=True, exist_ok=True)
    leve = DOWNLOADS / f"{d['slug']}-{nome}.mp4"
    sh(f'ffmpeg -loglevel error -y -i "{final}" -c:v libx264 -crf 26 -preset medium -c:a copy -movflags +faststart "{leve}"')
    return final


def cota(dados: list[dict]) -> None:
    sys.path.insert(0, str(RAIZ / 'scripts'))
    import eleven
    s = eleven.chamar('GET', '/user/subscription')
    total = 0
    feito = 0
    for d in dados:
        for n in d['videos']:
            c = sum(len(preparar(separa(t)[0], {'Fuse': 'Fúzi', 'Aprova': 'Apróva'})) for ts in falas(d, n).values() for t in ts)
            total += c
            if (RAIZ / 'src' / vid(d['slug'], n) / 'narracao.json').exists():
                feito += c
    resta = s['character_limit'] - s['character_count']
    print(f"ElevenLabs: {s['character_count']:,} de {s['character_limit']:,} usados; restam {resta:,}; renova em "
          f"{__import__('datetime').datetime.fromtimestamp(s['next_character_count_reset_unix']):%d/%m %H:%M}")
    print(f'lote inteiro: {sum(len(d["videos"]) for d in dados)} vídeos, {total:,} caracteres; já gerados {feito:,}; faltam {total - feito:,}')


if __name__ == '__main__':
    assert separa('Custa {{R$ 197|cento e noventa e sete reais}} hoje.') == ('Custa cento e noventa e sete reais hoje.', [['Custa', 0], ['R$ 197', 1], ['hoje.', 7]])
    assert salario(5978.40).startswith('{{R$ 5.978,40|mais de cinco mil e novecentos reais')
    assert salario(12300.0) == '{{R$ 12.300,00|doze mil e trezentos reais}}'
    assert dia('2027-01-01') == 'primeiro de janeiro' and dia('2027-02-14') == 'catorze de fevereiro'
    dados = json.loads(DADOS.read_text(encoding='utf-8'))
    if sys.argv[1] == 'cota':
        cota(dados)
        sys.exit()
    if sys.argv[1] == 'bundle':
        bundle()
        sys.exit()
    d = next(x for x in dados if x['slug'] == sys.argv[1])
    videos = [int(sys.argv[2])] if len(sys.argv) > 2 and sys.argv[2].isdigit() else d['videos']
    etapa = next((a for a in sys.argv[2:] if not a.isdigit()), 'tudo')
    legendas_md(d)
    for n in videos:
        print(f"== {d['slug']} {n} {NOMES[n]} ({etapa})", flush=True)
        if etapa in ('roteiro', 'tudo'):
            roteiro(d, n)
        if etapa in ('voz', 'tudo'):
            voz(d, n)
        if etapa == 'previa':
            print(render(d, n, True))
        if etapa in ('render', 'tudo'):
            print(render(d, n, False))
