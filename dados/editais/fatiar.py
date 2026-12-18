"""
Ajuda dos scripts `dados/editais/<slug>/edital.py` (lote B): lê o texto dos PDFs e recorta o conteúdo
programático entre títulos, sem nada digitado à mão. Cada `edital.py` monta o `edital.json` que o
`gerar_pacote.py` transforma no pacote do app.
"""
import json
import re
import subprocess
from pathlib import Path


def texto_pdf(pdf: Path, layout: bool = False, paginas: tuple[int, int] | None = None) -> str:
    args = ['pdftotext', '-enc', 'UTF-8', *(['-layout'] if layout else [])]
    if paginas:
        args += ['-f', str(paginas[0]), '-l', str(paginas[1])]
    return subprocess.run([*args, str(pdf), '-'], capture_output=True, check=True).stdout.decode('utf-8')


def limpa(s: str) -> str:
    return re.sub(r'\s+', ' ', s).strip()


def fatiar(t: str, titulos: list[tuple[str, str]], fim: str, rodape: str | None = None) -> dict[str, str]:
    """{chave: texto} entre títulos seguidos. `titulos` = [(chave, regex do título)], na ordem do PDF;
    o texto de cada um vai do fim do título até o próximo título (ou até `fim`)."""
    if rodape:
        t = re.sub(rodape, ' ', t)
    pos, saida, i = [], {}, 0
    for chave, rx in titulos:
        m = re.compile(rx).search(t, i)
        assert m, f'título não achado: {chave} ({rx})'
        pos.append((chave, m.start(), m.end()))
        i = m.end()
    m = re.compile(fim).search(t, i)
    assert m, f'fim não achado: {fim}'
    for k, (chave, _, fim_titulo) in enumerate(pos):
        ate = pos[k + 1][1] if k + 1 < len(pos) else m.start()
        saida[chave] = limpa(t[fim_titulo:ate])
        assert saida[chave], f'vazio: {chave}'
    return saida


def gravar(pasta: Path, d: dict) -> None:
    (pasta / 'edital.json').write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    print(f"{d['slug']}: {len(d['cargos'])} cargos, {sum(c['vagas'] or 0 for c in d['cargos'])} vagas")


def m(nome: str, questoes: int, valor: float | None) -> dict:
    """Matéria da prova."""
    return {'nome': nome, 'questoes': questoes, 'valor': valor,
            'total': None if valor is None else round(questoes * valor, 2)}
