"""Gera a página de envio diário do grupo de estudos (D51): uma mensagem por vez, do dia 02/12 até a prova (21/02).

    python scripts/grupo_diario.py questoes-kit.json questoes-mais.json

Os dois JSON vêm do banco (questões reais da FAU publicadas, só leitura; o 1º é o mesmo do kit_dezembro.py,
para as datas baterem com o KIT.html). Saída: marketing/campanha-dezembro/grupo/index.html + dias.json (para
publicar) e GRUPO-DIARIO.html (arquivo único, abre direto no navegador).
"""
import base64
import datetime
import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parents[2]
SAIDA = RAIZ / 'campanha-dezembro'
FONTES = RAIZ.parent / 'design' / 'fonts'
SITE = 'fuseaprova.com.br'
CADASTRO = f'https://{SITE}/cadastro'
INICIO, PROVA = datetime.date(2026, 12, 2), datetime.date(2027, 2, 21)
ESCOLHIDAS_KIT = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 15, 16, 17, 19, 22, 24, 25, 27, 28, 30, 31, 32, 34, 35, 36]
NOME_DISC = {'portugues': 'Português', 'matematica': 'Matemática', 'gerais': 'Conhecimentos Gerais'}
SEMANA = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo']
# questões que dependem de texto, destaque ou lugar que não vão na mensagem
RUIM = re.compile(r'crônica|autora|autor |poema|soneto|lei complementar|trecho|fragmento|borraz|ponta grossa|marmeleiro|cidade de|^leia', re.I)

AVISOS = {
    '04/12': ('12h', f'⏰ Amanhã, 05/12, é o último dia do preparatório Fuse Aprova por R$ 197 em até 6x sem juros.\nAntes, faça 20 questões grátis e veja como funciona: {CADASTRO}'),
    '05/12': ('12h', '🚨 HOJE é o último dia do Fuse Aprova por R$ 197 em até 6x sem juros, até 23h59.\nGaranta pelo link da bio do Instagram.'),
    '10/12': ('12h', f'🎉 Saiu o resultado do sorteio! Os 3 sorteados já foram avisados por mensagem direta. Obrigado a todos que participaram!\nQuem não ganhou ainda pode estudar grátis: 20 questões na trilha do seu cargo: {CADASTRO}'),
    '18/12': ('12h', f'💰 O 13º caiu? Invista no seu futuro: o concurso da Prefeitura de Palmital tem 49 cargos e a prova está prevista para 21/02.\nComece grátis com 20 questões: {CADASTRO}'),
    '26/12': ('12h', '⏰ AMANHÃ, 27/12, acabam as inscrições do concurso da Prefeitura de Palmital, no site da FAU. Não deixe para a última hora!'),
    '27/12': ('12h', '🚨 HOJE é o último dia de inscrição no concurso da Prefeitura de Palmital!\n1️⃣ Faça a sua no site da FAU.\n2️⃣ Garanta também o seu preparatório Fuse Aprova pelo link da bio do Instagram.'),
    '01/01': ('12h', f'🎆 Feliz 2027! Que este seja o ano da sua aprovação.\nFaltam 51 dias para a prova da Prefeitura de Palmital. Bora começar o ano estudando: {CADASTRO}'),
    '21/01': ('12h', '📅 Falta 1 mês para a prova da Prefeitura de Palmital!\nFique de olho no site da FAU: o local de prova costuma sair nas semanas antes.'),
    '14/02': ('12h', '📍 Falta 1 semana para a prova! Confira no site da FAU o seu local de prova e já planeje como vai chegar.'),
    '20/02': ('18h', '🎒 AMANHÃ É A PROVA!\n✅ Documento oficial com foto\n✅ Caneta esferográfica de tubo transparente (confira a cor no edital)\n✅ Comprovante de inscrição\n⏰ Chegue cedo: os portões fecham no horário marcado.\nDescanse hoje à noite. Você se preparou!'),
}


def dia_txt(d: datetime.date) -> str:
    return f'{d:%d/%m}'


def mensagens_questao(q: dict, d: datetime.date) -> tuple[str, str]:
    faltam = (PROVA - d).days
    origem = f"FAU · {q['orgao']} · {q['ano']}" if q.get('ano') else 'FAU'
    alts = '\n'.join(f"{a['letra']}) {a['texto']}" for a in q['alternativas'])
    conta = 'Falta 1 dia' if faltam == 1 else f'Faltam {faltam} dias'
    manha = (f"📌 QUESTÃO DO DIA · {NOME_DISC[q['disc']]}\n({origem})\n\n{q['enunciado']}\n\n{alts}\n\n"
             f"Responda de cabeça. A resposta comentada sai hoje à noite! 👀\n⏳ {conta} para a prova (prevista para 21/02).")
    certa = next(a['texto'] for a in q['alternativas'] if a['letra'] == q['gabarito'])
    extra = f"\n💡 Dica de bolso: {q['dica_bolso']}" if q.get('dica_bolso') else ''
    noite = (f"✅ RESPOSTA DA QUESTÃO DE HOJE: letra {q['gabarito']}) {certa}\n\n{q['explicacao']}{extra}\n\n"
             f"Quer treinar mais questões assim? 20 grátis na trilha do seu cargo: {CADASTRO}")
    return manha, noite


