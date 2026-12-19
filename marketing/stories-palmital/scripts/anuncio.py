"""Anúncios curtos dos concursos (plano de 19/12) e o vídeo da Mega da Virada, a partir de dados/concursos-campanha.json.

    python scripts/anuncio.py <slug|todos> <tipo> [roteiro|voz|previa|render|tudo]
    python scripts/anuncio.py base-mega          # voz das 3 falas da Mega que são iguais em todos os concursos
    python scripts/anuncio.py pastas             # LEGENDAS.txt de cada concurso e o LEIA-ME.txt da raiz

tipos: mega (5-mega.mp4). A entrega vai para ~/Downloads/Campanhas Concursos/Onda N/<Cidade-UF> (<órgão>)/.
Voz do Paulo mais rápida e com mais energia; regra de copy só na tela da oferta; nada de "grátis" para o curso.
"""
import datetime
import json
import os
import pathlib
import shutil
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import molde  # noqa: E402
from molde import RAIZ, cargo_falado, dm, py, separa, sh  # noqa: E402

ENTREGA = pathlib.Path.home() / 'Downloads' / 'Campanhas Concursos'
VOZ = dict(molde.VOZ, ajustes={**molde.VOZ['ajustes'], 'speed': 1.2, 'style': 0.45, 'stability': 0.45})
ARQUIVO = {'mega': '5-mega'}
BASE_MEGA = {  # igual para todos os concursos: gera uma vez só (concursos/_mega/base)
    'gancho': ['A Mega da Virada vai pagar mais de um bilhão.'],
    'chance': ['Mas a chance é de uma em cinquenta milhões.'],
    'virada': ['Concurso não é sorteio.'],
}


def onda(d: dict) -> int:
    p = d['prova']
    return 1 if p <= '2027-01-17' else 2 if p <= '2027-01-31' else 3 if p <= '2027-02-21' else 4


def curto(d: dict) -> str:
    o = d['orgao']
    nome = 'IMA-SC' if o.startswith('Instituto') else 'FURB' if o.startswith('Universidade') else o.split(' de ')[0]
    return f"{nome}, PS" if d['tipo'] == 'processo seletivo' else nome


def pasta(d: dict) -> pathlib.Path:
    return ENTREGA / f'Onda {onda(d)}' / f"{d['cidade']}-{d['uf']} ({curto(d)})"


def link(d: dict) -> str:
    return f"https://www.fuseaprova.com.br/cadastro?concurso={d['slug']}"


def escolhido(d: dict) -> dict | None:
    """Cargo do gancho: o mais bem pago de nível médio/técnico/fundamental (se pagar ao menos R$ 2.500); senão o mais bem pago."""
    com = [c for c in d['destaques'] if c['salario']]
    if not com:
        return None
    base = [c for c in com if 'superior' not in c['escolaridade'].lower()]
    c = max(base, key=lambda c: c['salario']) if base and max(c['salario'] for c in base) >= 2500 else max(com, key=lambda c: c['salario'])
    nome = cargo_falado(c['nome']).replace('“', '').replace('”', '').strip()
    return {'nome': nome, 'valor': c['salario'], 'nivel': c['escolaridade']}


