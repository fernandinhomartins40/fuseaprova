"""Gera a página de envio diário do grupo de estudos (D51): boas-vindas em 06/12, questões de 07/12 até a prova (21/02).

    python scripts/grupo_diario.py questoes-kit.json questoes-mais.json
    python scripts/grupo_diario.py ../campanha-dezembro/grupo/dias.json   # reaproveita as questões já escolhidas, nas datas novas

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
# 06/12: o grupo abriu atrasado; o 1º dia só tem as boas-vindas e as questões começam em 07/12
ABERTURA, INICIO, PROVA = datetime.date(2026, 12, 6), datetime.date(2026, 12, 7), datetime.date(2027, 2, 21)
ESCOLHIDAS_KIT = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 15, 16, 17, 19, 22, 24, 25, 27, 28, 30, 31, 32, 34, 35, 36]
NOME_DISC = {'portugues': 'Português', 'matematica': 'Matemática', 'gerais': 'Conhecimentos Gerais'}
SEMANA = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo']
# questões que dependem de texto, destaque ou lugar que não vão na mensagem
RUIM = re.compile(r'crônica|autora|autor |poema|soneto|lei complementar|trecho|fragmento|borraz|ponta grossa|marmeleiro|cidade de|^leia', re.I)

AVISOS = {
    '06/12': ('ao abrir', '👋 Bem-vindo ao grupo de estudos do concurso da Prefeitura de Palmital!\n📌 Todo dia às 8h: uma questão da banca da prova (FAU-Unicentro)\n✅ Às 20h: a resposta comentada\nA primeira questão chega amanhã, às 8h. Ative as notificações do grupo! 🔔'),
    '13/12': ('12h', '🎁 Amanhã, 14/12, tem sorteio ao vivo de 3 acessos completos ao preparatório! Para participar, comente no vídeo oficial do sorteio no Instagram (regras no link da bio).'),
    '14/12': ('21h', f'🎉 Saiu o resultado do sorteio! Os 3 sorteados já foram avisados por mensagem direta. Obrigado a todos que participaram!\nQuem não ganhou ainda pode estudar grátis: 20 questões na trilha do seu cargo: {CADASTRO}'),
    '20/12': ('12h', f'⏰ Amanhã, 21/12, é o último dia do preparatório Fuse Aprova por R$ 197 em até 6x sem juros. Depois, R$ 297.\nAntes, faça 20 questões grátis e veja como funciona: {CADASTRO}'),
    '21/12': ('12h', '🚨 HOJE é o último dia do Fuse Aprova por R$ 197 em até 6x sem juros, até 23h59. Amanhã, R$ 297.\nGaranta pelo link da bio do Instagram.'),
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


def pares_antigos(arq: pathlib.Path) -> list:
    """(manhã, noite, tema) das questões de um dias.json já gerado, na mesma ordem."""
    antigos = json.loads(arq.read_text(encoding='utf-8'))
    return [(m['manha'], m['noite'], d['tema']) for d in antigos if (m := {x['id']: x['texto'] for x in d['msgs']}) and 'manha' in m]


def montar(qs: list) -> list:
    total = (PROVA - INICIO).days  # um dia de questão por dia até a véspera
    dias = [{'data': ABERTURA.isoformat(), 'rotulo': f'{dia_txt(ABERTURA)} · {SEMANA[ABERTURA.weekday()]}', 'tema': 'Boas-vindas',
             'msgs': [{'id': 'aviso', 'hora': AVISOS[dia_txt(ABERTURA)][0], 'rotulo': 'Boas-vindas', 'texto': AVISOS[dia_txt(ABERTURA)][1]}]}]
    for i in range(total + 1):
        d = INICIO + datetime.timedelta(days=i)
        msgs = []
        if d < PROVA:
            if isinstance(qs[i], tuple):
                faltam = (PROVA - d).days
                manha = re.sub(r'⏳ (Faltam \d+ dias|Falta 1 dia)', '⏳ ' + ('Falta 1 dia' if faltam == 1 else f'Faltam {faltam} dias'), qs[i][0])
                noite = qs[i][1]
            else:
                manha, noite = mensagens_questao(qs[i], d)
            msgs += [{'id': 'manha', 'hora': '8h', 'rotulo': 'Questão do dia', 'texto': manha},
                     {'id': 'noite', 'hora': '20h', 'rotulo': f'Resposta comentada + vídeo {d:%Y-%m-%d}-resposta.mp4', 'texto': noite}]
        if dia_txt(d) in AVISOS:
            hora, texto = AVISOS[dia_txt(d)]
            msgs.insert(1 if msgs else 0, {'id': 'aviso', 'hora': hora, 'rotulo': 'Aviso', 'texto': texto})
        if d == PROVA:
            msgs.append({'id': 'prova', 'hora': '6h', 'rotulo': 'Dia da prova', 'texto':
                         '🍀 HOJE É O GRANDE DIA! Boa prova a todos do concurso da Prefeitura de Palmital!\n'
                         'Leia com calma, comece pelas questões que você domina e confira o cartão-resposta antes de entregar.\n'
                         'Estamos torcendo por você! 💪'})
        dias.append({'data': d.isoformat(), 'rotulo': f'{dia_txt(d)} · {SEMANA[d.weekday()]}',
                     'tema': (qs[i][2] if isinstance(qs[i], tuple) else NOME_DISC[qs[i]['disc']]) if d < PROVA else 'Prova', 'msgs': msgs})
    return dias


def fonte(nome: str) -> str:
    return base64.b64encode((FONTES / nome).read_bytes()).decode()


if __name__ == '__main__':
    total = (PROVA - INICIO).days
    if len(sys.argv) == 2:
        qs = pares_antigos(pathlib.Path(sys.argv[1]))[:total]
    else:
        qs = escolher(json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')), json.loads(pathlib.Path(sys.argv[2]).read_text(encoding='utf-8')), total)
    dias = montar(qs)
    # autoconferência: todo dia tem mensagem, nenhuma questão repete, a contagem bate com a data, todo gabarito aparece na resposta
    assert len(dias) == total + 2 and dias[0]['data'] == ABERTURA.isoformat() and dias[-1]['data'] == PROVA.isoformat() and all(d['msgs'] for d in dias)
    manhas = [m['texto'] for d in dias for m in d['msgs'] if m['id'] == 'manha']
    assert len(manhas) == len(set(manhas)) == total
    assert f'Faltam {total} dias' in manhas[0] and 'Falta 1 dia' in manhas[-1]
    assert all('letra ' in m['texto'] for d in dias for m in d['msgs'] if m['id'] == 'noite')
    modelo = (pathlib.Path(__file__).parent / 'grupo_diario.html').read_text(encoding='utf-8')
    modelo = modelo.replace('__BALOO__', fonte('baloo-2-latin-800-normal.woff2')).replace('__NUNITO7__', fonte('nunito-latin-700-normal.woff2')).replace('__NUNITO9__', fonte('nunito-latin-900-normal.woff2'))
    pasta = SAIDA / 'grupo'
    pasta.mkdir(parents=True, exist_ok=True)
    dados = json.dumps(dias, ensure_ascii=False)
    (pasta / 'dias.json').write_text(dados, encoding='utf-8')
    (pasta / 'index.html').write_text(modelo.replace('/*DADOS*/', ''), encoding='utf-8')
    # arquivo avulso: sem o charset, o navegador do celular lê como Windows-1252 e quebra acentos e emojis
    cabeca = '<!doctype html>\n<html lang="pt-BR">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    (SAIDA / 'GRUPO-DIARIO.html').write_text(cabeca + modelo.replace('/*DADOS*/', f'window.DIAS = {dados};'), encoding='utf-8')
    print(pasta / 'index.html', SAIDA / 'GRUPO-DIARIO.html', len(dias), 'dias')
