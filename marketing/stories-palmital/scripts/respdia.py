"""Vídeos de resposta do diário do grupo (uma questão por dia, 07/12 a 20/02).

    python scripts/respdia.py dados <questoes.json> <pasta das capturas>   # imagens em public/img/respdia + src/respdia/dados.json
    python scripts/respdia.py falas <questoes.json>                         # enunciados em roteiros/respdia.json (q0, q1, ...)
    node scripts/respdia-render.mjs [n ...]                                 # out/resposta-do-dia/<aaaa-mm-dd>-resposta.mp4

As capturas vêm do app real (apps/web em modo mock com VITRINE_QUESTAO) pelo scripts/respdia-captura.cjs: para cada questão,
pag0/pag1/pag2 (página inteira sem o que é fixo), rod0/rod1 (rodapé do VERIFICAR) e folha (folha de feedback).
"""
import json
import re
import pathlib
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
IMG = RAIZ / 'public' / 'img' / 'respdia'
DADOS = RAIZ / 'src' / 'respdia' / 'dados.json'
FFMPEG = RAIZ / 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
SEMANA = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo']
NOME = {'portugues': 'Português', 'matematica': 'Matemática', 'gerais': 'Conhecimentos Gerais'}


def ff(*args: str) -> None:
    subprocess.run([str(FFMPEG), '-loglevel', 'error', '-y', *args], check=True)


def dados(arq_qs: str, pasta: str) -> None:
    import datetime
    qs = json.loads(pathlib.Path(arq_qs).read_text(encoding='utf-8'))
    cap = pathlib.Path(pasta)
    meta = {}
    for m in cap.glob('meta-*.json'):
        meta |= {int(k): v for k, v in json.loads(m.read_text(encoding='utf-8')).items()}
    assert sorted(meta) == list(range(len(qs))), f'capturas faltando: {sorted(set(range(len(qs))) - set(meta))}'
    IMG.mkdir(parents=True, exist_ok=True)
    saida = []
    for n, q in enumerate(qs):
        m = meta[n]
        for nome in ('pag0', 'pag1', 'pag2'):
            ff('-i', str(cap / f'{n}-{nome}.png'), '-q:v', '2', str(IMG / f'{n}-{nome}.jpg'))
        for nome in ('rod0', 'rod1', 'folha'):
            (IMG / f'{n}-{nome}.png').write_bytes((cap / f'{n}-{nome}.png').read_bytes())
        d = datetime.date.fromisoformat(q['data'])
        saida.append({'n': n, 'data': f'{d:%d/%m}', 'semana': SEMANA[d.weekday()], 'disc': NOME[q['disc']], 'gab': q['gabarito'],
                      'nEnun': len(q['enunciado']), 'nExpl': len(q['explicacao']), 'a0': m['altura0'], 'a1': m['altura1'], 'a2': m['altura2'],
                      'certa': m['certa'], 'verificar': m['verificar'], 'folha': m['folha']})
    DADOS.write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding='utf-8')
    print(DADOS, len(saida), 'questões')


