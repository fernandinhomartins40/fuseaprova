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
import re
import shutil
import subprocess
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
    if os.environ.get('PILOTO'):  # ex.: PILOTO="PILOTO Sengés" entrega numa pasta à parte
        return ENTREGA / os.environ['PILOTO']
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
    return {'nome': nome, 'valor': c['salario'], 'nivel': c['escolaridade'], 'vagas': c.get('vagas')}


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
ARQUIVO.update({'1': '1-salario', '2': '2-questao', '3': '3-prazo', '4': '4-oferta', 'apresentador': '7-apresentador',
                'grupo-sala': '8-grupo-sala', 'grupo-paroquia': '6-grupo-paroquia'})  # dono 20/12: a paróquia é o vídeo do grupo; o 6-grupo antigo saiu
# 7-apresentador: abre com um clipe de apresentador gerado por IA (aprovado pelo dono), que entra como dado do concurso:
# {"<slug>": {"video": "<mp4 de origem, 9:16>", "texto": "<o que ele fala, palavra por palavra>"}}
APRESENTADORES = RAIZ / 'dados' / 'apresentadores.json'  # {slug: {tipo: {video, texto ({{tela|voz}}), destaques?, cargo_curto?}}}
CLIPE_IA = ('apresentador', 'grupo-sala', 'grupo-paroquia')  # tipos que abrem com um clipe gerado por IA


def clipe_ia(d: dict, tipo: str) -> dict:
    return json.loads(APRESENTADORES.read_text(encoding='utf-8'))[d['slug']][tipo]
QUESTOES = RAIZ / 'dados' / 'questoes-anuncio.json'
BANCA_FALADA = {'FAFIPA': 'Fafípa', 'FURB': 'Fúrbi', 'AMEOSC': 'Ameósqui', 'Legalle': 'Legále', 'Selecon': 'Selecón', 'EDUCA': 'Edúca',
                'Actio': 'Áctio', 'GL Consultoria': 'gê éle Consultoria', 'UniFil': 'Unifíl', 'Consesp': 'Consésp', 'Univali': 'Univáli',
                'Fepese': 'Fepése', 'IBGP': 'i bê gê pê', 'Cotec-Fadenor': 'Cotéc Fadenôr', 'AOCP': 'a ó cê pê', 'Consulpam': 'Consulpã',
                'Consulplan': 'Consulplã', 'Objetiva': 'Objetiva', 'Univida': 'Univida',
                'INDEPAC': 'Indepáqui', 'OMNI': 'Ômni', 'ABCP': 'a bê cê pê', 'INQC': 'i ene quê cê', 'IGECS': 'Igéquis',
                'Fucap': 'Fucápi', 'Inep Brasil': 'Inépi Brasil', 'SC Treinamentos': 'esse cê Treinamentos', 'FEPESE': 'Fepése'}


def questao(d: dict) -> dict:
    q = json.loads(QUESTOES.read_text(encoding='utf-8'))[d['slug']]
    # os termos da Quest só deixam mostrar a questão ao aluno, no app: em vídeo, só caderno público, fonte livre ou autoral
    if q.get('fonte') not in ('pci', 'caderno', 'autoral'):
        raise SystemExit(f"{d['slug']}: a questão do anúncio precisa de fonte pública ou autoral (dados/questoes-anuncio.json)")
    return q


def chave(s: str) -> str:
    return molde.sem_acento(s).replace(' ', '-')


def data(iso: str) -> str:
    return f'{{{{{dm(iso)}|{molde.dia(iso)}}}}}'


R197 = '{{R$ 197|Cento e noventa e sete reais}}'


def nivel_falado(n: str) -> str:
    n = n.lower()
    return 'ensino médio' if 'médio' in n else 'ensino técnico' if 'técnico' in n else 'ensino fundamental' if 'fundamental' in n else 'ensino superior'


# nome curto do cargo na fala e na tela do 1-salário
CARGO_CURTO = {'senges-pr-2026': 'Guarda Civil', 'sao-goncalo-rj-2026': 'Guarda Municipal', 'costa-rica-ms-2026': 'Guarda Civil'}