def reais_falado(v: float) -> str:
    """Fala curta: de R$ 3 mil para cima, só os milhares ('mais de cinco mil reais'); abaixo, as centenas."""
    if v < 3000:
        return molde.salario(v)
    mil = int(v // 1000)
    falado = f"{'' if mil * 1000 == v else 'mais de '}{molde.por_extenso(mil)} mil reais"
    return f"{{{{R$ {v:,.2f}|{falado}}}}}".replace(',', 'X').replace('.', ',').replace('X', '.')


def falas(d: dict, tipo: str) -> dict[str, list[str]]:
    oferta = f"Curso preparatório pra você passar no {d['alvo']}."
    if tipo == 'mega':
        e = escolhido(d)
        vida = (f"{e['nome']} ganha {reais_falado(e['valor'])}, perto de quem você ama." if e
                else 'Salário todo mês, perto de quem você ama.')
        return {'vida': [vida], 'oferta': [oferta]}
    raise ValueError(tipo)


# ---- anúncios de 12 s: cada fala é um clipe; o que é igual entre concursos é gravado uma vez (economia de cota) --------
ARQUIVO.update({'1': '1-salario', '2': '2-questao', '3': '3-prazo', '4': '4-oferta', 'grupo': '6-grupo'})
QUESTOES = RAIZ / 'dados' / 'questoes-anuncio.json'
BANCA_FALADA = {'FAFIPA': 'Fafípa', 'FURB': 'Fúrbi', 'AMEOSC': 'Ameósqui', 'Legalle': 'Legále', 'Selecon': 'Selecón', 'EDUCA': 'Edúca',
                'Actio': 'Áctio', 'GL Consultoria': 'gê éle Consultoria', 'UniFil': 'Unifíl', 'Consesp': 'Consésp', 'Univali': 'Univáli',
                'Fepese': 'Fepése', 'IBGP': 'i bê gê pê', 'Cotec-Fadenor': 'Cotéc Fadenôr', 'AOCP': 'a ó cê pê', 'Consulpam': 'Consulpã',
                'Consulplan': 'Consulplã', 'Objetiva': 'Objetiva', 'Univida': 'Univida'}


def questao(d: dict) -> dict:
    return json.loads(QUESTOES.read_text(encoding='utf-8'))[d['slug']]


def chave(s: str) -> str:
    return molde.sem_acento(s).replace(' ', '-')


def data(iso: str) -> str:
    return f'{{{{{dm(iso)}|{molde.dia(iso)}}}}}'


R197 = '{{R$ 197|Cento e noventa e sete reais}}'


def nivel_falado(n: str) -> str:
    n = n.lower()
    return 'ensino médio' if 'médio' in n else 'ensino técnico' if 'técnico' in n else 'ensino fundamental' if 'fundamental' in n else 'ensino superior'


def clipes(d: dict, tipo: str) -> dict[str, list[tuple[str, str, str | None]]]:
    """cena -> [(id do clipe, cena no clipe, texto)]; texto None = clipe que já existe (ex.: a frase da oferta da Mega)."""
    s = d['slug']
    meu = lambda k, t: (f'concursos/{s}/c-{k}', 'fala', t)  # noqa: E731
    comum = lambda k, t: (f'concursos/_comum/{k}', 'fala', t)  # noqa: E731
    ate = d['r197_ate']
    oferta = comum(f'oferta-{ate}', f'{R197}, só até {data(ate)}.')
    if tipo == '1':
        e = escolhido(d)
        gancho = (f"{reais_falado(e['valor'])[:-2].replace('|mais de', '|Mais de').replace('|', '|', 1)}}}}} por mês, com {nivel_falado(e['nivel'])}." if e
                  else 'Salário todo mês, com estabilidade.')
        cargo = f"{e['nome']}, na {d['orgao']}." if e else f"No {d['alvo']}."
        return {'gancho': [meu('salario', gancho)], 'cargo': [meu('cargo', cargo)],
                'app': [comum('trilha-cargo', 'E o app já monta a trilha do seu cargo.')], 'oferta': [oferta]}
    if tipo == '2':
        q = questao(d)
        b = q['banca']
        total = q['questoes_banca']
        mais = (comum(f"total-{chave(b)}", f"São {{{{mais de {total // 1000} mil|mais de {molde.por_extenso(total // 1000)} mil}}}} questões da {{{{{b}|{BANCA_FALADA[b]}}}}} no app.")
                if total >= 1000 else comum('total-poucas', 'Questões da banca e simulados, no app.'))
        return {'gancho': [comum(f"pergunta-{chave(b)}", f"Você acertaria esta questão da {{{{{b}|{BANCA_FALADA[b]}}}}}?")],
                'resposta': [comum(f"letra-{q['gabarito']}", f"Resposta certa: letra {q['gabarito']}.")], 'oferta': [mais]}
    if tipo == '3':
        if d['fala_inscricoes']:
            fim = d['inscricoes']['fim']
            gancho = comum(f'inscricoes-{fim}', f'Inscrições até {data(fim)}. Você já se inscreveu?')
        else:
            n = dias_ate_prova(d)
            gancho = comum(f'faltam-{n}', f"Faltam {{{{{n} dias|{molde.por_extenso(n)} dias}}}} pra prova. Já está estudando?")
        vagas = (f"São {molde.num(d['vagas'], 'vaga', 'vagas', True)} em {molde.num(d['cargos'], 'cargo', 'cargos')}." if d['vagas']
                 else f"São {molde.num(d['cargos'], 'cargo', 'cargos')}, com cadastro reserva.")
        if d['vagas'] == 1 or (not d['vagas'] and d['cargos'] == 1):
            vagas = 'É' + vagas[3:]
        return {'gancho': [gancho], 'vagas': [meu('vagas', vagas)], 'agora': [comum('comeca-agora', 'Quem começa agora chega pronto.')],
                'oferta': [oferta]}
    if tipo == '4':
        return {'gancho': [comum(f'preco-{ate}', f"{R197} só até {data(ate)}. Depois, {{{{R$ 297|duzentos e noventa e sete}}}}.")],
                'curso': [(f'concursos/{s}/mega', 'oferta', None)],
                'parcelas': [comum('parcelas-curto', 'Em até {{6x|seis vezes}} no cartão.')]}
    if tipo == 'grupo':
        o = d['orgao']
        onde = d['cidade'] if o.endswith(d['cidade']) else ('do IMA' if o.startswith('Instituto') else 'da FURB')
        prova = f'pra prova de {onde}' if not onde.startswith('d') else f'pra prova {onde}'
        return {'gancho': [meu('grupo', f'Uma questão por dia {prova}, grátis no WhatsApp.')],
                'enquete': [comum('grupo-enquete', 'No grupo de estudos, a questão chega em enquete.')],
                'horarios': [comum('grupo-horarios', 'Todo dia {{às 8h|às oito}}, a questão. {{Às 20h|Às vinte}}, a resposta comentada.')],
                'botao': [comum('grupo-botao', 'Toque no botão e entre no grupo.')]}
    raise ValueError(tipo)


def tem_clipe(cid: str) -> bool:
    return (RAIZ / 'src' / cid / 'legendas.json').exists()


def voz_clipes(d: dict, tipo: str) -> int:
    """Grava os clipes que faltam; devolve os caracteres gastos (aprox.)."""
    gasto = 0
    for cena in clipes(d, tipo).values():
        for cid, nome, texto in cena:
            if texto is None or tem_clipe(cid):
                continue
            grava_roteiro(cid, {nome: [texto]}, d.get('pronuncia', {}) if '/_comum/' not in cid else {}, cid)
            dono = cid.split('/')[1]
            molde.voz({'slug': dono, 'orgao': d['orgao'] if dono != '_comum' else 'x de ninguém'}, cid.split('/', 2)[2])
            gasto += len(separa(texto)[0])
    return gasto


def chars_faltando(d: dict, tipo: str) -> int:
    return sum(len(separa(t)[0]) for c in clipes(d, tipo).values() for cid, _, t in c if t and not tem_clipe(cid))


def props_clipes(d: dict, tipo: str) -> dict:
    nar, leg = {}, {}
    for cena, refs in clipes(d, tipo).items():
        nar[cena] = []
        for cid, nome, _ in refs:
            n, l = carrega(cid)
            nar[cena] += n[nome]
            leg.update({k: v for k, v in l.items() if any(f['arquivo'] == k for f in n[nome])})
    extra = {'questao': questao(d)} if tipo in ('2', 'grupo') else {}
    return {'tipo': tipo, 'dados': {**d, 'escolhido': escolhido(d), **extra}, 'narracao': nar, 'legendas': leg}


def vid(d: dict, tipo: str) -> str:
    return molde.vid(d['slug'], tipo)


def grava_roteiro(v: str, fs: dict, pron: dict, titulo: str) -> None:
    rot = dict(VOZ, titulo=titulo, pronuncia={'Fuse': 'Fúzi', 'Aprova': 'Apróva', **pron},
               falas={c: [separa(t)[0] for t in ts] for c, ts in fs.items()},
               legendas={c: [separa(t)[1] for t in ts] for c, ts in fs.items()})
    arq = RAIZ / 'roteiros' / f'{v}.json'
    arq.parent.mkdir(parents=True, exist_ok=True)
    anterior = json.loads(arq.read_text(encoding='utf-8')) if arq.exists() else {}
    if anterior.get('falas') == rot['falas'] and anterior.get('pronuncia') == rot['pronuncia']:
        rot['sementes'] = anterior.get('sementes', {})
    arq.write_text(json.dumps(rot, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def roteiro(d: dict, tipo: str) -> None:
    grava_roteiro(vid(d, tipo), falas(d, tipo), d.get('pronuncia', {}), f"{d['slug']} · {tipo}")


def voz(d: dict, tipo: str) -> None:
    molde.voz(d, tipo)  # narracao.py -> nome_certo.py -> palavras.py -> STT da cidade -> legendas.json


def base_mega() -> None:
    grava_roteiro('concursos/_mega/base', BASE_MEGA, {}, 'Mega da Virada · falas comuns')
    molde.voz({'slug': '_mega', 'orgao': 'sem cidade de ninguém'}, 'base')


def carrega(v: str) -> tuple[dict, dict]:
    s = RAIZ / 'src' / v
    return json.loads((s / 'narracao.json').read_text(encoding='utf-8')), json.loads((s / 'legendas.json').read_text(encoding='utf-8'))


def props(d: dict, tipo: str) -> pathlib.Path:
    if tipo == 'mega':
        nar, leg = carrega(vid(d, tipo))
        bn, bl = carrega('concursos/_mega/base')
        p = {'tipo': tipo, 'dados': {**d, 'escolhido': escolhido(d)}, 'narracao': {**bn, **nar}, 'legendas': {**bl, **leg}}
    else:
        p = props_clipes(d, tipo)
    arq = RAIZ / 'tmp' / 'props' / f"{d['slug']}-{tipo}.json"
    arq.parent.mkdir(parents=True, exist_ok=True)
    arq.write_text(json.dumps(p, ensure_ascii=False), encoding='utf-8')
    am = RAIZ / 'src' / 'concursos' / 'amostra.gerado.json'
    a = json.loads(am.read_text(encoding='utf-8')) if am.exists() else {}
    a['anuncio'] = p
    am.write_text(json.dumps(a, ensure_ascii=False), encoding='utf-8')
    return arq


def liga(v: str) -> None:
    dst = molde.BUNDLE / 'public' / 'audio' / v
    if dst.exists():
        shutil.rmtree(dst)
    dst.mkdir(parents=True)
    for f in (RAIZ / 'public' / 'audio' / v).glob('*.wav'):
        os.link(f, dst / f.name)


BUNDLE12 = RAIZ / 'tmp' / 'bundle-anuncio'


def bundle12() -> None:
    """Bundle próprio dos anúncios (o da Mega segue renderizando); o public dele vira hard link para economizar disco."""
    molde.BUNDLE = BUNDLE12
    molde.bundle()
    shutil.rmtree(BUNDLE12 / 'public')
    sh(f'cp -al tmp/public-slim-molde {(BUNDLE12 / "public").relative_to(RAIZ).as_posix()}')


def render(d: dict, tipo: str, previa: bool) -> pathlib.Path:
    if tipo != 'mega':
        molde.BUNDLE = BUNDLE12
        if not BUNDLE12.exists():
            bundle12()
    if not molde.BUNDLE.exists():
        molde.bundle()
    if tipo == 'mega':
        liga(vid(d, tipo))
        liga('concursos/_mega/base')
    else:
        for c in clipes(d, tipo).values():
            for cid, _, _ in c:
                liga(cid)
    trilha = molde.BUNDLE / 'public' / 'audio' / 'concursos' / '_trilha' / 'mega.wav'
    if tipo == 'mega' and not trilha.exists():
        os.link(RAIZ / 'public' / 'audio' / 'concursos' / '_trilha' / 'mega.wav', trilha)
    p = props(d, tipo).relative_to(RAIZ).as_posix()
    b = molde.BUNDLE.relative_to(RAIZ).as_posix()
    if previa:
        bruto = RAIZ / 'tmp' / 'previa' / f"{d['slug']}-{tipo}.mp4"
        bruto.parent.mkdir(exist_ok=True)
        sh(f'npx remotion render {b} anuncio {bruto.relative_to(RAIZ).as_posix()} --props={p} --scale=0.4 --crf=30 --log=error --gl=angle')
        img = RAIZ / 'out' / 'concursos' / d['slug'] / f'previa-{tipo}.png'
        img.parent.mkdir(parents=True, exist_ok=True)
        sh(f'ffmpeg -loglevel error -y -i {bruto.relative_to(RAIZ).as_posix()} -vf "fps=3,scale=216:-1,tile=10x7" -frames:v 1 -update 1 {img.relative_to(RAIZ).as_posix()}')
        return img
    bruto = RAIZ / 'tmp' / 'anuncio' / f"{d['slug']}-{tipo}.bruto.mp4"
    bruto.parent.mkdir(parents=True, exist_ok=True)
    rel = bruto.relative_to(RAIZ).as_posix()
    sh(f'npx remotion render {b} anuncio {rel} --props={p} --codec=h264 --crf={18 if tipo == "mega" else 23} --log=error --gl=angle')
    py('scripts/master.py', rel)
    final = pasta(d) / f'{ARQUIVO[tipo]}.mp4'
    final.parent.mkdir(parents=True, exist_ok=True)
    shutil.move(str(bruto.with_name(bruto.name.replace('.bruto.mp4', '.bruto-final.mp4'))), final)
    bruto.unlink()
    legendas_txt(d)
    andamento(json.loads(molde.DADOS.read_text(encoding='utf-8')))
    return final


# ---- legendas prontas e LEIA-ME ---------------------------------------------------------------------------
def dias_ate_prova(d: dict) -> int:
    return (datetime.date.fromisoformat(d['prova']) - datetime.date.fromisoformat(d['anuncios'][0])).days


def legendas_txt(d: dict) -> None:
    curso = f"Curso preparatório pra você passar no {d['alvo']}"
    preco = f"R$ 197 só até {dm(d['r197_ate'])} (em até 6x de R$ 32,83). Depois, R$ 297."
    fim = ['', f'Garanta o seu acesso: {link(d)}', '', 'Curso preparatório independente, sem vínculo com o órgão nem com a banca.']
    e = escolhido(d)
    sal = f"R$ {e['valor']:,.2f}".replace(',', 'X').replace('.', ',').replace('X', '.') if e else ''
    prazo = (f"Inscrições do {d['alvo']} até {dm(d['inscricoes']['fim'])}. Você já se inscreveu?" if d['fala_inscricoes']
             else f"Faltam {dias_ate_prova(d)} dias para a prova do {d['alvo']} ({dm(d['prova'])}). Já está estudando?")
    blocos = {
        '1-salario': [f"{sal} por mês: {e['nome']} no {d['alvo']}." if e else f"Salário todo mês no {d['alvo']}.", '', f'{curso}.', preco],
        '2-questao': [f"Você acertaria esta questão da {d['banca']}, a banca da prova de {d['cidade']}?", '',
                      (f"{curso}: mais de {questao(d)['questoes_banca'] // 1000} mil questões da {d['banca']}, simulados e a trilha do seu cargo."
                       if questao(d)['questoes_banca'] >= 1000 else f'{curso}: questões da banca, simulados e a trilha do seu cargo.'), preco],
        '3-prazo': [prazo, f"{d['vagas']} vagas em {d['cargos']} cargos." if d['vagas'] else f"{d['cargos']} cargos, com cadastro reserva.", '',
                    f'{curso}. Quem começa agora chega pronto.', preco],
        '4-oferta': [f"R$ 197 só até {dm(d['r197_ate'])}. Depois, R$ 297.", '', f'{curso}: questões da banca, simulado e trilha do cargo.',
                     'Em até 6x de R$ 32,83 no cartão ou à vista no Pix.'],
        '5-mega': ['A Mega da Virada paga mais de R$ 1 bilhão, mas a chance é de 1 em 50 milhões. Concurso não é sorteio.', '',
                   (f"{e['nome']}: {sal} por mês, perto de quem você ama." if e else 'Salário todo mês, perto de quem você ama.'),
                   f'{curso}.', preco],
        '6-grupo': [f"Uma questão por dia pra prova de {d['cidade']}, grátis no WhatsApp.", '',
                    'Todo dia às 8h a questão da banca, às 20h a resposta comentada.', f"Grupo de estudos do {d['alvo']}.", '',
                    'Entre no grupo: <LINK DO GRUPO>'],
    }
    linhas = [f"LEGENDAS · {d['selo']}", f"Prova: {dm(d['prova'])} · anúncios de {dm(d['anuncios'][0])} a {dm(d['anuncios'][1])} · "
              f"R$ 197 até {dm(d['r197_ate'])}", f"Link do anúncio: {link(d)}", '']
    for nome, corpo in blocos.items():
        if nome == '5-mega':
            linhas.append('(5-mega: só serve até 31/12, dia do sorteio)')
        linhas += [f'===== {nome}.mp4 =====', *corpo, *(fim if nome != '6-grupo' else []), '']
    pasta(d).mkdir(parents=True, exist_ok=True)
    (pasta(d) / 'LEGENDAS.txt').write_text('\n'.join(linhas), encoding='utf-8')


def leia_me(dados: list[dict]) -> None:
    nomes = {1: 'provas até 17/01', 2: 'provas de 18 a 31/01', 3: 'provas de 01 a 21/02', 4: 'provas depois de 21/02'}
    linhas = ['CAMPANHAS DOS CONCURSOS · anúncios de 12 s', '',
              'Cada pasta: 1-salario, 2-questao, 3-prazo, 4-oferta, 5-mega (só até 31/12), 6-grupo (convite do grupo) e LEGENDAS.txt.',
              'Link dos anúncios: https://www.fuseaprova.com.br/cadastro?concurso=<slug> (já escrito em cada LEGENDAS.txt).', '']
    for n in range(1, 5):
        linhas.append(f'ONDA {n} ({nomes[n]})')
        for d in sorted((x for x in dados if onda(x) == n), key=lambda x: (x['prova'], x['slug'])):
            linhas.append(f"  {dm(d['prova'])}  {pasta(d).name}  · anúncios a partir de {dm(d['anuncios'][0])}")
        linhas.append('')
    ENTREGA.mkdir(parents=True, exist_ok=True)
    (ENTREGA / 'LEIA-ME.txt').write_text('\n'.join(linhas), encoding='utf-8')


def andamento(dados: list[dict]) -> None:
    """out/concursos/ANDAMENTO.md: o que já está pronto em cada pasta de entrega (para retomar se a sessão cair)."""
    nomes = ['1-salario', '2-questao', '3-prazo', '4-oferta', '5-mega', '6-grupo']
    linhas = ['# Andamento dos anúncios dos concursos (plano de 19/12)', '',
              f'Atualizado em {datetime.datetime.now():%d/%m %H:%M}. Entrega em ~/Downloads/Campanhas Concursos/Onda N/.', '',
              '| Onda | Prova | Concurso | ' + ' | '.join(nomes) + ' |', '|' + '---|' * (3 + len(nomes))]
    feitos = 0
    for d in ordem(dados):
        ok = [(pasta(d) / f'{n}.mp4').exists() for n in nomes]
        feitos += sum(ok)
        linhas.append(f"| {onda(d)} | {dm(d['prova'])} | {pasta(d).name} | " + ' | '.join('ok' if o else '-' for o in ok) + ' |')
    linhas[2] += f' Prontos: {feitos} de {len(dados) * len(nomes)}.'
    (RAIZ / 'out' / 'concursos' / 'ANDAMENTO.md').write_text('\n'.join(linhas) + '\n', encoding='utf-8')


def ordem(dados: list[dict]) -> list[dict]:
    return sorted(dados, key=lambda x: (x['prova'], x['slug']))


if __name__ == '__main__':
    assert onda({'prova': '2027-01-17'}) == 1 and onda({'prova': '2027-01-18'}) == 2 and onda({'prova': '2027-02-22'}) == 4
    assert escolhido({'destaques': [{'nome': 'Médico', 'salario': 9000, 'escolaridade': 'Ensino superior'},
                                    {'nome': 'Motorista (CNH D)', 'salario': 3000, 'escolaridade': 'Ensino fundamental'}]})['nome'] == 'Motorista'
    assert escolhido({'destaques': [{'nome': 'Médico', 'salario': 9000, 'escolaridade': 'Ensino superior'},
                                    {'nome': 'Gari', 'salario': 1621, 'escolaridade': 'Ensino fundamental'}]})['nome'] == 'Médico'
    dados = json.loads(molde.DADOS.read_text(encoding='utf-8'))
    if sys.argv[1] == 'base-mega':
        base_mega()
        sys.exit()
    if sys.argv[1] == 'bundle12':
        bundle12()
        sys.exit()
    if sys.argv[1] == 'andamento':
        andamento(dados)
        sys.exit()
    if sys.argv[1] == 'pastas':
        for d in dados:
            legendas_txt(d)
        leia_me(dados)
        sys.exit()
    alvos = ordem(dados) if sys.argv[1] == 'todos' else [next(x for x in dados if x['slug'] == sys.argv[1])]
    tipo = sys.argv[2]
    etapa = sys.argv[3] if len(sys.argv) > 3 else 'tudo'
    for d in alvos:
        print(f"== {d['slug']} {tipo} ({etapa})", flush=True)
        if tipo == 'mega' and etapa in ('roteiro', 'voz', 'tudo'):
            roteiro(d, tipo)
        if etapa in ('voz', 'tudo'):
            voz(d, tipo) if tipo == 'mega' else print(f'  {voz_clipes(d, tipo)} caracteres')
        if etapa == 'previa':
            print(render(d, tipo, True))
        if etapa in ('render', 'tudo'):
            print(render(d, tipo, False))