# Enunciados que a regra geral não lê bem (fórmulas, listas de números): texto falado escrito à mão.
FALA_MANUAL = {
    6: 'A sequência dez, doze, dezesseis, vinte e quatro, e assim por diante, segue um padrão lógico e desta forma o próximo elemento da sequência é igual a:',
    12: 'Uma caixa de água retangular tem dimensões de um metro e meio de comprimento, um metro de largura e um metro e vinte de altura. Com base nestas informações o volume em litros deste caixa é igual a:',
    20: 'Uma das formas comuns de fazer concreto é a um, dois, três: uma parte de cimento, duas partes de areia e três partes de pedra brita. Considerando que foram utilizadas vinte partes de areia para preparar uma quantidade de concreto, quantas partes de pedra brita devem ser colocadas utilizando a proporção acima mencionada?',
    28: 'A função R de x igual a menos dois x ao quadrado, mais mil x, tem seu ponto de máximo quando o valor de x é igual a:',
    46: 'A sequência três, sete, onze, quinze, dezenove, e assim por diante, segue um padrão lógico. Esta sequência possui um termo geral, onde para cada valor de n atribuído, gera um dos elementos da sequência. Considerando estas informações, o termo geral desta sequência é igual a:',
    51: 'A secretaria de saúde do município xis registrou o número de atendimentos realizados ao longo de cinco dias seguidos na primeira semana de abril. Os valores foram: sessenta e dois, quarenta e seis, cinquenta e oito, cinquenta e quatro e quarenta e quatro. Com base nestes dados, o valor da média e da mediana de atendimentos, respectivamente, é igual a:',
    53: 'Em um campeonato de futsal o jogador Matheus marcou, respectivamente, três, dois, um, quatro, dois e três gols nos primeiros seis jogos que sua equipe disputou. Com base nestas rodadas iniciais, a média de gols deste jogador é igual a:',
    66: 'Uma taxa que todo contribuinte paga é dada pela função P de x igual a quatrocentos e cinquenta, mais dois vírgula cinco x. Se pago em dia, o valor é de quatrocentos e cinquenta reais, onde x representa a quantidade de dias pagos em atraso. Se um contribuinte pagou no total quinhentos e cinquenta reais, o número de dias de atraso neste pagamento foi de:',
}
SIGLAS = {'RPC TV': 'erre pê cê tevê', 'RIC TV': 'ríqui tevê', 'TV Globo': 'tevê Globo', '(OMS)': '', 'carrosbombas': 'carros-bombas',
          'forçatarefa': 'força-tarefa', 'normapadrão': 'norma-padrão', 'município X': 'município xis', 'empresa X': 'empresa xis',
          '2º opção': 'segunda opção', '2ª opção': 'segunda opção', ' (03)': ''}
FRACAO = {'2/3': 'dois terços', '3/4': 'três quartos'}


def falado(n: int, enunciado: str) -> str:
    """Enunciado como a voz deve ler: sem marcação, dinheiro e unidades por extenso, maiúsculas de ênfase em minúsculas."""
    import sys
    sys.path.insert(0, str(RAIZ / 'scripts'))
    from fala import preparar
    if n in FALA_MANUAL:
        return FALA_MANUAL[n]
    t = enunciado.replace('**', '').replace('“', '"').replace('”', '"')
    for de, para in (SIGLAS | FRACAO).items():
        t = t.replace(de, para)
    t = re.sub(r'_{3,}', 'lacuna', t)
    t = re.sub(r'R\$ ?([\d.]+),(\d\d)', lambda m: f"{m[1]} reais" + ('' if m[2] == '00' else f' e {int(m[2])} centavos'), t)
    t = re.sub(r'(\d) x (\d)', r'\1 por \2', t)
    for de, para in ((r'cm3\b', 'centímetros cúbicos'), (r'(?<=\d) cm\b', ' centímetros'), (r'(?<=\d) ml\b', ' mililitros'),
                     (r'(?<=\d) [Kk]m\b', ' quilômetros')):
        t = re.sub(de, para, t)
    t = re.sub(r'\b[A-ZÁÉÍÓÚÂÊÔÃÕÇ]{4,}\b', lambda m: m[0].lower(), t)  # CORRETA, INCORRETA: ênfase da prova, não sigla
    t = re.sub(r'\bN[ÃÂ]O\b', 'não', t)
    return preparar(t)


def falas(arq_qs: str) -> None:
    qs = json.loads(pathlib.Path(arq_qs).read_text(encoding='utf-8'))
    arq = RAIZ / 'roteiros' / 'respdia.json'
    r = json.loads(arq.read_text(encoding='utf-8'))
    r['falas'] = {k: v for k, v in r['falas'].items() if not k.startswith('q')} | {f'q{n}': [falado(n, q['enunciado'])] for n, q in enumerate(qs)}
    arq.write_text(json.dumps(r, ensure_ascii=False, indent=2), encoding='utf-8')
    for n in range(len(qs)):
        print(n, r['falas'][f'q{n}'][0])


if __name__ == '__main__':
    if sys.argv[1] == 'dados':
        dados(sys.argv[2], sys.argv[3])
    elif sys.argv[1] == 'falas':
        falas(sys.argv[2])