def clipes(d: dict, tipo: str) -> dict[str, list[tuple[str, str, str | None]]]:
    """cena -> [(id do clipe, cena no clipe, texto)]; texto None = clipe que já existe (ex.: a frase da oferta da Mega)."""
    s = d['slug']
    meu = lambda k, t: (f'concursos/{s}/c-{k}', 'fala', t)  # noqa: E731
    comum = lambda k, t: (f'concursos/_comum/{k}', 'fala', t)  # noqa: E731
    ate = d['r197_ate']
    cheio = d['preco']['cheio']
    R_CHEIO = f"{{{{R$ {cheio}|{molde.por_extenso(cheio)} reais}}}}"
    # dono 20/12: "só até 6 de janeiro" parecia o fim do curso; sempre dizer que é a promoção e o preço de depois
    oferta = comum(f'oferta2-{ate}-{cheio}', f'Na promoção, {R197} até {data(ate)}. Depois, fica {R_CHEIO}.')
    # Formato do piloto de Sengés (27/12): toda fala diz de qual concurso é e o Fuse Aprova aparece na voz.
    e = escolhido(d)
    alvo = d['alvo'][0].upper() + d['alvo'][1:]  # "Concurso da Prefeitura de Sengés"
    b = d['banca']
    bf = f"{{{{{b}|{BANCA_FALADA.get(b, b)}}}}}"
    curso = (f'concursos/{s}/mega', 'oferta', None)  # "Curso preparatório pra você passar no <alvo>." (já gravado)
    cargo = e['nome'] if e else None
    vagas = (('É uma vaga' if d['vagas'] == 1 else f"São {molde.num(d['vagas'], 'vaga', 'vagas', True)}") if d['vagas']
             else 'Tem cadastro reserva')
    # Gancho primeiro (cargo e salário, a questão, a data, o preço), depois de qual concurso é e o Fuse Aprova;
    # todo vídeo termina em app → preço → fecho (pedido do dono em 27/12). UniFil e outras bancas sem explicação no
    # banco: nunca dizer "explicadas" para elas.
    k_vagas = 't-vagas2' if d['cargos'] > 1 and d['vagas'] else 't-vagas'  # a fala antiga dava o total como se fosse do cargo
    varios = d['cargos'] > 1  # o total é do concurso, nunca do cargo; cargo sem vaga imediata é cadastro reserva
    if varios and e and e.get('vagas') == 0:
        vagas = 'Tem cadastro reserva'
        d = {**d, 'vagas': 0}
    tipo_c = d['tipo']  # 'concurso' ou 'processo seletivo': a fala e a tela dizem o certo
    sf = '-ps' if tipo_c == 'processo seletivo' else ''
    num_vagas = molde.num(d['vagas'], 'vaga', 'vagas', True) if d['vagas'] else 'cadastro reserva'
    mil = questao(d)['questoes_banca'] // 1000
    if tipo == '1':
        # dono 20/12: roteiro APROVADO como "perfeito": o valor primeiro e cada frase puxa a próxima (memória roteiro-que-funciona)
        curto1 = CARGO_CURTO.get(s, cargo)
        v1 = int(e['valor'])
        val = f"{{{{R$ {f'{v1:,}'.replace(',', '.')}|{molde.por_extenso(v1).capitalize()} reais}}}}"
        return {'gancho': [meu('t-valor', f"{val} por mês. Esse é o salário de {curto1.lower()} em {d['cidade']}.")],
                'vagas': [meu(k_vagas, f"{'É' if d['vagas'] == 1 else 'São' if d['vagas'] else 'Tem'} {num_vagas}{f' no {tipo_c}' if varios and d['vagas'] else ''}, e a prova é dia {data(d['prova'])}.")],
                'banca': [comum(f't-banca-{chave(b)}', f"Quem faz a prova é a {bf}. Então estude pelas questões da {bf}.")],
                'app': [comum(f't-app-{chave(b)}-{mil}', f"No Fuse Aprova você tem {f'{{{{mais de {mil} mil|mais de {molde.por_extenso(mil)} mil}}}}' if mil else 'as questões dela'}, com lições curtas e simulados no estilo da banca.")],
                'fecho': [meu('t-fecho', f"É o curso preparatório pra você passar no {d['alvo']}. Na promoção, {R197}, em até {{{{6x|seis vezes}}}} sem juros. Depois de {data(ate)}, {R_CHEIO}.")],
                'encerra': [comum('ap-toca', 'Toca no botão e começa hoje.')]}
    if tipo == '2':
        q = questao(d)
        # dono 20/12: frase com nexo ("mais de 9 mil QUESTÕES"), simulado e acesso no fim; nunca "explicadas" para a UniFil
        app = (f"No Fuse Aprova você tem {{{{mais de {mil} mil|mais de {molde.por_extenso(mil)} mil}}}} questões da {bf} e simulados no estilo da banca."
               if mil else f"No Fuse Aprova você tem questões da {bf} e simulados no estilo da banca.")
        return {'gancho': [comum('q-acerta', 'Você acerta esta questão?')],
                'banca': [meu(f"q-banca2{'-est' if questao(d).get('autoral') else ''}{sf}", f"Ela é {'no estilo da' if questao(d).get('autoral') else 'da'} {bf}, banca do {tipo_c} de {d['cidade']}.")],
                'resposta': [comum(f"letra-{q['gabarito']}", f"Resposta certa: letra {q['gabarito']}.")],
                'app': [comum(f"q-app2c-{chave(b)}-{mil}", app)],
                'fecho': [meu('q-fecho2c', f"É o curso preparatório pra você passar no {d['alvo']}. Na promoção, o acesso completo sai por {R197} até {data(ate)}, em até {{{{6x|seis vezes}}}} sem juros. Depois, fica {R_CHEIO}.")],
                # dono 20/12: o vídeo precisa de um fechamento; é o mesmo do 7-apresentador aprovado (logo grande e botão)
                'encerra': [comum('ap-toca', 'Toca no botão e começa hoje.')]}
    if tipo == '3':
        # dono 20/12: mesma técnica do 1-salário (dado mais forte primeiro, cada frase puxa a próxima); sem "faltam N dias"
        treina = f"com {{{{mais de {mil} mil|mais de {molde.por_extenso(mil)} mil}}}} questões dela" if mil else 'com as questões dela'
        dia1 = f"{{{{{int(d['prova'][8:])} de {molde.dia(d['prova']).split(' de ')[-1]}|{molde.dia(d['prova']).capitalize()}}}}}"
        return {'gancho': [meu(f"p3-data2{sf}{'' if d['orgao'].startswith('Prefeitura') else '-org'}", f"{dia1}. É o dia da prova do {d['alvo']}.")],
                'tempo': [comum('p3-tempo', 'Até lá, não dá tempo de estudar tudo. Dá tempo de estudar o que cai.')],
                'banca': [comum(f'p3-banca-{chave(b)}', f"E quem decide o que cai é a {bf}, a banca da prova.")],
                'app': [comum(f'p3-app-{chave(b)}-{mil}', f"No Fuse Aprova você treina {treina}, em lições curtas, e faz simulados no estilo da banca.")],
                'fecho': [meu('t-fecho', f"É o curso preparatório pra você passar no {d['alvo']}. Na promoção, {R197}, em até {{{{6x|seis vezes}}}} sem juros. Depois de {data(ate)}, {R_CHEIO}.")],
                'encerra': [comum('ap-toca', 'Toca no botão e começa hoje.')]}
    if tipo == '4':
        # dono 20/12: roteiro aprovado. Preço primeiro, parcela, o salário ao lado (o preço fica pequeno), app, promoção e botão
        curto4 = CARGO_CURTO.get(s, cargo)
        v4 = int(e['valor'])
        val4 = f"{{{{R$ {f'{v4:,}'.replace(',', '.')}|{molde.por_extenso(v4)} reais}}}}"
        treina = f"com {{{{mais de {mil} mil|mais de {molde.por_extenso(mil)} mil}}}} questões dela" if mil else 'com as questões dela'
        return {'gancho': [meu('o4-preco', f"{R197}. Esse é o preço do curso preparatório pra você passar no {d['alvo']}.")],
                'parcelas': [comum('o4-parcelas', 'Dá menos de {{R$ 33|trinta e três reais}} por mês, em {{6x|seis vezes}} sem juros.')],
                'salario': [meu('o4-salario', f"Pra disputar uma vaga de {curto4.lower()} que paga {val4} por mês.")],
                'app': [comum(f'p3-app-{chave(b)}-{mil}', f"No Fuse Aprova você treina {treina}, em lições curtas, e faz simulados no estilo da banca.")],
                'prazo': [comum(f'o4-prazo-{ate}-{cheio}', f"Mas o {R197} é promoção e vai só até {data(ate)}. Depois, fica {R_CHEIO}.")],
                'encerra': [comum('ap-toca', 'Toca no botão e começa hoje.')]}
    if tipo == 'apresentador':
        # roteiro aprovado pelo dono em 19/12, palavra por palavra: apresentador → salário → vaga → app → oferta → fecho
        ap = clipe_ia(d, tipo)
        cc = ap.get('cargo_curto', CARGO_CURTO.get(s, cargo))  # "Guarda Civil"
        v = e['valor']
        sal = f"{{{{R$ {int(v):,}|{molde.por_extenso(int(v)).capitalize()} reais}}}}".replace(',', '.')
        nivel = nivel_falado(e['nivel'])
        return {'gancho': [(f'concursos/{s}/c-apresentador', 'fala', None)],  # o clipe dele (apresentador())
                'salario': [meu('ap-salario', f"{sal} por mês… trabalhando na sua cidade.")],
                # vários cargos: o total é do concurso, não do cargo (Vaga7 marca 'ensino' e 'prova' na fala)
                'vaga': [meu(f'ap-vaga{sf}', f"São {num_vagas} de {cc}, e só pede {nivel}. A prova é dia {data(d['prova'])}." if d['cargos'] == 1 and d['vagas']
                              else f"{vagas}{f' no {tipo_c}' if d['vagas'] else ''}, e a vaga de {cc} pede {nivel}. A prova é dia {data(d['prova'])}.")],
                # nunca "igual à prova": não temos a prova (risco jurídico apontado pelo dono em 19/12)
                'app': [meu('ap-app1', 'Quem vai passar já começou a estudar.'),
                        meu('ap-app2', f"No Fuse Aprova você estuda só o que cai pra {cc}, com questões da {bf}, que é a banca da prova, e simulados no estilo que a banca cobra.")],
                'oferta': [meu('ap-oferta3', f"É o curso preparatório pra você passar no {d['alvo']}. Na promoção, {R197} até {data(ate)}, em até {{{{6x|seis vezes}}}} sem juros. Depois, fica {R_CHEIO}.")],
                'fecho': [comum('ap-toca', 'Toca no botão e começa hoje.')]}
    if tipo in ('grupo-sala', 'grupo-paroquia'):
        # convite do grupo (8 e 9): o diálogo gerado por IA abre; o objetivo é o grupo, então o app vem sem preço
        return {'gancho': [(f'concursos/{s}/c-{tipo}', 'fala', None)],
                # banca sem caderno público: a questão do grupo é nossa, então a fala não pode dizer "da banca"
                'enquete': [comum('g-enquete-est', 'Uma questão por dia, no estilo da banca da sua prova. De graça.') if questao(d).get('autoral')
                            else comum('g-enquete', 'Uma questão por dia, da banca da sua prova. De graça.')],
                'app': [comum(f"g-app-{chave(b)}", f"E quem quer ir além tem o curso completo no app do Fuse Aprova: trilha do cargo, questões da {bf} e simulados no estilo da banca.")],
                'botao': [comum('grupo-botao', 'Toque no botão e entre no grupo.')]}
    if tipo == 'grupo':
        return {'gancho': [comum('q-grupo1', 'Uma questão por dia, grátis no WhatsApp.')],
                'grupo': [meu('q-grupo2', f"É o grupo do Fuse Aprova pro {d['alvo']}.")],
                'horarios': [comum('grupo-horarios', 'Todo dia {{às 8h|às oito}}, a questão. {{Às 20h|Às vinte}}, a resposta comentada.')],
                'app': [comum('q-app6', 'E no app: a trilha completa e simulados.')],
                'botao': [comum('grupo-botao', 'Toque no botão e entre no grupo.')]}
    raise ValueError(tipo)


