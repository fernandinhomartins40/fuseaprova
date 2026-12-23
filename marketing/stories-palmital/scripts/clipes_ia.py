"""Os 2 clipes de IA de uma cidade (molde de 20/12, docs/marketing/MOLDE-VIDEOS-CONCURSO.md), da foto da igreja ao apresentadores.json.

    python scripts/clipes_ia.py <slug> <igreja.jpg> "<descrição da igreja em inglês>" <pronúncia> [--so ap|conversa] [--voz-ap ID] [--em-pe] [--quadro: só a foto, para conferir antes de pagar o Wan] [--lugar "<outro ponto, em pt>"]

  ex.: python scripts/clipes_ia.py canelinha-sc-2026 igreja.jpg "modern church with a tall square bell tower and a blue mosaic facade" ca-ne-LI-nha

Para cada clipe: o Codex gera o primeiro quadro com a igreja real ao fundo → Wan 3.0 em 480p (dono, 20/12) → troca de voz no
ElevenLabs com as vozes padrão (REGRA do dono: a voz do Wan nunca vai ao ar) → grava em dados/apresentadores.json.
  - conversa (6-grupo-paroquia): 15 s, Nina (esquerda) e Bea (direita); ~US$ 0,45
  - apresentador (7): 5 s, Eduardo no Sul, Thiago no Sudeste, Davi no resto; ~US$ 0,15
Arquivos de trabalho em ~/Downloads/Campanhas Concursos/_clipes-ia/<slug>/ (fora do repositório). Olhe os quadros antes de publicar.
"""
import difflib
import json
import pathlib
import shutil
import subprocess
import sys

import requests

RAIZ = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / 'scripts'))
from anuncio import ENTREGA  # noqa: E402
import molde  # noqa: E402

NINA, BEA = 'GM2UA3fbsIaLHcswCDX9', 'cabLxBh81HurPAAJfEHo'
VOZ_AP = {'Sul': '4J31DrhygVjvFsoj7BsM', 'Sudeste': 'th5FCJmMnbjdtjRCPt3A'}  # Eduardo sulista, Thiago; resto: Davi Andrei
DAVI = '2CECaLAGTS5NRGxgbcxr'
REGIAO = {'PR': 'Sul', 'SC': 'Sul', 'RS': 'Sul', 'SP': 'Sudeste', 'RJ': 'Sudeste', 'MG': 'Sudeste', 'ES': 'Sudeste'}
APRES = RAIZ / 'dados' / 'apresentadores.json'
K = [l.split('=', 1)[1].strip() for l in open(RAIZ / '.env', encoding='utf8') if l.startswith('RESERVA_ELEVENLABS_API_KEY=')][0]


def codex(pasta: pathlib.Path, prompt: str, saida: str) -> None:
    if (pasta / saida).exists():
        return
    ext = sorted((pathlib.Path.home() / '.vscode' / 'extensions').glob('openai.chatgpt-*-win32-x64'))[-1]
    exe = ext / 'bin' / 'windows-x86_64' / 'codex.exe'
    subprocess.run([str(exe), 'exec', '--skip-git-repo-check', '-s', 'workspace-write', *(['-i', 'igreja.jpg'] if (pasta / 'igreja.jpg').exists() else []), '-'], cwd=pasta,
                   input=prompt, text=True, encoding='utf-8', capture_output=True, check=True)
    if not (pasta / saida).exists():
        raise SystemExit(f'Codex não salvou {saida}')


def wan(saida: pathlib.Path, seg: int, quadro: pathlib.Path, prompt: str) -> None:
    if saida.exists():
        return
    extra = json.dumps({'duration': seg, 'resolution': '480p', 'first_frame_file': str(quadro)})
    subprocess.run([sys.executable, str(RAIZ / 'scripts' / 'video_ia.py'), 'alibaba/wan-3.0', str(saida), extra, prompt], check=True)


