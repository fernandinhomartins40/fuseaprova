"""Alinhamento forçado das videoaulas: o instante exato em que cada `em` do roteiro é dito na voz já aprovada.

Uso:
  python scripts/alinha.py crase regra-de-tres ...   # alinha (só o que mudou) e grava "marcas" em src/videoaula/narracao/<slug>.json
  python scripts/alinha.py --conferir crase ...      # só confere: âncora sem marca e trecho de fala parado (> 5 s)
  python scripts/alinha.py --teste                    # autoteste da busca de âncoras

A voz não muda: o WAV aparado (public/audio/<slug>/voz-*.wav) vai para a API de Forced Alignment da ElevenLabs
(POST /v1/forced-alignment, multipart file + text), que devolve o início de cada caractere do texto falado.
O resultado fica em cache ao lado do WAV (*.alinha.json) para não pagar de novo.
O texto falado é o do roteiro passado por preparar() (fala.py): números por extenso, símbolos e pronúncia.
"""
import json
import pathlib
import re
import sys

import requests

import eleven
from fala import preparar

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FPS = 30  # src/tema.ts
ENTRADA, INTERVALO, SAIDA, T = 8, 3, 17, 12  # src/linhaDoTempo.ts
PARADO_MAX = 5.0  # segundos de fala sem bloco novo
CHAVES = ('em', 'forteEm', 'contarEm')


def alinhar_wav(wav: pathlib.Path, texto: str) -> list[float]:
    """Início (s) de cada caractere de `texto` no WAV. Cache ao lado do WAV."""
    cache = wav.with_suffix('.alinha.json')
    if cache.exists():
        c = json.loads(cache.read_text(encoding='utf-8'))
        if c['texto'] == texto and c['tamanho'] == wav.stat().st_size:
            return c['inicios']
    with wav.open('rb') as f:
        r = requests.post(f'{eleven.API}/forced-alignment', headers={'xi-api-key': eleven.chave()},
                          files={'file': (wav.name, f, 'audio/wav')}, data={'text': texto}, timeout=180)
    if r.status_code != 200:
        sys.exit(f'ElevenLabs {r.status_code} em {wav.name}: {r.text[:300]}')
    inicios = inicios_por_caractere(texto, r.json())
    cache.write_text(json.dumps({'texto': texto, 'tamanho': wav.stat().st_size, 'inicios': inicios}, ensure_ascii=False), encoding='utf-8')
    return inicios


def inicios_por_caractere(texto: str, resp: dict) -> list[float]:
    chars = resp.get('characters') or []
    if len(chars) == len(texto):
        return [round(c['start'], 3) for c in chars]
    # A API pode ter normalizado espaços: casa as palavras devolvidas no texto, em ordem.
    inicios = [0.0] * len(texto)
    pos, ultimo = 0, 0.0
    for w in resp['words']:
        if not w['text'].strip():
            continue
        k = texto.find(w['text'].strip(), pos)
        if k < 0:
            continue
        for j in range(pos, k + len(w['text'].strip())):
            inicios[j] = w['start'] if j >= k else ultimo
        pos, ultimo = k + len(w['text'].strip()), w['start']
    for j in range(pos, len(texto)):
        inicios[j] = ultimo
    return inicios


MARCA = '⁣'  # caractere invisível que marca, no texto escrito, onde o `em` começa


def achar(escrito: str, falado: str, em: str, pron: dict) -> int:
    """Posição, no texto falado, de onde começa `em` (escrito como na tela). -1 se não achar."""
    i = escrito.find(em)
    if i < 0:
        return -1
    # Marca o começo do `em` e prepara o texto inteiro: a marca sai na posição falada exata.
    com = preparar(escrito[:i] + MARCA + escrito[i:], pron)
    if com.replace(MARCA, '') == falado:
        return com.index(MARCA)
    # A marca quebrou uma troca de pronúncia que abraça o `em`: proporção dentro do trecho trocado.
    for chave in sorted(pron, key=len, reverse=True):
        for m in re.finditer(re.escape(chave), escrito):
            if m.start() < i < m.end():
                ini = achar(escrito, falado, chave, pron) if m.start() == escrito.find(chave) else -1
                if ini < 0:
                    return -1
                return ini + dentro(chave, preparar(chave, pron), i - m.start(), em, pron)
    # Número antes de substantivo feminino ("2 horas" vira "duas horas"): a marca separou os dois.
    seguinte = re.match(r'\s*\S+', escrito[i + len(em):])
    perto = len(preparar(escrito[:i] + '¤', pron).rstrip('¤').rstrip()) if i else 0
    for c in [preparar(em, pron)] + ([preparar(em + seguinte[0], pron)] if seguinte else []):
        achadas = [m.start() for m in re.finditer(re.escape(c), falado, re.I) if abs(m.start() - perto) <= 25]
        if achadas:
            return min(achadas, key=lambda k: abs(k - perto))
    return -1