def apresentador(d: dict, tipo: str = 'apresentador') -> dict:
    """Prepara o clipe de IA que abre o vídeo: 1080x1920 com leve nitidez (sem cortar), o áudio dele como uma fala e o
    tempo de cada palavra pelo alinhamento forçado (não gasta cota de voz). Devolve o que vai nos dados do vídeo."""
    from alinha import alinhar_wav
    from palavras import palavras
    a = clipe_ia(d, tipo)
    nome = d['slug'] if tipo == 'apresentador' else f"{d['slug']}-{tipo}"
    rel = f"video/apresentador/{nome}.mp4"
    mp4 = RAIZ / 'public' / rel
    cid = f"concursos/{d['slug']}/c-{tipo}"
    wav = RAIZ / 'public' / 'audio' / cid / 'voz-fala-1.wav'
    falado, tela = separa(a['texto'])
    if not mp4.exists():
        mp4.parent.mkdir(parents=True, exist_ok=True)
        sh(f'ffmpeg -loglevel error -y -i "{a["video"]}" -vf "scale=1080:1920:flags=lanczos,unsharp=5:5:0.7:5:5:0" -an -c:v libx264 -crf 16 -pix_fmt yuv420p {mp4.relative_to(RAIZ).as_posix()}')
    if not wav.exists():
        wav.parent.mkdir(parents=True, exist_ok=True)
        # sem os 8 primeiros quadros: a fala entra 8 quadros depois do início da cena (linhaDoTempo), e o vídeo começa no 0
        sh(f'ffmpeg -loglevel error -y -ss {8 / 30:.4f} -i "{a["video"]}" -vn -ac 1 -ar 44100 {wav.relative_to(RAIZ).as_posix()}')
    src = RAIZ / 'src' / cid
    arq = f'audio/{cid}/voz-fala-1.wav'
    if not (src / 'legendas.json').exists():
        ini = alinhar_wav(wav, falado)
        seg = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(wav)], capture_output=True, text=True, check=True).stdout)
        src.mkdir(parents=True, exist_ok=True)
        nar = {'fala': [{'arquivo': arq, 'segundos': round(seg, 3), 'texto': falado, 'palavras': palavras(falado, ini)}]}
        (src / 'narracao.json').write_text(json.dumps(nar, ensure_ascii=False, indent=2), encoding='utf-8')
        pos = [m.start() for m in re.finditer(r'\S+', falado)]
        leg = {arq: [[w, round(ini[pos[k]], 3)] for w, k in tela]}
        (src / 'legendas.json').write_text(json.dumps(leg, ensure_ascii=False, indent=1), encoding='utf-8')
    leg = json.loads((src / 'legendas.json').read_text(encoding='utf-8'))[arq]
    return {'video': rel, 'texto': ' '.join(w for w, _ in leg), 'palavras': leg, 'destaques': a.get('destaques', [d['cidade']])}