def boa(q: dict) -> bool:
    letras = [a['letra'] for a in q['alternativas']]
    destaque_sem_aspas = 'destaque' in q['enunciado'] and not re.search(r'[“"]', q['enunciado'])
    return (q['gabarito'] in letras and len(letras) >= 4 and bool(q.get('explicacao'))
            and not RUIM.search(q['enunciado']) and not destaque_sem_aspas)


def escolher(kit: list, mais: list, n: int) -> list:
    base = [kit[i] for i in ESCOLHIDAS_KIT]
    vistos = {q['enunciado'] for q in base}
    fila: dict[str, list] = {k: [] for k in NOME_DISC}
    for q in mais:
        if q['enunciado'] not in vistos and boa(q):
            vistos.add(q['enunciado'])
            fila[q['disc']].append(q)
    # revezamento: português, matemática, português, matemática, gerais...
    ordem = ['portugues', 'matematica', 'portugues', 'matematica', 'gerais']
    i = 0
    while len(base) < n and any(fila.values()):
        d = ordem[i % len(ordem)]
        if fila[d]:
            base.append(fila[d].pop(0))
        i += 1
    assert len(base) >= n, f'faltam questões: {len(base)} de {n}'
    return base[:n]


def montar(kit: list, mais: list) -> list:
    total = (PROVA - INICIO).days  # um dia de questão por dia até a véspera
    qs = escolher(kit, mais, total)
    dias = []
    for i in range(total + 1):
        d = INICIO + datetime.timedelta(days=i)
        msgs = []
        if d < PROVA:
            manha, noite = mensagens_questao(qs[i], d)
            msgs += [{'id': 'manha', 'hora': '8h', 'rotulo': 'Questão do dia', 'texto': manha},
                     {'id': 'noite', 'hora': '20h', 'rotulo': 'Resposta comentada', 'texto': noite}]
        if dia_txt(d) in AVISOS:
            hora, texto = AVISOS[dia_txt(d)]
            msgs.insert(1 if msgs else 0, {'id': 'aviso', 'hora': hora, 'rotulo': 'Aviso', 'texto': texto})
        if d == PROVA:
            msgs.append({'id': 'prova', 'hora': '6h', 'rotulo': 'Dia da prova', 'texto':
                         '🍀 HOJE É O GRANDE DIA! Boa prova a todos do concurso da Prefeitura de Palmital!\n'
                         'Leia com calma, comece pelas questões que você domina e confira o cartão-resposta antes de entregar.\n'
                         'Estamos torcendo por você! 💪'})
        dias.append({'data': d.isoformat(), 'rotulo': f'{dia_txt(d)} · {SEMANA[d.weekday()]}',
                     'tema': NOME_DISC[qs[i]['disc']] if d < PROVA else 'Prova', 'msgs': msgs})
    return dias


def fonte(nome: str) -> str:
    return base64.b64encode((FONTES / nome).read_bytes()).decode()


if __name__ == '__main__':
    kit = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
    mais = json.loads(pathlib.Path(sys.argv[2]).read_text(encoding='utf-8'))
    dias = montar(kit, mais)
    # autoconferência: todo dia tem mensagem, nenhuma questão repete, todo gabarito aparece na resposta
    assert len(dias) == 82 and dias[-1]['data'] == PROVA.isoformat() and all(d['msgs'] for d in dias)
    manhas = [m['texto'] for d in dias for m in d['msgs'] if m['id'] == 'manha']
    assert len(manhas) == len(set(manhas)) == 81
    assert all('letra ' in m['texto'] for d in dias for m in d['msgs'] if m['id'] == 'noite')
    modelo = (pathlib.Path(__file__).parent / 'grupo_diario.html').read_text(encoding='utf-8')
    modelo = modelo.replace('__BALOO__', fonte('baloo-2-latin-800-normal.woff2')).replace('__NUNITO7__', fonte('nunito-latin-700-normal.woff2')).replace('__NUNITO9__', fonte('nunito-latin-900-normal.woff2'))
    pasta = SAIDA / 'grupo'
    pasta.mkdir(parents=True, exist_ok=True)
    dados = json.dumps(dias, ensure_ascii=False)
    (pasta / 'dias.json').write_text(dados, encoding='utf-8')
    (pasta / 'index.html').write_text(modelo.replace('/*DADOS*/', ''), encoding='utf-8')
    (SAIDA / 'GRUPO-DIARIO.html').write_text(modelo.replace('/*DADOS*/', f'window.DIAS = {dados};'), encoding='utf-8')
    print(pasta / 'index.html', SAIDA / 'GRUPO-DIARIO.html', len(dias), 'dias')
