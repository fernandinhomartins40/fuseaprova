"""
Conteúdo programático de Belmonte-SC (AMEOSC), tirado do Anexo II do Concurso 009/2026 e do Processo
Seletivo 010/2026, sem nada digitado à mão.
Uso (raiz do repositório): python -I -X utf8 dados/editais/belmonte-2026/gerar.py
Saída: packages/shared/src/editais/belmonte2026/textos.gerado.ts
"""
import json
import re
from pathlib import Path

import pymupdf

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
SAIDA = RAIZ / 'packages/shared/src/editais/belmonte2026/textos.gerado.ts'
EDITAIS = {
    'edital-concurso-009-2026.pdf': {
        'ENFERMEIRO': 101, 'PROFESSOR DE EDUCAÇÃO FÍSICA': 102, 'PROFISSIONAL DE APOIO ESCOLAR': 103,
        'TÉCNICO EM ENFERMAGEM': 104, 'AUXILIAR ADMINISTRATIVO': 105,
        'OPERADOR DE EQUIPAMENTOS RODOVIÁRIOS (CNH CATEGORIA C)': 106},
    'edital-processo-seletivo-010-2026.pdf': {'FISIOTERAPEUTA': 201, 'AGENTE COMUNITÁRIO DE SAÚDE': 202},
}
COMUNS = {'LÍNGUA PORTUGUESA': 'Língua Portuguesa', 'CONHECIMENTOS GERAIS': 'Conhecimentos Gerais'}


def limpa(linhas):
    # O PDF hifeniza no fim da linha ("argu-\nmentativo").
    return re.sub(r'\s+', ' ', re.sub(r'(\w)- ?\n\s*(?=[a-záéíóúâêôãõç])', r'\1', '\n'.join(linhas))).strip()


comuns, especificos = {}, {}
for pdf, codigos in EDITAIS.items():
    t = ''.join(p.get_text() for p in pymupdf.open(AQUI / pdf))
    t = t[t.rindex('ANEXO II – CONTEÚDO PROGRAMÁTICO'):t.rindex('ANEXO III – ATRIBUIÇÕES')]
    nivel, titulo, corpo = {}, None, []

    def fechar():
        if titulo in COMUNS:
            nivel[COMUNS[titulo]] = limpa(corpo)
        elif titulo in codigos:
            especificos[codigos[titulo]] = limpa(corpo)
            comuns[codigos[titulo]] = dict(nivel)

    for linha in t.split('\n'):
        l = linha.strip()
        if re.fullmatch(r'Página \d+ de \d+', l):
            continue
        cab = l.rstrip(':').strip()
        if cab in COMUNS or cab in codigos or cab.startswith(('CONTEÚDO PROGRAMÁTICO', 'CONHECIMENTOS ESPECÍFICOS')):
            fechar()
            titulo, corpo = cab, []
        else:
            corpo.append(l)
    fechar()
    assert set(codigos.values()) <= set(especificos), pdf
SAIDA.write_text(
    '/* Gerado por dados/editais/belmonte-2026/gerar.py a partir dos PDFs do edital. Não edite à mão. */\n'
    f'export const COMUNS_BELMONTE: Readonly<Record<number, Readonly<Record<string, string>>>> = {json.dumps(comuns, ensure_ascii=False, indent=2)};\n\n'
    f'export const ESPECIFICOS_BELMONTE: Readonly<Record<number, string>> = {json.dumps(especificos, ensure_ascii=False, indent=2)};\n', encoding='utf-8', newline='\n')
print({k: (len(v), list(comuns[k])) for k, v in especificos.items()})