def dentro(chave: str, dito: str, k: int, em: str, pron: dict) -> int:
    """Posição em `dito` (a pronúncia de `chave`) do que começa em chave[k].

    Vai por trechos entre vírgulas, dois-pontos e pontos (as listas de siglas mantêm a contagem), e dentro do trecho
    procura o próprio `em` falado, depois casa palavra a palavra e, por último, usa a proporção."""
    cortes = lambda t: [0] + [m.end() for m in re.finditer(r'[,:.;](?:\s+|$)', t)]
    ck, cd = cortes(chave), cortes(dito)
    n = max(j for j, c in enumerate(ck) if c <= k)
    if n >= len(cd):
        n, ck, cd = 0, [0], [0]
    fim_k = ck[n + 1] if n + 1 < len(ck) else len(chave)
    fim_d = cd[n + 1] if n + 1 < len(cd) else len(dito)
    tk, td = chave[ck[n]:fim_k], dito[cd[n]:fim_d]
    rel = k - ck[n]
    achou = re.search(r'(?<!\w)' + re.escape(preparar(em, pron)) + r'(?!\w)', td, re.I)
    if achou:
        return cd[n] + achou.start()
    antes, ditas = tk[:rel].split(), list(re.finditer(r'\S+', td))
    if len(tk.split()) == len(ditas) and len(antes) < len(ditas):
        return cd[n] + ditas[len(antes)].start()
    pos = round(rel / max(1, len(tk)) * len(td))  # shortcut: proporção dentro do trecho; ajuste o `em` se cair longe
    return cd[n] + td.rfind(' ', 0, pos + 1) + 1


def ancoras(cena: dict) -> list[tuple[int, str]]:
    """(fala, em) de todo `em` de texto da cena, resolvido como em modelo.tsx (quando)."""
    if cena.get('tipo') == 'resumo':  # cada linha do resumo é dita na 1ª fala ("Resumindo: linha. linha.")
        return [(0, l.rstrip('.?!')) for l in cena['linhas']]
    achadas = []
    for b in cena.get('blocos', []):
        for item in [b, *[x for x in b.get('itens', []) if isinstance(x, dict)]]:
            base = b if item is not b else {}
            for chave in CHAVES:
                em = item.get(chave)
                if chave == 'em' and em is None and 'fala' not in item:
                    em = base.get('em')
                if not isinstance(em, str):
                    continue
                fala = item.get(chave.replace('Em', 'Fala')) if chave != 'em' else None
                if fala is None:
                    fala = item.get('fala', base.get('fala', 0))
                achadas.append((fala, em))
    return achadas


