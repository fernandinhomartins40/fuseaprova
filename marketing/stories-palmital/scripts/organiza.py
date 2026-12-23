"""Arruma ~/Downloads/Campanhas Concursos e refaz a situação (dono, 23/12: "tá muito bagunçado"). Nada é apagado, só movido.

    python scripts/organiza.py

  1 - NO AR AGORA            os vídeos dos anúncios ligados na Meta (atalho físico do mesmo arquivo)
  2 - Vídeos por cidade      <mês da prova>/<dia-mês cidade>
  3 - Fotos dos grupos
  9 - ARQUIVO (não usar)     versões antigas, testes e o piloto
  _clipes-ia                 bruto dos vídeos de IA, usado pelos scripts
  ABRA AQUI - Situação.html  o que está pronto e o que está rodando, por cidade
"""
import datetime
import html
import json
import os
import pathlib
import re
import shutil
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import anuncio  # noqa: E402
import molde  # noqa: E402

B = anuncio.ENTREGA
ARQ = B / '9 - ARQUIVO (não usar)'
CASA = pathlib.Path.home() / '.zapfuse'
TIPOS = {'1-salario': 'Salário', '6-grupo-paroquia': 'Conversa do grupo', '7-apresentador': 'Apresentador', '2-questao': 'Questão', '3-prazo': 'Prazo',
         '4-oferta': 'Oferta', '5-mega': 'Mega (até 31/12)'}


def move(de: pathlib.Path, para: pathlib.Path) -> None:
    if not de.exists():
        return
    if de.is_dir() and para.is_dir():
        for x in list(de.iterdir()):
            move(x, para / x.name)
        de.rmdir()  # só sai se ficou vazia
        return
    if para.exists():
        raise SystemExit(f'já existe, não sobrescrevo: {para}')
    para.parent.mkdir(parents=True, exist_ok=True)
    shutil.move(str(de), str(para))


def arruma(dados: list[dict]) -> None:
    for d in dados:
        nome = f"{d['cidade']}-{d['uf']} ({anuncio.curto(d)})"
        nova = anuncio.pasta(d)
        move(B / f'Onda {anuncio.onda(d)}' / nome, nova)  # pela onda: Pinhais tem dois editais com o mesmo nome de pasta
        if nova.exists():
            for x in list(nova.iterdir()):
                if x.is_dir() or x.suffix == '.wav':
                    move(x, ARQ / 'Versões antigas' / nova.name / x.name)
    for n in range(1, 5):
        if (B / f'Onda {n}').exists() and not any((B / f'Onda {n}').iterdir()):
            (B / f'Onda {n}').rmdir()
    move(B / 'Fotos dos grupos', B / '3 - Fotos dos grupos')
    for x in ('PILOTO Sengés', 'TESTE 480p Canelinha', 'APROVAR Onda 1', 'LEIA-ME.txt'):
        move(B / x, ARQ / x)


def ligados() -> dict:
    agora = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
    e = json.loads((CASA / 'anuncios-concursos.json').read_text(encoding='utf-8'))
    return {(k.split('#')[0], '6-grupo-paroquia' if '#' in k else '1-salario'): v['ate'] for k, v in e.items() if v.get('ate', '') > agora}


def no_ar(dados: list[dict], lig: dict) -> None:
    p = B / '1 - NO AR AGORA'
    p.mkdir(exist_ok=True)
    quer = {}
    for d in dados:
        for t in TIPOS:
            if (d['slug'], t) in lig:
                quer[f"{d['cidade']}-{d['uf']} - {TIPOS[t]}.mp4"] = anuncio.pasta(d) / f'{t}.mp4'
    for x in p.glob('*.mp4'):
        if x.name not in quer or not os.path.samefile(x, quer[x.name]):
            if x.stat().st_nlink < 2:
                raise SystemExit(f'{x} não é cópia de nada, não mexo')
            x.unlink()
    for n, o in quer.items():
        if not (p / n).exists():
            os.link(o, p / n)


def situacao(dados: list[dict], lig: dict) -> None:
    grupos = json.loads((CASA / 'grupos-concursos.json').read_text(encoding='utf-8'))
    e = html.escape
    linhas, mes = [], ''
    for d in sorted(dados, key=lambda d: (d['prova'], d['cidade'])):
        p = anuncio.pasta(d)
        if p.parent.name != mes:
            mes = p.parent.name
            linhas.append(f'<tr class="mes"><td colspan="{4 + len(TIPOS)}">{e(mes[5:])}</td></tr>')
        cel = []
        for t in TIPOS:
            f = p / f'{t}.mp4'
            ar = lig.get((d['slug'], t))
            c = f'<a href="{e(f.relative_to(B).as_posix())}">ver</a>' if f.exists() else '<span class="nao">falta</span>'
            if ar:
                c += f'<b class="ar">NO AR até {ar[8:10]}/{ar[5:7]} {ar[11:]}</b>'
            cel.append(f'<td>{c}</td>')
        pasta = f'<a href="{e(p.relative_to(B).as_posix())}">{e(d["cidade"])}-{d["uf"]}</a>' if p.exists() else f'{e(d["cidade"])}-{d["uf"]}'
        linhas.append(f'<tr><td>{d["prova"][8:]}/{d["prova"][5:7]}</td><td>{pasta}<small>{e(anuncio.curto(d))}</small></td><td>{d["vagas"] or "reserva"}</td>'
                      f'<td>{"criado" if d["slug"] in grupos else "<span class=nao>não criado</span>"}</td>{"".join(cel)}</tr>')
    cab = ''.join(f'<th>{t}</th>' for t in ('Prova', 'Cidade', 'Vagas', 'Grupo WhatsApp', *TIPOS.values()))
    (B / 'ABRA AQUI - Situação.html').write_text(f'''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Situação das campanhas</title>
<style>body{{font:15px/1.4 system-ui,sans-serif;margin:24px;color:#12312f;background:#fff}}h1{{margin:0 0 4px;font-size:24px}}p{{margin:4px 0 16px}}
table{{border-collapse:collapse;width:100%}}th{{position:sticky;top:0;background:#0b5a57;color:#fff;text-align:left}}th,td{{padding:7px 10px;border-bottom:1px solid #dbe5e4;vertical-align:top}}
small{{display:block;color:#5c7372}}a{{color:#0b6e69}}.nao{{color:#a33}}.ar{{display:block;color:#fff;background:#c2410c;border-radius:4px;padding:1px 6px;font-size:12px;width:max-content;margin-top:3px}}
.mes td{{background:#e6f1f0;font-weight:700}}</style>
<h1>Situação das campanhas por cidade</h1><p>Atualizado em {datetime.datetime.now():%d/%m/%Y às %H:%M}. {len(lig)} anúncios de cidade no ar. Palmital (V1 e V2) roda à parte, com os vídeos publicados no Instagram.</p>
<table><thead><tr>{cab}</tr></thead><tbody>{"".join(linhas)}</tbody></table></html>''', encoding='utf-8')


def main() -> None:
    sys.stdout.reconfigure(encoding='utf-8')
    dados = json.loads(molde.DADOS.read_text(encoding='utf-8'))
    arruma(dados)
    lig = ligados()
    no_ar(dados, lig)
    situacao(dados, lig)
    print('no ar:', len(lig), '| sobrou na raiz:', sorted(x.name for x in B.iterdir()))


if __name__ == '__main__':
    main()
