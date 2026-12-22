"""Cria no Meta, pelo painel de campanhas, um anúncio PAUSADO por concurso (nada é gasto).

Usa o vídeo 1-salario (ou 3-prazo, quando o concurso não tem salário) e o texto do LEGENDAS.txt da pasta da cidade.
Ativar é outra etapa, só com o ok do dono. Estado em ~/.zapfuse/anuncios-concursos.json: rodar de novo não duplica.

Uso: python -I -X utf8 criar_anuncios.py [--dia 10] [--simular] <slug> [<slug>...]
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
             if x['cidade'].split(',')[0] == nome and x['estado'].replace(' (state)', '') == UF[c['uf']]]
    if len(achou) != 1:
        raise SystemExit(f'{c["slug"]}: {len(achou)} cidades "{nome}" em {c["uf"]}; pôr a vizinha em VIZINHA')
    return achou[0]['chave']


def material(slug: str) -> tuple[pathlib.Path, str]:
    leg = next((p for p in VIDEOS.glob('Onda */*/LEGENDAS.txt') if re.search(rf'concurso={slug}\s', p.read_text(encoding='utf-8'))), None)
    if not leg:
        raise SystemExit(f'{slug}: sem pasta de vídeos')
    blocos = dict(re.findall(r'===== (\S+\.mp4) =====\n(.*?)(?=\n===== |\Z)', leg.read_text(encoding='utf-8'), re.S))
    nome = next((n for n in ('1-salario.mp4', '3-prazo.mp4') if n in blocos and (leg.parent / n).exists()), None)
    if not nome:
        raise SystemExit(f'{slug}: sem vídeo de salário nem de prazo')
    texto = re.sub(r'\n*Garanta o seu acesso: \S+', '', blocos[nome]).replace('trilha de seu cargo', 'trilha do seu cargo').strip()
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
    ap.add_argument('--simular', action='store_true')
    a = ap.parse_args()
    estado = json.loads(ESTADO.read_text(encoding='utf-8')) if ESTADO.exists() else {}
    vit = {c['slug']: c for c in json.loads(urllib.request.urlopen(f'{cg.VITRINE}?t={time.time():.0f}').read())['concursos']}
    for s in a.slugs:
        c, g = vit[s], estado.get(s, {})
        if g.get('campanha'):
            print(s, 'já criada')
            continue
        video, texto = material(s)
        d, m = c['dataProva'][8:10], c['dataProva'][5:7]
        promo = c['promoAte'][8:10] + '/' + c['promoAte'][5:7]
        if c['venda'] != 'vendendo' or f'R$ {c["precoCentavos"] // 100} só até {promo}' not in texto:
            raise SystemExit(f'{s}: venda, preço ou prazo do site diferente do texto do vídeo')
        tipo = 'Processo seletivo' if s.endswith('-ps') else 'Concurso'
        args = {'nome': f'Fuse Aprova | {c["municipio"]}-{c["uf"]} | Cadastro - {video.stem[2:].capitalize()}', 'objetivo': 'cadastro',
                'orcamento_diario': a.dia, 'texto': texto, 'titulo': f'{tipo} de {c["municipio"]}: prova em {d}/{m}',
                'link': f'{cg.SITE}/cadastro?concurso={s}', 'botao': 'cadastrar',
                'cidades': [{'chave': chave_cidade(c), 'raio_km': 25}], 'idade_min': 18, 'idade_max': 60, 'pagina': 'Fuse Aprova', 'instagram': '@fuseaprova'}
        print('->', s, video.name, json.dumps(args, ensure_ascii=False) if a.simular else '', flush=True)
        if a.simular:
            continue
        if not g.get('midia'):
            g = {'midia': sobe(video, f'{s}-{video.name}')}
            estado[s] = g
            ESTADO.write_text(json.dumps(estado, ensure_ascii=False, indent=1), encoding='utf-8')
        r = cg.mcp('criar_campanha_anuncio', {**args, 'midia': g['midia']})
        r_ = json.loads(r)
        if r_.get('instagram') != '@fuseaprova':  # sem isto o anúncio sai sem o nosso perfil no Instagram
            raise SystemExit(f'{s}: campanha {r_.get("campanha_id")} criada sem o @fuseaprova')
        g.update(campanha=r_, promo_ate=c['promoAte'], prova=c['dataProva'][:10], dia=a.dia)
        ESTADO.write_text(json.dumps(estado, ensure_ascii=False, indent=1), encoding='utf-8')
        print('  ', ' '.join(r.split())[:500], flush=True)
        time.sleep(5)


if __name__ == '__main__':
    main()