def alinhar(slug: str) -> None:
    roteiro = json.loads((RAIZ / 'roteiros' / f'{slug}.json').read_text(encoding='utf-8'))
    destino = RAIZ / 'src' / 'videoaula' / 'narracao' / f'{slug}.json'
    narr = json.loads(destino.read_text(encoding='utf-8'))
    pron = roteiro.get('pronuncia') or {}
    erros = []
    for nome, textos in roteiro['falas'].items():
        pedidas = ancoras(roteiro['cenas'].get(nome, {}))
        for i, escrito in enumerate(textos):
            fala = narr[nome][i]
            assert fala['texto'] == escrito, f'{slug}/{nome}:{i + 1}: narração velha, rode narracao.py --so {nome}:{i + 1}'
            ems = sorted({em for f, em in pedidas if f == i})
            fala.pop('marcas', None)
            if not ems:
                continue
            falado = preparar(escrito, pron)
            inicios = alinhar_wav(RAIZ / 'public' / fala['arquivo'], falado)
            marcas = {}
            for em in ems:
                k = achar(escrito, falado, em, pron)
                if k < 0:
                    erros.append(f'{slug}/{nome} fala {i}: "{em}" não está na voz: {falado}')
                else:
                    marcas[em] = inicios[k]
            fala['marcas'] = marcas
    if erros:
        sys.exit('\n'.join(erros))
    destino.write_text(json.dumps(narr, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'{slug}: alinhado')


def entradas(cena: dict, falas: list[dict]) -> list[float]:
    """Quadros (dentro da cena) em que algo novo entra, com as marcas, como modelo.tsx."""
    def quando(fala: int, em) -> float:
        f = falas[fala]
        if isinstance(em, str):
            if em not in f.get('marcas', {}):
                raise KeyError(em)
            return f['ini'] + round(f['marcas'][em] * FPS) - 5
        return f['ini'] + (em or 0) * (f['fim'] - f['ini'])

    if cena.get('tipo') == 'resumo':
        n = len(cena['linhas'])
        linhas = [quando(0, l.rstrip('.?!')) if l.rstrip('.?!') in falas[0]['marcas'] else falas[0]['ini'] + 12 + k / n * (falas[0]['fim'] - falas[0]['ini'])
                  for k, l in enumerate(cena['linhas'])]
        return [falas[0]['ini']] + linhas + [falas[1]['ini']]
    q = []
    for b in cena['blocos']:
        bf = b.get('fala', 0)
        itens = [x for x in b.get('itens', []) if isinstance(x, dict)]
        if not itens:
            q.append(quando(bf, b.get('em')))
        for k, c in enumerate(itens):
            if 'fala' in c:
                q.append(quando(c['fala'], c.get('em')))
            else:
                em = c.get('em', b.get('em'))
                q.append(quando(bf, em) + (k * 8 if 'em' not in c else 0))
        for chave in ('forteEm', 'contarEm'):
            if chave in b:
                q.append(quando(b.get(chave.replace('Em', 'Fala'), bf), b[chave]))
    return q


def parado(entr: list[float], falas: list[dict]) -> float:
    """Maior tempo de fala (s) entre duas entradas seguidas."""
    marcos = sorted(entr) + [falas[-1]['fim']]
    pior = 0.0
    for a, b in zip(marcos, marcos[1:]):
        fala = sum(max(0, min(b, f['fim']) - max(a, f['ini'])) for f in falas)
        pior = max(pior, fala / FPS)
    return pior


def conferir(slug: str) -> list[str]:
    roteiro = json.loads((RAIZ / 'roteiros' / f'{slug}.json').read_text(encoding='utf-8'))
    narr = json.loads((RAIZ / 'src' / 'videoaula' / 'narracao' / f'{slug}.json').read_text(encoding='utf-8'))
    problemas = []
    for nome in roteiro['falas']:
        f, falas = ENTRADA, []
        for c in narr[nome]:
            q = -(-c['segundos'] * FPS // 1)
            falas.append({'ini': f, 'fim': f + q, 'marcas': c.get('marcas', {})})
            f += q + INTERVALO
        try:
            p = parado(entradas(roteiro['cenas'][nome], falas), falas)
        except KeyError as e:
            problemas.append(f'{slug}/{nome}: âncora {e} sem marca (rode alinha.py {slug})')
            continue
        if p > PARADO_MAX:
            problemas.append(f'{slug}/{nome}: {p:.1f} s de fala sem animação nova')
    return problemas


def teste() -> None:
    pron = {'RR': 'erre erre'}
    esc = 'São 45 de 180: 45 ÷ 180, ou seja, 25%. Veja RR em carro.'
    fal = preparar(esc, pron)
    assert fal[achar(esc, fal, '45 ÷ 180', pron):].startswith('quarenta e cinco dividido por cento e oitenta'), fal
    assert fal[achar(esc, fal, '25%', pron):].startswith('vinte e cinco por cento')
    assert fal[achar(esc, fal, 'carro', pron):].startswith('carro')
    assert achar(esc, fal, 'inexistente', pron) == -1
    esc2 = 'Foram 2 horas: 2 horas e meia.'
    fal2 = preparar(esc2)
    assert fal2[achar(esc2, fal2, '2', {}):].startswith('duas horas: duas'), fal2[achar(esc2, fal2, '2', {}):]
    chars = [{'text': ch, 'start': k / 10, 'end': k / 10} for k, ch in enumerate('ab cd')]
    assert inicios_por_caractere('ab cd', {'characters': chars})[3] == 0.3
    assert inicios_por_caractere('ab  cd', {'characters': [], 'words': [{'text': 'ab', 'start': 0.1}, {'text': 'cd', 'start': 0.9}]})[4] == 0.9
    falas = [{'ini': 8, 'fim': 8 + 10 * FPS, 'marcas': {}}]
    assert parado([8], falas) == 10.0
    assert parado([8, 8 + 5 * FPS], falas) == 5.0
    cena = {'blocos': [{'tipo': 'rotulo'}, {'tipo': 'cartoes', 'itens': [{'titulo': 'x', 'em': 'b'}, {'titulo': 'y'}]}]}
    assert ancoras(cena) == [(0, 'b')]
    pron = {'em A, E ou O': 'em a, é ou ó'}
    esc = 'Termina em A, E ou O: sofá.'
    fal = preparar(esc, pron)
    assert fal[achar(esc, fal, 'E ou O', pron):].startswith('é ou ó'), fal
    pron = {'CH, LH, QU e GU antes de E, SC e as vogais: am.': 'cê agá, ele agá, quê u e gê u antes de é, esse cê e as vogais.'}
    esc = 'CH, LH, QU e GU antes de E, SC e as vogais: am.'
    fal = preparar(esc, pron)
    for em, dito in [('QU', 'quê u e'), ('LH', 'ele agá'), ('SC', 'esse cê'), ('as vogais', 'as vogais')]:
        assert fal[achar(esc, fal, em, pron):].startswith(dito), (em, fal[achar(esc, fal, em, pron):])
    print('ok')


if __name__ == '__main__':
    args = sys.argv[1:]
    if args == ['--teste']:
        teste()
    elif args[:1] == ['--conferir']:
        todos = [p for s in args[1:] for p in conferir(s)]
        print('\n'.join(todos) or 'sincronia ok')
        sys.exit(1 if todos else 0)
    else:
        for s in args:
            alinhar(s)
