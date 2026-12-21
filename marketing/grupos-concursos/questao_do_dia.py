"""Questão do dia nos grupos por concurso: 8h o enunciado, 8h05 a enquete (nunca quiz), 20h a resposta comentada.

Recebe uma seleção já lida por uma pessoa (ou pelo Claude), em JSON fora do repositório:
  {"slug": "...", "inicio": "AAAA-MM-DD", "questoes": [{disc, en, alt:[{letra,texto}], gab, exp, dica, ano, prova:{orgao,fonte}}]}
Uma questão por dia, a partir de `inicio`, até a véspera da prova.

Fonte `autoral` (banca sem caderno público) sai com o cabeçalho "questão nossa, no estilo da banca".

REGRA: questão da Quest não sai do app (os termos só permitem mostrar ao aluno), então a fonte `quest` é recusada.

Uso: python -I -X utf8 questao_do_dia.py <selecao.json> [--confirmar]     # sem --confirmar só simula
"""
import datetime as dt
import json
import pathlib
import re
import sys
import time
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import criar_grupos as cg  # noqa: E402

DISC = {'Língua Portuguesa': 'Português', 'Matemática e Raciocínio Lógico': 'Matemática'}
# rodapé do caderno que o extrator colou na última alternativa ou no enunciado
LIXO = re.compile(r'\s*(\(\d\d\) \d{4}-\d{4} \S+@.*|Conhecimentos Gerais e Legislação)$', re.S)


def limpo(t: str) -> str:
    t = LIXO.sub('', t.replace('**', '').strip())
    t = re.sub(r'\s+', ' ', t)
    return re.sub(r'\s+(I{1,3}|IV|V)\s?\.\s?(?=\S)', r'\n\1. ', t).replace(' PORQUE ', '\nPORQUE ').replace(' PORQUE\n', '\nPORQUE\n')


def corta(t: str, n: int) -> str:
    t = t.rstrip('.')
    return t if len(t) <= n else t[: n - 1].rsplit(' ', 1)[0].rstrip(' ,;') + '…'


def orgao(q: dict) -> str:
    return q['prova']['orgao'].replace('Prefeitura Municipal de', 'Pref.').replace('Prefeitura de', 'Pref.').replace(
        'Secretaria de Estado da Educação', 'Sec. de Educação SC')


def origem(q: dict, banca: str) -> str:
    """Autoral nunca passa por questão da banca: o cabeçalho diz que é nossa."""
    return f'questão nossa, no estilo da {banca}' if q['prova']['fonte'] == 'autoral' else f'{banca} · {orgao(q)} · {q["ano"]}'


def envios(sel: dict, c: dict) -> list[dict]:
    prova = dt.date.fromisoformat(c['dataProva'][:10])
    ini = dt.date.fromisoformat(sel['inicio'])
    pagina = f'{cg.SITE}/concursos/{c["slug"]}'
    dias = (prova - ini).days
    if len(sel['questoes']) < dias:
        print(f'aviso: {len(sel["questoes"])} questões para {dias} dias')
    out = []
    for i, q in enumerate(sel['questoes'][:dias]):
        if q['prova']['fonte'] == 'quest':
            raise SystemExit(f'questão {q["id"]} é da Quest: não pode sair do app')
        d = ini + dt.timedelta(days=i)
        falta = (prova - d).days
        disc = DISC.get(q['disc'], q['disc'])
        alt = [(a['letra'], limpo(a['texto'])) for a in q['alt']]
        certa = next(t for letra, t in alt if letra == q['gab'])
        out.append({'quando': f'{d} 08:00', 'texto':
                    f'📌 QUESTÃO DO DIA · {disc}\n({origem(q, c["banca"])})\n\n{limpo(q["en"])}\n\n'
                    + '\n'.join(f'{letra}) {t}' for letra, t in alt)
                    + '\n\nVote na enquete logo abaixo. A resposta comentada sai hoje às 20h! 👀\n'
                    + (f'⏳ Faltam {falta} dias para a prova ({prova:%d/%m}).' if falta > 1 else f'⏳ A prova é amanhã, {prova:%d/%m}!')})
        out.append({'quando': f'{d} 08:05', 'texto': '', 'enquete': {
            'pergunta': f'Questão do dia ({d:%d/%m}) · {disc}: qual é a alternativa certa?',
            'opcoes': [corta(f'{letra}) {t}', 98) for letra, t in alt], 'varias_respostas': False}})
        out.append({'quando': f'{d} 20:00', 'texto':
                    f'✅ RESPOSTA DA QUESTÃO DE HOJE: letra {q["gab"]}) {certa}\n\n{q["exp"].strip()}\n'
                    + (f'💡 Dica de bolso: {q["dica"].strip()}\n' if q.get('dica') else '')
                    + f'\nQuer treinar para o seu cargo? {pagina}'})
    return out


def main() -> None:
    sys.stdout.reconfigure(encoding='utf-8')
    sel = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
    gid = json.loads(cg.ESTADO.read_text(encoding='utf-8'))[sel['slug']]['id']
    vit = json.loads(urllib.request.urlopen(f'{cg.VITRINE}?t={time.time():.0f}', timeout=60).read().decode('utf-8'))['concursos']
    c = next(x for x in vit if x['slug'] == sel['slug'])
    lote = f'Questão do dia - {sel["slug"]}'
    ja = [x for x in json.loads(cg.mcp('listar_lotes', {})) if x['batch'] == lote and x['pending']]
    if ja:
        raise SystemExit(f'o lote já existe com {ja[0]["pending"]} pendentes: {lote}')
    es = envios(sel, c)
    print(f'{lote}: {len(es)} envios, de {es[0]["quando"]} a {es[-1]["quando"]}')
    if '--confirmar' not in sys.argv:
        for e in es:
            print('\n---', e['quando'], '\n' + (e['texto'] or json.dumps(e['enquete'], ensure_ascii=False)))
    r = cg.mcp('agendar_lote', {'lote': lote, 'padrao': {'grupo': gid}, 'envios': es, 'simular': '--confirmar' not in sys.argv})
    print(r[:400])


if __name__ == '__main__':
    main()
