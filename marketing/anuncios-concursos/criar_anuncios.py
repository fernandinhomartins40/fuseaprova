"""Cria no Meta, pelo painel de campanhas, um anúncio PAUSADO por concurso (nada é gasto).

Usa o vídeo 1-salario (ou 3-prazo, quando o concurso não tem salário), ou com --grupo o vídeo 6-grupo-paroquia, que leva
ao convite do grupo de WhatsApp gravado na página do concurso (objetivo visita). O texto vem do LEGENDAS.txt da pasta da cidade.
Ativar é outra etapa, só com o ok do dono. Estado em ~/.zapfuse/anuncios-concursos.json: rodar de novo não duplica.

Uso: python -I -X utf8 criar_anuncios.py [--dia 10] [--grupo] [--simular] <slug> [<slug>...]
"""
import argparse
import json
import pathlib
import re
import subprocess
import sys
import time
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / 'grupos-concursos'))
import criar_grupos as cg  # noqa: E402

ESTADO = cg.CASA / 'anuncios-concursos.json'
VIDEOS = pathlib.Path.home() / 'Downloads' / 'Campanhas Concursos'
UF = {'SC': 'Santa Catarina', 'PR': 'Paraná', 'PB': 'Paraíba', 'SP': 'São Paulo', 'RS': 'Rio Grande do Sul', 'MT': 'Mato Grosso',
      'MG': 'Minas Gerais', 'CE': 'Ceará', 'BA': 'Bahia', 'MS': 'Mato Grosso do Sul', 'RJ': 'Rio de Janeiro', 'GO': 'Goiás'}
# nome repetido no mesmo estado: o Meta não diz qual é qual, então mira na vizinha (o raio cobre a cidade)
VIZINHA = {'paraiso-sp-2026': 'Palmares Paulista'}


def chave_cidade(c: dict) -> str:
    nome = VIZINHA.get(c['slug'], c['municipio'])
    achou = [x for x in json.loads(cg.mcp('buscar_cidade_anuncio', {'cidade': nome}))
             if x['cidade'].split(',')[0].lower() == nome.lower() and x['estado'].replace(' (state)', '') == UF[c['uf']]]
    if len(achou) != 1:
        raise SystemExit(f'{c["slug"]}: {len(achou)} cidades "{nome}" em {c["uf"]}; pôr a vizinha em VIZINHA')
    return achou[0]['chave']


def material(slug: str, grupo: bool = False) -> tuple[pathlib.Path, str]:
    leg = next((p for p in VIDEOS.glob('2 - */*/*/LEGENDAS.txt') if re.search(rf'concurso={slug}\s', p.read_text(encoding='utf-8'))), None)
    if not leg:
        raise SystemExit(f'{slug}: sem pasta de vídeos')
    blocos = dict(re.findall(r'===== (\S+\.mp4) =====\n(.*?)(?=\n===== |\Z)', leg.read_text(encoding='utf-8'), re.S))
    nome = next((n for n in (('6-grupo-paroquia.mp4',) if grupo else ('1-salario.mp4', '3-prazo.mp4')) if n in blocos and (leg.parent / n).exists()), None)
    if not nome:
        raise SystemExit(f'{slug}: sem o vídeo pedido')
    texto = re.sub(r'\n*(Garanta o seu acesso: \S+|Entre no grupo: <LINK DO GRUPO>)', '', blocos[nome]).replace('trilha de seu cargo', 'trilha do seu cargo').strip()
    return leg.parent / nome, texto


def sobe(video: pathlib.Path, nome: str) -> str:
    r = subprocess.run(['curl', '-sS', '-m', '300', '-K', '-', '-F', f'files=@"{video.as_posix()}";filename="{nome}";type=video/mp4',
                        '--form-string', 'folder=Anúncios por concurso', cg.MCP.replace('/mcp', '/api/media')],
                       input=f'header = "Authorization: Bearer {cg.CHAVE}"\n', capture_output=True, text=True, encoding='utf-8')
    d = json.loads(r.stdout) if r.stdout.startswith('{') else {}
    if not d.get('media'):
        raise RuntimeError(f'subir {nome}: {r.stdout[:300]} {r.stderr[:300]}')
    return f'#{d["media"][0]["id"]}'


