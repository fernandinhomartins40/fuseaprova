"""Vídeos diários de Palmital de 2027 (src/palmital-2027): sobe, agenda e confere pelo painel. Textos em roteiros/palmital-2027.json.
  python -X utf8 scripts/palmital2027_agenda.py subir | simular | gravar | conferir | anuncios   (age só no que ainda não foi; estado em ~/.zapfuse/palmital-2027.json)"""
import collections, json, pathlib, subprocess, sys, time
import janeiro_agenda as j
E_ = pathlib.Path.home() / '.zapfuse/palmital-2027.json'; R = pathlib.Path(__file__).resolve().parent.parent
LOTE = 'Fuse Aprova - Palmital diário 2027'; PASTA = LOTE
V = json.loads((R / 'roteiros/palmital-2027.json').read_text(encoding='utf-8'))
TAGS = j.TAGS; PRECO = '💳 R$ 247 no Pix ou R$ 297 em até 10x sem juros no cartão (10x de R$ 29,70).'
def estado(): return json.loads(E_.read_text(encoding='utf-8')) if E_.exists() else {'midias': {}, 'agendados': {}, 'anuncios': {}}
def salva(e): E_.write_text(json.dumps(e, ensure_ascii=False, indent=1), encoding='utf-8')
def arq(v): return R / f'out/palmital-2027/{v}-final.mp4'
def nome(v): return f'palmital-2027-{v}.mp4'
def link(v, o): return f'https://www.fuseaprova.com.br/cadastro?utm_source={o}&utm_medium=organico&utm_campaign=palmital27-{v}'
def legenda(v, rede):
    d = V[v]; acao = '👉 fuseaprova.com.br (link na bio)' if rede == 'instagram' else f'👉 {link(v, "facebook")}'
    return f"{d['legenda']}\n\n{j.CURSO}" + ('' if d.get('sem_preco') else f'\n{PRECO}') + f'\n{acao}\n\n{TAGS}'
def envios(v, m):
    d = V[v]; q = d['data']; mid = [m]
    l = [{'quando': f'{q} 12:00', 'rede': 'instagram', 'conta': '@fuseaprova', 'texto': legenda(v, 'instagram'), 'midias': mid},
         {'quando': f'{q} 12:00', 'rede': 'facebook', 'conta': 'Fuse Aprova', 'texto': legenda(v, 'facebook'), 'midias': mid},
         {'quando': f'{q} 18:00', 'rede': 'instagram', 'conta': '@fuseaprova', 'formato': 'story', 'midias': mid}]
    if d.get('grupo'): l.append({'quando': f'{q} 12:30', 'grupo': j.GRUPO, 'texto': d['grupo'].format(link=link(v, 'grupo'), preco=PRECO), 'midias': mid, 'midia_primeiro': True, 'previa_link': False})
    return l
ANUNCIOS = {'sessenta': 'Seu cargo vale 60 dos 100 pontos', 'parcela': 'Curso completo por R$ 29,70 por mês', 'professor': 'Professor em Palmital: R$ 2.936 e 25 vagas', 'saude': 'Agente Comunitário de Saúde: R$ 3.242'}  # sem data que vence; nascem PAUSADOS
def na_pasta(): return {x['name']: x for x in json.loads(j.mcp('listar_midias', {'pasta': PASTA}) or '[]')}
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); cmd = sys.argv[1]; e = estado(); so = sys.argv[2:]
    alvos = [v for v in V if (not so or v in so)]
    if cmd == 'subir':
        for v in alvos:
            if v in e['midias'] or not arq(v).exists() or arq(v).with_name(f'{v}.mp4').exists(): continue
            for t in range(4):  # o painel às vezes devolve 502: confere se chegou antes de tentar de novo
                x = na_pasta().get(nome(v))
                if x and x['size'] == arq(v).stat().st_size: e['midias'][v] = f"#{x['id']}"; salva(e); print(v, e['midias'][v], flush=True); break
                subprocess.run(['curl', '-sS', '-m', '400', '-K', '-', '-F', f'files=@"{arq(v).as_posix()}";filename="{nome(v)}";type=video/mp4', '--form-string', f'folder={PASTA}', j.PAINEL + '/api/media'], input=f'header = "Authorization: Bearer {j.CHAVE}"\n', capture_output=True, text=True, encoding='utf-8'); time.sleep(3)
            else: sys.exit(f'{v}: não subiu')
    elif cmd in ('simular', 'gravar'):
        for v in alvos:
            if v not in e['midias'] or v in e['agendados']: continue
            r = json.loads(j.mcp('agendar_lote', {'lote': LOTE, 'envios': envios(v, e['midias'][v]), 'simular': cmd == 'simular'})); print(v, V[v]['data'], r.get('created'), r.get('errors'), r.get('warnings'))
            if cmd == 'gravar':
                if not r.get('ok') or r.get('errors'): sys.exit('erro: ver acima')
                e['agendados'][v] = r['ids']; salva(e)
    elif cmd == 'anuncios':
        for v, titulo in ANUNCIOS.items():
            if v not in e['midias'] or v in e['anuncios']: continue
            r = j.mcp('criar_campanha_anuncio', {'nome': f'Fuse Aprova | Palmital-PR | 2027 {v}', 'objetivo': 'cadastro', 'orcamento_diario': 10, 'midia': e['midias'][v], 'titulo': titulo,
                    'texto': f"{V[v]['legenda']}\n\n{j.CURSO}\n{PRECO}", 'link': 'https://www.fuseaprova.com.br/cadastro', 'botao': 'cadastrar', 'cidades': [{'chave': '2695696', 'raio_km': 25}],
                    'idade_min': 18, 'idade_max': 60, 'pagina': 'Fuse Aprova', 'instagram': '@fuseaprova'})
            print(v, r[:700])
            if '"campanha_id"' in r: e['anuncios'][v] = json.loads(r); salva(e)
            else: sys.exit('erro: ver acima')
    elif cmd == 'conferir':
        d = json.loads(j.mcp('listar_programados', {'lote': LOTE, 'status': 'all'})); k = lambda x, n: (x['quando'], (x.get('texto') or '').strip(), x.get('formato') == 'story', n)
        P = collections.Counter(k(x, nome(v)) for v in e['agendados'] for x in envios(v, e['midias'][v])); Q = collections.Counter(k(x, x['midias'][0]) for x in d if x['status'] != 'canceled')
        print('iguais:', P == Q, len(d), collections.Counter(x['status'] for x in d)); [print('DIFERENTE', x) for x in list((P - Q) + (Q - P))[:4]]
