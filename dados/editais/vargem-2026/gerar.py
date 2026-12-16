"""
Conteúdo programático de Vargem-SC (FEPESE), tirado do Anexo 2 do Edital 001/2026 (com a Retificação 01),
sem nada digitado à mão. Os códigos vêm de vargem2026/cargos.ts.
Uso (raiz do repositório): python -I -X utf8 dados/editais/vargem-2026/gerar.py
Saída: packages/shared/src/editais/vargem2026/textos.gerado.ts
"""
import json
import re
from pathlib import Path

import pymupdf

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
PASTA = RAIZ / 'packages/shared/src/editais/vargem2026'
MATERIAS = ('Língua Portuguesa', 'Higiene e Segurança no Trabalho', 'Conhecimentos Gerais', 'Legislação Municipal',
            'Noções de Matemática e Informática')
CABECALHO = re.compile(r'MUNICÍPIO DE VARGEM|CONCURSO PÚBLICO •|SECRETARIA MUNICIPAL DE ADMINISTRAÇÃO E FINANÇAS|https://2026cpvargem|'
                       r'TR01 Alterado|\d+ de \w+ de 2026$|Página \d+ de \d+$')

cargos = {}
for cod, nome in re.findall(r"codigo: (\d+), nome: '([^']+)'", (PASTA / 'cargos.ts').read_text(encoding='utf-8')):
    cargos.setdefault(re.sub(r' \(Categoria .\)', '', nome).lower(), []).append(int(cod))
t = ''.join(p.get_text() for p in pymupdf.open(AQUI / 'edital-001-2026-com-retificacao-1.pdf'))
t = t[t.rindex('ANEXO 2 PROGRAMAS DAS PROVAS'):t.rindex('ANEXO 3 ATRIBUIÇÕES')]
comuns, especificos, nivel, titulo, corpo = {}, {}, {}, None, []


def fechar():
    texto = re.sub(r'\s+', ' ', ' '.join(corpo)).strip()
    if titulo in MATERIAS:
        nivel[titulo] = texto
    elif titulo and titulo.lower() in cargos:
        for c in cargos[titulo.lower()]:
            especificos[c], comuns[c] = texto, dict(nivel)


for linha in t.split('\n'):
    l = linha.strip()
    if not l or CABECALHO.search(l):
        continue
    if 'Cargos com exigência' in l:  # vem com um marcador na frente
        fechar()
        nivel, titulo, corpo = {}, None, []
    elif l in MATERIAS or l.lower() in cargos or l.startswith('Questões de Conhecimentos'):
        fechar()
        titulo, corpo = l, []
    else:
        corpo.append(l)
fechar()
faltam = sorted({c for v in cargos.values() for c in v} - set(especificos))
assert not faltam, f'sem conteúdo: {faltam}'
(PASTA / 'textos.gerado.ts').write_text(
    '/* Gerado por dados/editais/vargem-2026/gerar.py a partir do PDF do edital. Não edite à mão. */\n'
    f'export const COMUNS_VARGEM: Readonly<Record<number, Readonly<Record<string, string>>>> = {json.dumps(comuns, ensure_ascii=False, indent=2)};\n\n'
    f'export const ESPECIFICOS_VARGEM: Readonly<Record<number, string>> = {json.dumps(especificos, ensure_ascii=False, indent=2)};\n', encoding='utf-8', newline='\n')
for c in (101, 201, 301):
    print(c, {k: len(v) for k, v in comuns[c].items()})
print(len(especificos), 'cargos; menor', min((len(v), k) for k, v in especificos.items()), 'maior', max((len(v), k) for k, v in especificos.items()))
