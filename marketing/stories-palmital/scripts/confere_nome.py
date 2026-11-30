"""Confere se a voz falou "Fuse Aprova" como nome (e não "Fuse a prova") e regenera a fala com outra semente se não.

    python scripts/confere_nome.py v52 [v53 ...]

Transcreve cada fala que tem o nome (speech-to-text da ElevenLabs, chave no .env). Se sair "a prova", grava uma semente
nova em "sementes" do roteiro, roda narracao.py --so <fala> e confere de novo (até 5 tentativas).
"""
import json
import pathlib
import re
import subprocess
import sys
import urllib.request
import uuid

import eleven

RAIZ = pathlib.Path(__file__).resolve().parent.parent
TENTATIVAS = [777, 901, 333, 1234, 2027]
NOME = re.compile(r'\bfu[sz]\w*[\s,-]+(a\s+prova|aprova)', re.I)


def transcreve(wav: pathlib.Path) -> str:
    limite = uuid.uuid4().hex
    corpo = b''.join([
        f'--{limite}\r\nContent-Disposition: form-data; name="model_id"\r\n\r\nscribe_v1\r\n'.encode(),
        f'--{limite}\r\nContent-Disposition: form-data; name="language_code"\r\n\r\npor\r\n'.encode(),
        f'--{limite}\r\nContent-Disposition: form-data; name="file"; filename="a.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode(),
        wav.read_bytes(), f'\r\n--{limite}--\r\n'.encode()])
    req = urllib.request.Request(eleven.API + '/speech-to-text', data=corpo, method='POST',
                                 headers={'xi-api-key': eleven.chave(), 'Content-Type': f'multipart/form-data; boundary={limite}'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read())['text']


def certo(texto: str) -> bool:
    achados = NOME.findall(texto)
    return bool(achados) and all(a.lower() == 'aprova' for a in achados)


def confere(v: str) -> bool:
    arq = RAIZ / 'roteiros' / f'{v}.json'
    ok = True
    for cena, falas in json.loads(arq.read_text(encoding='utf-8'))['falas'].items():
        for i, texto in enumerate(falas):
            if 'Fuse' not in texto:
                continue
            chave = f'{cena}:{i + 1}'
            for tentativa in [None] + TENTATIVAS:
                if tentativa is not None:
                    r = json.loads(arq.read_text(encoding='utf-8'))
                    r.setdefault('sementes', {})[chave] = tentativa
                    arq.write_text(json.dumps(r, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
                    subprocess.run([sys.executable, 'scripts/narracao.py', v, '--so', chave], check=True, cwd=RAIZ)
                ouvido = transcreve(RAIZ / 'public' / 'audio' / v / f'voz-{cena}-{i + 1}.wav')
                print(f'{v} {chave} [{tentativa or "atual"}]: {ouvido}')
                if certo(ouvido):
                    break
            else:
                ok = False
                print(f'!! {v} {chave}: nenhuma semente leu o nome certo')
    return ok


if __name__ == '__main__':
    assert certo('Fuzi Aprova, o preparatório') and certo('O Fuse Aprova é o seu guia. Até a prova.')
    assert not certo('Fuse a prova, o preparatório') and not certo('sem o nome')
    resultados = [confere(v) for v in sys.argv[1:]]
    sys.exit(0 if all(resultados) else 1)
