"""Campanha de Palmital de janeiro e fevereiro de 2027: sobe os vídeos ao painel e agenda Reels, Facebook, stories e grupo.

  python -X utf8 scripts/janeiro_agenda.py calendario          # grava a pasta de entrega (vídeos + CALENDARIO.md) em Downloads
  python -X utf8 scripts/janeiro_agenda.py subir               # sobe à biblioteca (pula o que já subiu; ids em ~/.zapfuse/janeiro-2027.json)
  python -X utf8 scripts/janeiro_agenda.py simular | gravar    # valida ou grava o lote
  python -X utf8 scripts/janeiro_agenda.py anuncios            # cria os anúncios na Meta, PAUSADOS (ligar só com o ok do dono)
"""
import json, pathlib, shutil, subprocess, sys, urllib.request
CASA = pathlib.Path.home() / '.zapfuse'; EST = CASA / 'janeiro-2027.json'; CHAVE = (CASA / 'chave').read_text().strip()
RAIZ = pathlib.Path(__file__).resolve().parent.parent; OUT = RAIZ / 'out/janeiro'; PAINEL = 'https://painel.fuseagencia.com.br/campanhas'
DEST = pathlib.Path.home() / 'Downloads/Fuse Aprova - Palmital (janeiro e fevereiro)'; PASTA = 'Fuse Aprova - Campanha jan-fev 2027'
LOTE = 'Fuse Aprova - Campanha jan-fev 2027'; GRUPO = '120363414773506131@g.us'
PRECO = '💳 R$ 247 no Pix ou R$ 297 em até 10x sem juros no cartão (10x de R$ 29,70).'
CURSO = 'É o curso preparatório pra você PASSAR NO CONCURSO da Prefeitura de Palmital.'
TAGS = '#ConcursoPalmital #PrefeituraDePalmital #Palmital #FuseAprova #ConcursoPublico'
# id: (data, nome do arquivo, legenda sem preço, mensagem do grupo ou None, hora do grupo)
V = {
 'j01': ('2027-01-02', 'o-preco-sobe', '⏰ O preço sobe neste fim de semana.\n\nHoje o curso completo ainda custa R$ 197, em até 6x sem juros. Depois, passa para R$ 247 no Pix ou R$ 297 no cartão.\n\nVocê estuda pelo celular, com as questões da FAU explicadas, simulados e as lições do seu cargo.', '⏰ *O preço sobe neste fim de semana.*\n\nO curso preparatório pra você passar no concurso da Prefeitura de Palmital ainda custa *R$ 197*, em até 6x sem juros. Depois, passa para R$ 247 no Pix ou R$ 297 no cartão.\n\nPara garantir: {link}\n\nSe você já é aluno, não precisa fazer nada. Bons estudos! 🧡', '12:30'),
 'j02': ('2027-01-04', 'seis-domingos', '📅 Faltam seis domingos. No sétimo, é a prova da Prefeitura de Palmital.\n\nA inscrição você já fez. Agora é estudar: no Fuse Aprova, cada lição tem 5 questões e leva uns 5 minutos.\n\nQuantos minutos por dia você consegue separar? Conta aqui 👇', '📅 *Faltam seis domingos.* No sétimo, é a prova.\n\nAqui no grupo você treina 1 questão por dia. No curso completo, você treina tudo o que cai pro seu cargo: lições de 5 questões, simulados e revisão dos erros.\n\n{preco}\n\n👉 {link}', '12:30'),
 'j03': ('2027-01-06', 'salario-professor', '🍎 R$ 2.936,82 por mês, 20 horas por semana. É o salário de professor no concurso da Prefeitura de Palmital, com 25 vagas.\n\nQuem faz a prova é a FAU. Então estude pelas questões da FAU: no Fuse Aprova tem mais de 14 mil, todas com explicação.\n\nMarque quem vai fazer a prova de professor 👇', None, None),
 'j04': ('2027-01-08', '60-pontos-do-cargo', '🎯 Sabia que a parte do seu cargo vale 60 dos 100 pontos da prova de Palmital?\n\nPortuguês, matemática e conhecimentos gerais somam os outros 40. E quem faz menos da metade dos pontos está fora.\n\nPor isso a trilha do Fuse Aprova é montada pro seu cargo, conforme o edital.\n\nQual é o seu cargo? 👇', '🎯 *Você sabia?* A parte do seu cargo vale *60 dos 100 pontos* da prova. Quem faz menos da metade dos pontos está fora.\n\nNo Fuse Aprova, a trilha é montada pro seu cargo, conforme o edital.\n\n{preco}\n\n👉 {link}', '12:30'),
 'j05': ('2027-01-11', 'questao-sequencia', '🧠 10, 12, 16, 24... qual é o próximo número?\n\nEsta questão já caiu numa prova da FAU (Ponta Grossa, 2022), a mesma banca do concurso de Palmital.\n\nAcertou antes de o vídeo mostrar? Conta aqui e manda pra quem vai fazer a prova 👇', None, None),
 'j06': ('2027-01-13', 'chance-de-cair', '🚦 Verde, amarelo ou vermelho?\n\nNo Fuse Aprova, cada questão mostra a chance de cair na prova, pela conta das provas que a FAU já aplicou. É uma probabilidade, não uma promessa: serve pra você saber por onde começar.', None, None),
 'j07': ('2027-01-15', '29-70-por-mes', '💳 R$ 29,70 por mês. É a parcela do curso completo pro concurso de Palmital.\n\nVocê tem mais de 14 mil questões da FAU com explicação, simulados e a revisão dos seus erros, tudo no celular.', '💳 *R$ 29,70 por mês.* É a parcela do curso completo, em 10x sem juros no cartão. No Pix, R$ 247 uma vez só.\n\nSão mais de 14 mil questões da FAU com explicação, simulados e a revisão dos seus erros.\n\n👉 {link}\n\nDúvida no pagamento? É só chamar a gente.', '12:30'),
 'j08': ('2027-01-18', 'quatro-horas', '⏱️ A prova de Palmital tem 4 horas. Você já treinou com o relógio correndo?\n\nNo Fuse Aprova tem simulado do seu cargo, no estilo que a banca cobra. Dá pra fazer aos poucos ou de uma vez só.', None, None),
 'j09': ('2027-01-20', 'questao-doce-de-abobora', '🎃 O pote tem 2,5 quilos e custa R$ 45. Quanto sai o quilo do doce de abóbora?\n\nEsta questão já caiu numa prova da FAU (Câmara de Imbituva, 2026), a mesma banca do concurso de Palmital.\n\nAcertou de cabeça? Conta aqui 👇', None, None),
 'j10': ('2027-01-22', 'comeca-o-intensivao', '🚀 Faltam 30 dias, e hoje começa o Intensivão do Fuse Aprova!\n\nTodo dia, o aplicativo monta o que você precisa estudar: primeiro o seu cargo, depois a base (português, matemática e gerais) e, no fim, os seus erros.\n\nJá está dentro do curso, sem pagar nada a mais.', '🚀 *Faltam 30 dias, e hoje começa o Intensivão!*\n\nTodo dia, o aplicativo monta o que você precisa estudar até a prova: o seu cargo, a base e os seus erros. Está dentro do curso, sem pagar nada a mais.\n\nJá é aluno? Abra o app e comece hoje. Ainda não é?\n{preco}\n\n👉 {link}', '12:30'),
 'j11': ('2027-01-25', 'errou', '❌ Errou a questão? Melhor agora do que no dia da prova.\n\nNo Fuse Aprova, a questão que você erra volta depois de 1, 3, 7 e 15 dias. Ela só para de voltar quando você já sabe.', None, None),
 'j12': ('2027-01-27', 'salario-agente-de-saude', '🏥 R$ 3.242,00 por mês. É o salário de agente comunitário de saúde no concurso da Prefeitura de Palmital, com 6 vagas.\n\nQuem faz a prova é a FAU. Então estude pelas questões da FAU: no Fuse Aprova tem mais de 14 mil, todas com explicação.\n\nMarque quem vai fazer essa prova 👇', None, None),
 'j13': ('2027-01-29', 'so-cinco-questoes', '✅ Cinco questões. Uma lição é só isso.\n\nTerminou uma, abre a próxima: português, matemática, gerais e as matérias do seu cargo. Não lembra do assunto? O app explica antes de você responder.', '✅ *Uma lição são só 5 questões.* Dá pra fazer no intervalo do almoço.\n\nTerminou uma, abre a próxima, até o dia da prova.\n\n{preco}\n\n👉 {link}', '12:30'),
 'j14': ('2027-02-01', 'vinte-dias', '⏳ Faltam 20 dias para a prova da Prefeitura de Palmital.\n\nAinda não começou? Comece pelo que vale mais: a parte do seu cargo, 60 dos 100 pontos. O Intensivão do Fuse Aprova já separa isso pra você, um pouco por dia.', '⏳ *Faltam 20 dias.* Ainda não começou? Comece pelo que vale mais: a parte do seu cargo, 60 dos 100 pontos.\n\nO Intensivão do Fuse Aprova já separa isso pra você, um pouco por dia.\n\n{preco}\n\n👉 {link}', '12:30'),
 'j15': ('2027-02-04', 'questao-digrafo', '📖 Equipe, bloco, pessoas, terra, chuvas. Qual delas NÃO tem dígrafo?\n\nEsta questão já caiu numa prova da FAU (Janiópolis, 2024), a mesma banca do concurso de Palmital.\n\nResponda antes de ver o final 👇', None, None),
 'j16': ('2027-02-08', 'questao-oxitona', '📖 Cúpula, logísticas, intercâmbio, Paraná, polícia. Qual delas é oxítona?\n\nEsta questão já caiu numa prova da FAU (Pinhalão, 2025), a mesma banca do concurso de Palmital.\n\nAcertou? Manda pra quem vai fazer a prova com você 👇', None, None),
 'j17': ('2027-02-14', 'domingo-que-vem', '📍 Domingo que vem é a prova da Prefeitura de Palmital.\n\nNão é hora de decorar matéria nova. É hora de revisar o que mais cai: no Fuse Aprova, você vê quais questões a FAU mais repete e treina direto nelas.', '📍 *Domingo que vem é a prova.* Agora é hora de revisar o que mais cai.\n\nNo Fuse Aprova, você vê quais questões a FAU mais repete e treina direto nelas, até a véspera.\n\n{preco}\n\n👉 {link}', '18:30'),
}
REPRISES = {'2027-01-10': 'j04', '2027-01-17': 'j07', '2027-01-24': 'j05', '2027-01-31': 'j03', '2027-02-06': 'j13', '2027-02-10': 'j11', '2027-02-12': 'j04', '2027-02-16': 'j06'}  # story às 18h
ANUNCIOS = {'j04': 'Seu cargo vale 60 dos 100 pontos', 'j07': 'Curso completo por R$ 29,70 por mês', 'j03': 'Professor: R$ 2.936 e 25 vagas'}