def main() -> None:
    sys.stdout.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser()
    ap.add_argument('slugs', nargs='+')
    ap.add_argument('--dia', type=float, default=10)
    ap.add_argument('--grupo', action='store_true')
    ap.add_argument('--simular', action='store_true')
    a = ap.parse_args()
    estado = json.loads(ESTADO.read_text(encoding='utf-8')) if ESTADO.exists() else {}
    vit = {c['slug']: c for c in json.loads(urllib.request.urlopen(f'{cg.VITRINE}?t={time.time():.0f}').read())['concursos']}
    for s in a.slugs:
        id_ = f'{s}#grupo' if a.grupo else s
        c, g = vit[s], estado.get(id_, {})
        if g.get('campanha'):
            print(s, 'já criada')
            continue
        video, texto = material(s, a.grupo)
        d, m = c['dataProva'][8:10], c['dataProva'][5:7]
        promo = c['promoAte'][8:10] + '/' + c['promoAte'][5:7]
        if a.grupo and not str(c.get('grupoUrl') or '').startswith('https://chat.whatsapp.com/'):
            raise SystemExit(f'{s}: sem convite do grupo na página do concurso')
        if c['venda'] != 'vendendo' or not a.grupo and f'R$ {c["precoCentavos"] // 100} só até {promo}' not in texto:
            raise SystemExit(f'{s}: venda, preço ou prazo do site diferente do texto do vídeo')
        tipo = 'Processo seletivo' if s.endswith('-ps') else 'Concurso'
        args = {'nome': f'Fuse Aprova | {c["municipio"]}-{c["uf"]} | Cadastro - {video.stem[2:].capitalize()}', 'objetivo': 'cadastro',
                'orcamento_diario': a.dia, 'texto': texto, 'titulo': f'{tipo} de {c["municipio"]}: prova em {d}/{m}',
                'link': f'{cg.SITE}/cadastro?concurso={s}', 'botao': 'cadastrar',
                'cidades': [{'chave': chave_cidade(c), 'raio_km': 25}], 'idade_min': 18, 'idade_max': 60, 'pagina': 'Fuse Aprova', 'instagram': '@fuseaprova'}
        if a.grupo:
            args.update(nome=f'Fuse Aprova | {c["municipio"]}-{c["uf"]} | Grupo', objetivo='visita', botao='saiba_mais', link=c['grupoUrl'],
                        titulo=f'Grupo de estudos: {tipo.lower()} de {c["municipio"]}')
        # o convite do grupo não vai para a tela
        print('->', s, video.name, json.dumps({**args, 'link': '[grupo]' if a.grupo else args['link']}, ensure_ascii=False) if a.simular else '', flush=True)
        if a.simular:
            continue
        if not g.get('midia'):
            g = {'midia': sobe(video, f'{s}-{video.name}')}
            estado[id_] = g
            ESTADO.write_text(json.dumps(estado, ensure_ascii=False, indent=1), encoding='utf-8')
        r = cg.mcp('criar_campanha_anuncio', {**args, 'midia': g['midia']})
        r_ = json.loads(r)
        if r_.get('instagram') != '@fuseaprova':  # sem isto o anúncio sai sem o nosso perfil no Instagram
            raise SystemExit(f'{s}: campanha {r_.get("campanha_id")} criada sem o @fuseaprova')
        g.update(campanha=r_, promo_ate=c['promoAte'], grupo=a.grupo, prova=c['dataProva'][:10], dia=a.dia)
        ESTADO.write_text(json.dumps(estado, ensure_ascii=False, indent=1), encoding='utf-8')
        print('  ', r_['campanha_id'], r_['objetivo'], r_['orcamento_diario'], flush=True)
        time.sleep(5)


if __name__ == '__main__':
    main()