def palavras(mp4: pathlib.Path) -> list[dict]:
    wav = mp4.with_suffix('.16k.wav')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(mp4), '-vn', '-ac', '1', '-ar', '16000', str(wav)], check=True)
    r = requests.post('https://api.elevenlabs.io/v1/speech-to-text', headers={'xi-api-key': K}, timeout=300,
                      data={'model_id': 'scribe_v1', 'language_code': 'por'}, files={'file': open(wav, 'rb')})
    r.raise_for_status()
    return [w for w in r.json()['words'] if w['type'] == 'word']


def trechos(ws: list[dict], falas: list[str]) -> list[list[float]]:
    """Onde cada fala da pessoa 2 aparece na transcrição (pelas palavras, sem diarize, que junta vozes parecidas)."""
    norm = lambda s: molde.sem_acento(s).lower().strip('.,!?…')  # noqa: E731
    seq = [norm(w['text']) for w in ws]
    out = []
    for f in falas:
        alvo = [norm(p) for p in f.split()]
        for i in range(len(seq) - len(alvo) + 1):
            if seq[i:i + len(alvo)] == alvo:
                out.append([round(ws[i]['start'] - 0.25, 2), round(ws[i + len(alvo) - 1]['end'] + 0.3, 2)])
                break
        else:
            raise SystemExit(f'fala da pessoa 2 não encontrada na transcrição: {f!r}\n{" ".join(seq)}')
    return out


def link_limpo(mp4: pathlib.Path, ws: list[dict]) -> bool:
    """Ouve a palavra "link" sozinha: com a frase inteira o transcritor adivinha "link" pelo contexto, mas a troca de voz
    deixava "lint", "Lincoln", "Limpinho" (dono, 21/12). Sem "link" na fala, passa."""
    ks = [w for w in ws if molde.sem_acento(w['text']).lower().startswith('lin')]
    if not ks:
        return True
    a, b = ks[-1]['start'] - 0.05, ks[-1]['end'] + 0.25
    wav = mp4.with_suffix('.link.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', str(mp4), '-ac', '1', '-ar', '16000', str(wav)], check=True)
    r = requests.post('https://api.elevenlabs.io/v1/speech-to-text', headers={'xi-api-key': K}, timeout=120,
                      data={'model_id': 'scribe_v1', 'language_code': 'por'}, files={'file': open(wav, 'rb')})
    r.raise_for_status()
    ouvido = molde.sem_acento(r.json().get('text', '')).lower().strip(' .,!?')
    print('link ouvido sozinho:', ouvido)
    return ouvido in ('link', 'linque', 'linki')


def troca_conferida(bruto: pathlib.Path, final: pathlib.Path, voz1: str, voz2: str, tr: list, ws: list[dict], livres: set[str]) -> None:
    """Troca a voz e ouve o resultado: a troca embola palavras ("me manda o link" virou "que nódo limpe", dono em 21/12).

    Compara com a transcrição do clipe bruto, que o Wan fala certo. `livres` = palavras que o transcritor escreve de vários jeitos
    (nome da cidade e Fuse Aprova). Tenta 4 sementes por pessoa e para com erro."""
    norm = lambda xs: [x for x in (molde.sem_acento(w['text']).lower().strip('.,!?…') for w in xs)  # noqa: E731
                       if x and not any(difflib.SequenceMatcher(None, x, y).ratio() >= (1 if len(y) < 5 else 0.7) for y in livres) and not x.startswith('fuz') and not x.startswith('fus')]
    da2 = lambda w: any(a <= (w['start'] + w['end']) / 2 <= b for a, b in tr)  # noqa: E731
    parte = lambda xs, dois: norm([w for w in xs if da2(w) == dois])  # noqa: E731
    um = []  # trechos falados da pessoa 1, para não pagar pelo silêncio
    for w in (w for w in ws if not da2(w)):
        a, b = max(0, w['start'] - 0.25), w['end'] + 0.3
        if um and a - um[-1][1] < 0.4 and not any(um[-1][1] - 0.3 <= t[0] <= a + 0.25 for t in tr):
            um[-1][1] = b
        else:
            um.append([a, b])
    for t in um:  # sem invadir a fala da pessoa 2, que sairia em dobro
        for a, b in tr:
            if t[0] < a < t[1]:
                t[1] = a
            if t[0] < b < t[1]:
                t[0] = b
    s1 = s2 = 1
    for _ in range(8):
        subprocess.run([sys.executable, str(RAIZ / 'scripts' / 'troca_voz.py'), str(bruto), str(final), voz1, voz2, json.dumps(tr), f'{s1},{s2}', json.dumps(um)], check=True)
        wf = palavras(final)
        ruim1 = parte(wf, False) != parte(ws, False)
        ruim2 = bool(tr) and (parte(wf, True) != parte(ws, True) or not link_limpo(final, wf))
        if not ruim1 and not ruim2:
            return
        print(f'sementes {s1},{s2}: saiu diferente{" pessoa 1" * ruim1}{" pessoa 2" * ruim2}:', ' '.join(norm(wf)))
        s1, s2 = s1 + ruim1, s2 + ruim2  # só repete quem saiu errado
        if max(s1, s2) > 4:
            break
    raise SystemExit(f'troca de voz não saiu limpa: {final}')