def tem_clipe(cid: str) -> bool:
    return (RAIZ / 'src' / cid / 'legendas.json').exists()


def voz_clipes(d: dict, tipo: str) -> int:
    """Grava os clipes que faltam; devolve os caracteres gastos (aprox.)."""
    gasto = 0
    if tipo in CLIPE_IA:
        apresentador(d, tipo)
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
    extra = {'questao': questao(d)} if tipo in ('1', '2', '3', '4', 'grupo') else {}
    if tipo in ('1', '4') and d['slug'] in CARGO_CURTO:
        extra['cargo_curto'] = CARGO_CURTO[d['slug']]
    if tipo in CLIPE_IA:
        extra = {'apresentador': apresentador(d, tipo), 'questao': questao(d)}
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
    molde.BUNDLE = BUNDLE12  # a Mega também (o bundle-molde foi apagado depois do lote da Mega)
    if not BUNDLE12.exists():
        bundle12()
    if tipo == 'mega':
        liga(vid(d, tipo))
        liga('concursos/_mega/base')
    else:
        for c in clipes(d, tipo).values():
            for cid, _, _ in c:
                liga(cid)
    if tipo in CLIPE_IA:
        rel = apresentador(d, tipo)['video']
        dst = molde.BUNDLE / 'public' / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.unlink(missing_ok=True)
        os.link(RAIZ / 'public' / rel, dst)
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
    if not os.environ.get("PILOTO"):  # piloto entrega à parte: não mexe no andamento dos 47
        andamento(json.loads(molde.DADOS.read_text(encoding="utf-8")))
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
    A = d['alvo'][0].upper() + d['alvo'][1:]
    cargo = e['nome'] if e else 'seu cargo'
    vagas = (f"{d['vagas']} {'vaga' if d['vagas'] == 1 else 'vagas'}" + (f" de {e['nome']}" if e and d['cargos'] == 1 else f" em {d['cargos']} cargos")
             if d['vagas'] else 'Cadastro reserva')
    # cargo sem vaga imediata: o total do concurso não pode parecer vaga dele
    reserva = e and d['cargos'] > 1 and not e.get('vagas')
    vaga_cargo = f"É cadastro reserva no {d['alvo']}" if reserva else f"É vaga do {d['alvo']}: {vagas}"
    qq = json.loads(QUESTOES.read_text(encoding='utf-8'))[d['slug']]  # só os números: legenda não mostra a questão
    mil, autoral = qq['questoes_banca'] // 1000, qq.get('autoral')
    banco = f"mais de {mil} mil questões da {d['banca']}" if mil else f"questões da {d['banca']}"
    blocos = {
        '1-salario': [f"{cargo}: {sal} por mês." if e else 'Salário todo mês, perto de casa.',
                      f"{vaga_cargo}. Prova em {dm(d['prova'])}.", '',
                      f"E tem curso preparatório pra você passar: o Fuse Aprova. No app, a trilha de {cargo}, {banco}, simulados e revisão do que errou.",
                      preco],
        '2-questao': [f"Você acerta esta questão? Ela é {'no estilo ' if autoral else ''}da {d['banca']}, a banca do {d['alvo']}. Responda nos comentários.", '',
                      f"No Fuse Aprova: {banco}, simulados e revisão do que errou. {curso}.", preco],
        '3-prazo': [f"Prova em {dm(d['prova'])}: é o {d['alvo']}, {vagas}.", '',
                    f"Dá tempo, se começar hoje com o Fuse Aprova: a trilha de {cargo}, uma lição curta por dia e simulados. {curso}.", preco],
        '4-oferta': [f"R$ 197, só até {dm(d['r197_ate'])}. {curso}.", '',
                     f"No app do Fuse Aprova: trilha de {cargo}, {banco}, simulados e revisão do que errou.",
                     'Depois, R$ 297. Em até 6x de R$ 32,83 no cartão ou à vista no Pix.'],
        '5-mega': ['A Mega da Virada paga mais de R$ 1 bilhão, mas a chance é de 1 em 50 milhões. Concurso não é sorteio.', '',
                   (f"{e['nome']} no {d['alvo']}: {sal} por mês, perto de quem você ama." if e else 'Salário todo mês, perto de quem você ama.'),
                   f'{curso}, no Fuse Aprova.', preco],
        '7-apresentador': [f"Vai fazer o {d['alvo']}? Olha isso!", '',
                           f"{cargo}: {sal} por mês, trabalhando na sua cidade. {'Cadastro reserva' if reserva else vagas}, prova em {dm(d['prova'])}.",
                           f"No Fuse Aprova você estuda só o que cai pra {cargo}, com {banco} (a banca da prova) e simulados.",
                           f"{curso}. {preco}"],
    }
    tem = json.loads(APRESENTADORES.read_text(encoding='utf-8')).get(d['slug'], {}) if APRESENTADORES.exists() else {}
    grupo_ia = [f"Você viu que dá pra estudar pro {d['alvo']} no grupo do WhatsApp, de graça?", '',
                f"É o grupo do Fuse Aprova: todo dia, às 8h, uma questão {'no estilo ' if autoral else ''}da {d['banca']} (a banca da prova) e às 20h a resposta comentada.",
                f"E quem quer ir além tem o curso completo no app do Fuse Aprova: trilha do cargo, {banco} e simulados no estilo da banca.", '',
                'Entre no grupo: <LINK DO GRUPO>']
    for t, nome in (('grupo-sala', '8-grupo-sala'), ('grupo-paroquia', '6-grupo-paroquia')):
        if t in tem:
            blocos[nome] = grupo_ia
    if 'apresentador' not in tem:
        del blocos['7-apresentador']
    prontos = {v.stem for v in pasta(d).glob('*.mp4')}
    if prontos:  # legenda só do vídeo que está na pasta
        blocos = {n: c for n, c in blocos.items() if n in prontos}
    linhas = [f"LEGENDAS · {d['selo']}", f"Prova: {dm(d['prova'])} · anúncios de {dm(d['anuncios'][0])} a {dm(d['anuncios'][1])} · "
              f"R$ 197 até {dm(d['r197_ate'])}", f"Link do anúncio: {link(d)}", '']
    for nome, corpo in blocos.items():
        if nome == '5-mega':
            linhas.append('(5-mega: só serve até 31/12, dia do sorteio)')
        linhas += [f'===== {nome}.mp4 =====', *corpo, *(fim if 'grupo' not in nome else []), '']
    pasta(d).mkdir(parents=True, exist_ok=True)
    (pasta(d) / 'LEGENDAS.txt').write_text('\n'.join(linhas), encoding='utf-8')


def leia_me(dados: list[dict]) -> None:
    nomes = {1: 'provas até 17/01', 2: 'provas de 18 a 31/01', 3: 'provas de 01 a 21/02', 4: 'provas depois de 21/02'}
    linhas = ['CAMPANHAS DOS CONCURSOS · anúncios de 12 s', '',
              'Cada pasta: 1-salario, 2-questao, 3-prazo, 4-oferta, 5-mega (só até 31/12), 6-grupo-paroquia (duas mulheres na frente da paróquia falando do grupo), 7-apresentador e LEGENDAS.txt.',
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
    nomes = ['1-salario', '2-questao', '3-prazo', '4-oferta', '5-mega', '6-grupo-paroquia', '7-apresentador']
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