def link(v, origem): return f'https://www.fuseaprova.com.br/cadastro?utm_source={origem}&utm_medium=organico&utm_campaign=palmital-{v}'
def arquivo(v): return f'palmital-{v}-{V[v][1]}.mp4'
def legenda(v, rede):
    _, _, t, *_ = V[v]; preco = '' if v == 'j01' else f'\n{PRECO}'
    acao = '👉 fuseaprova.com.br (link na bio)' if rede == 'instagram' else f'👉 {link(v, "facebook")}'
    return f'{t}\n\n{CURSO}{preco}\n{acao}\n\n{TAGS}'
def mcp(nome, args):
    r = urllib.request.Request(PAINEL + '/mcp', json.dumps({'jsonrpc': '2.0', 'id': 1, 'method': 'tools/call', 'params': {'name': nome, 'arguments': args}}).encode(),
                               {'Authorization': 'Bearer ' + CHAVE, 'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream'})
    t = urllib.request.urlopen(r, timeout=180).read().decode(); t = t if t.lstrip().startswith('{') else t.split('data: ', 1)[1]; d = json.loads(t)
    return ''.join(c.get('text', '') for c in d.get('result', {}).get('content', [])) or json.dumps(d)
def estado(): return json.loads(EST.read_text(encoding='utf-8')) if EST.exists() else {'midias': {}, 'anuncios': {}}
def salva(e): EST.write_text(json.dumps(e, ensure_ascii=False, indent=1), encoding='utf-8')
def envios(mid):
    l = []
    for v, (dia, _, _, grupo, hora) in V.items():
        m = [mid[v]]
        l += [{'quando': f'{dia} 12:00', 'rede': 'instagram', 'conta': '@fuseaprova', 'texto': legenda(v, 'instagram'), 'midias': m},
              {'quando': f'{dia} 12:00', 'rede': 'facebook', 'conta': 'Fuse Aprova', 'texto': legenda(v, 'facebook'), 'midias': m},
              {'quando': f'{dia} 18:00', 'rede': 'instagram', 'conta': '@fuseaprova', 'formato': 'story', 'midias': m}]
        if grupo: l.append({'quando': f'{dia} {hora}', 'grupo': GRUPO, 'texto': grupo.format(link=link(v, 'grupo'), preco=PRECO), 'midias': m, 'midia_primeiro': True, 'previa_link': False})
    l += [{'quando': f'{d} 18:00', 'rede': 'instagram', 'conta': '@fuseaprova', 'formato': 'story', 'midias': [mid[v]]} for d, v in REPRISES.items()]
    return sorted(l, key=lambda x: x['quando'])


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); cmd = sys.argv[1]; e = estado()
    if cmd == 'calendario':
        DEST.mkdir(exist_ok=True); s = ['# Campanha de Palmital: janeiro e fevereiro de 2027\n', 'Reels e Facebook às 12h; story às 18h.\n']
        for v, (dia, nome, _, g, h) in V.items():
            shutil.copy2(OUT / f'{v}-final.mp4', DEST / f'{dia[8:]}-{dia[5:7]} {nome}.mp4')
            s.append(f'\n## {dia[8:]}/{dia[5:7]} · {nome} ({v}){f" · grupo às {h}" if g else ""}\n\n{legenda(v, "instagram")}\n' + (f'\n**Mensagem do grupo:**\n\n{g.format(link=link(v, "grupo"), preco=PRECO)}\n' if g else ''))
        s.append('\n## Stories repetidos (18h)\n\n' + '\n'.join(f'- {d[8:]}/{d[5:7]}: {V[v][1]}' for d, v in REPRISES.items()) + '\n')
        (DEST / 'CALENDARIO.md').write_text('\n'.join(s), encoding='utf-8'); print(DEST)
    elif cmd == 'subir':
        for v in V:
            if v in e['midias']: continue
            if not (OUT / f'{v}-final.mp4').exists() or (OUT / f'{v}.mp4').exists(): continue  # ainda renderizando
            r = subprocess.run(['curl', '-sS', '-m', '300', '-K', '-', '-F', f'files=@"{(OUT / f"{v}-final.mp4").as_posix()}";filename="{arquivo(v)}";type=video/mp4', '--form-string', f'folder={PASTA}', PAINEL + '/api/media'],
                               input=f'header = "Authorization: Bearer {CHAVE}"\n', capture_output=True, text=True, encoding='utf-8')
            d = json.loads(r.stdout) if r.stdout.startswith('{') else {}
            if not d.get('media'): sys.exit(f'{v}: {r.stdout[:300]} {r.stderr[:300]}')
            e['midias'][v] = f'#{d["media"][0]["id"]}'; salva(e); print(v, e['midias'][v])
    elif cmd in ('simular', 'gravar'):
        if cmd == 'gravar' and e.get('agendado'): sys.exit('Já agendado.')
        l = envios(e['midias']); r = mcp('agendar_lote', {'lote': LOTE, 'envios': l, 'simular': cmd == 'simular'}); print(len(l), r[:3000])
        if cmd == 'gravar': e['agendado'] = r; salva(e)
    elif cmd == 'anuncios':
        for v, titulo in ANUNCIOS.items():
            if v in e['anuncios']: continue
            r = mcp('criar_campanha_anuncio', {'nome': f'Fuse Aprova | Palmital-PR | Jan27 {V[v][1]}', 'objetivo': 'cadastro', 'orcamento_diario': 10, 'midia': e['midias'][v], 'titulo': titulo,
                    'texto': f'{V[v][2]}\n\n{CURSO}\n{PRECO}', 'link': 'https://www.fuseaprova.com.br/cadastro', 'botao': 'cadastrar', 'cidades': [{'chave': '2695696', 'raio_km': 25}],
                    'idade_min': 18, 'idade_max': 60, 'pagina': 'Fuse Aprova', 'instagram': '@fuseaprova'})
            print(v, r[:900])
            if '"campanha_id"' in r: e['anuncios'][v] = json.loads(r); salva(e)