def registra(slug: str, tipo: str, dado: dict) -> None:
    # relê na hora de gravar: duas cidades geradas ao mesmo tempo não apagam o registro uma da outra
    db = json.loads(APRES.read_text(encoding='utf-8'))
    db.setdefault(slug, {})[tipo] = dado
    APRES.write_text(json.dumps(db, ensure_ascii=False, indent=1), encoding='utf-8')


def main() -> None:
    a = sys.argv[1:]
    so = a[a.index('--so') + 1] if '--so' in a else None
    slug, foto, desc, pron = a[:4]
    d = next(c for c in json.loads(molde.DADOS.read_text(encoding='utf-8')) if c['slug'] == slug)
    cid, uf = d['cidade'], d['uf']
    falada = d.get('pronuncia', {}).get(cid, cid)
    tonica = next((s for s in pron.split('-') if s.isupper()), pron)
    pasta = ENTREGA / '_clipes-ia' / slug
    pasta.mkdir(parents=True, exist_ok=True)
    if foto != '-' and not (pasta / 'igreja.jpg').exists():
        shutil.copy(foto, pasta / 'igreja.jpg')
    # --lugar: sem foto da igreja, outro ponto da cidade (dono, 20/12); foto '-' = praça genérica, sem referência
    outro = a[a.index('--lugar') + 1] if '--lugar' in a else None
    lugar = outro or 'a ' + d['orgao'].replace('Prefeitura de ', 'igreja matriz de ')
    # --em-pe: as duas conversando em pé (dono, 21/12)
    pose = ('em pé, lado a lado, conversando,', 'standing side by side') if '--em-pe' in a else ('sentadas lado a lado num banco', 'sitting on a bench')
    frente = 'desse lugar' if outro else 'da igreja'
    sem = ('Sem legenda, sem logos nas roupas, sem marca d\'água. Nenhum texto na imagem, a não ser o que já existe no lugar da foto '
           'de referência, copiado exatamente.')
    ref = ((f'Use a imagem igreja.jpg desta pasta como referência do lugar: {lugar}. ' if foto != '-' else f'Lugar: {lugar}. ')
           + 'O lugar aparece inteiro e reconhecível ao fundo, um pouco desfocado, céu azul, luz de fim de tarde. Aparência de vídeo '
           'real de celular, natural, nada de IA artificial.')

    if so in (None, 'conversa'):
        codex(pasta, 'Use a skill de imagegen para gerar UMA foto fotorrealista, vertical 9:16 (1080x1920), que vai ser o primeiro '
              f'quadro de um vídeo. {ref}\nCena: duas amigas brasileiras de uns 28 anos '
              f'{pose[0]} na frente {frente}. Mulher 1 à esquerda: cabelo castanho cacheado, blusa lisa de cor viva, segurando o celular, sorrindo e '
              'começando a falar com a amiga. Mulher 2 à direita: cabelo liso, camiseta branca lisa, olhando para ela com curiosidade. '
              'Enquadramento de celular na mão (selfie de terceiro, plano médio, rostos nítidos no terço superior-médio).\n'
              f'{sem}\nSalve o PNG nesta pasta como quadro.png.', 'quadro.png')
        if '--quadro' in a:
            return print('quadro pronto', slug)
        p = (f'Realistic vertical video continuing from the first frame: two Brazilian women friends '
             f'{pose[1]} in front of the {desc}, keep the place, background and the two women exactly as in the first frame. Natural handheld phone '
             'camera, late afternoon light, subtle natural movement. They speak Brazilian Portuguese with natural lip sync, quick lively turns.\n'
             f'Woman on the left, holding a phone, excited: "Você viu que tem grupo de graça no WhatsApp pro {d["alvo"].replace(cid, falada)}?"\n'
             'Woman on the right, surprised: "Sério? Como funciona?"\n'
             'Woman on the left, glancing down at her phone and gesturing: "Todo dia chega uma questão, e de noite a resposta comentada. É do Fúzi Apróva!"\n'
             'Woman on the right, smiling: "Me manda o link!"\n'
             f'The name {falada} is pronounced {pron}, stress on {tonica}. The phone screen always faces her and is never visible to the camera, no close-up of the phone. No text on screen, no subtitles, no logos.')
        bruto = pasta / 'conversa-wan.mp4'
        wan(bruto, 15, pasta / 'quadro.png', p)
        ws = palavras(bruto)
        print('conversa:', ' '.join(w['text'] for w in ws))
        final = pasta / 'conversa.mp4'
        livres = {'e', 'a', 'aprova', 'prova', *molde.sem_acento(cid).lower().split(), *molde.sem_acento(falada).lower().split()}
        troca_conferida(bruto, final, NINA, BEA, trechos(ws, ['Sério? Como funciona?', 'Me manda o link']), ws, livres)
        registra(slug, 'grupo-paroquia', {
            'video': final.as_posix(),
            'texto': f'Você viu que tem grupo de graça no WhatsApp pro {d["alvo"]}? Sério? Como funciona? Todo dia chega uma questão, '
                     'e de noite a resposta comentada. É do Fuse Aprova! Me manda o link!',
            'destaques': [cid, 'de graça']})

    if so in (None, 'ap'):
        codex(pasta, 'Use a skill de imagegen para gerar UMA foto fotorrealista, vertical 9:16 (1080x1920), que vai ser o primeiro '
              f'quadro de um vídeo. {ref}\nCena: selfie de celular de um homem brasileiro de uns 30 anos, simpático, cabelo escuro curto, '
              f'camisa polo azul-clara totalmente lisa (sem logo, sem bordado), em pé na frente {frente}, olhando direto para a câmera, '
              f'boca levemente aberta começando a falar, rosto nítido no terço superior.\n{sem}\nSalve o PNG nesta pasta como quadro-ap.png.',
              'quadro-ap.png')
        frase = f'Vai fazer o {d["alvo"]}? Olha isso!'
        p = (f'Vertical selfie video continuing from the first frame: the same Brazilian man in front of the {desc}, keep the place and '
             'the man exactly as in the first frame. He looks straight at the camera and speaks enthusiastically in Brazilian Portuguese: '
             f'"{frase.replace(cid, falada)}" (the name {falada} is pronounced {pron}, stress on {tonica}). Natural lip movement matching '
             'the speech, realistic, handheld phone camera. No text on screen, no subtitles, no logos.')
        bruto = pasta / 'apresentador-wan.mp4'
        wan(bruto, 5, pasta / 'quadro-ap.png', p)
        ws = palavras(bruto)
        print('apresentador:', ' '.join(w['text'] for w in ws))
        voz = '--voz-ap' in a and a[a.index('--voz-ap') + 1] or VOZ_AP.get(REGIAO.get(uf, ''), DAVI)
        final = pasta / 'apresentador.mp4'
        troca_conferida(bruto, final, voz, voz, [], ws, {*molde.sem_acento(cid).lower().split(), *molde.sem_acento(falada).lower().split()})
        registra(slug, 'apresentador', {'video': final.as_posix(), 'texto': frase[0].upper() + frase[1:]})
    print('ok', slug)


if __name__ == '__main__':
    main()
