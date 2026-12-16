"""
Gera o conteúdo programático do Edital 011/2026 de Itapema-SC (FURB) a partir dos PDFs desta pasta,
sem nada digitado à mão: as matérias comuns de cada nível (Anexos III a V) e os conhecimentos
específicos de cada cargo, mais os da Errata 01 (Arquiteto e Engenheiro Civil).

Uso (na raiz do repositório):
    python -I -X utf8 dados/editais/itapema-2026/gerar.py

Saída: packages/shared/src/editais/itapema2026/textos.gerado.ts
"""
import json
import re
from pathlib import Path

import pymupdf

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
SAIDA = RAIZ / 'packages/shared/src/editais/itapema2026/textos.gerado.ts'

RODAPE = re.compile(r'(?:PREFEITURA MUNICIPAL DE ITAPEMA|MUNICÍPIO DE ITAPEMA)\s*\n\s*CONCURSO PÚBLICO\s*\n\s*EDITAL N\.º 011/2026\s*\n(?:\s*\n)*\s*UNIVERSIDADE REGIONAL DE BLUMENAU\s*\n(?:\s*\n)*\s*Página \d+ de \d+\s*\n')

# Título no PDF → código do cargo (cargos.ts).
CODIGOS = {
    'AGENTE DE PREPARAÇÃO DE ALIMENTOS': 1222, 'MOTORISTA ÔNIBUS': 1141, 'AGENTE ADMINISTRATIVO': 1162,
    'AGENTE COMUNITÁRIO DE SAÚDE': 9010, 'AGENTE DE COMBATE DE ENDEMIAS': 9011,
    'AUXILIAR DE CONSULTÓRIO ODONTOLÓGICO': 1195, 'AUXILIAR DE SALA': 1202,
    'TÉCNICO EM PROTEÇÃO E DEFESA CIVIL': 1219, 'TÉCNICO EM SAÚDE BUCAL': 1206,
    'ADVOGADO – CREAS/SUAS': 9037, 'ARQUITETO': 1153, 'CONTADOR': 1026, 'ENGENHEIRO CIVIL': 1156,
    'FISCAL DE VIGILÂNCIA SANITÁRIA': 1184, 'FISIOTERAPEUTA': 1157, 'MÉDICO ENDOCRINOLOGISTA': 1231,
    'MÉDICO NEUROLOGISTA': 1234, 'MÉDICO NEUROPEDIATRA': 1235, 'MÉDICO PSIQUIATRA': 1239,
    'MÉDICO REUMATOLOGISTA': 1240, 'TÉCNICO EM TURISMO E HOTELARIA': 1160,
    'TERAPEUTA OCUPACIONAL': 1194, 'VETERINÁRIO': 1161,
    'PROFESSOR DE CIÊNCIAS – 6º/9º': 1196, 'PROFESSOR ED. FÍSICA': 1146,
    'PROFESSOR ESPANHOL – 6º/9º': 1198, 'PROFESSOR INTÉRPRETE DE LIBRAS': 9021,
}
MATERIAS = ('LÍNGUA PORTUGUESA', 'RACIOCÍNIO LÓGICO E MATEMÁTICO', 'INFORMÁTICA BÁSICA', 'CONHECIMENTOS GERAIS')


def texto(pdf: Path) -> str:
    return RODAPE.sub('', ''.join(p.get_text() for p in pymupdf.open(pdf)))


def limpa(s: str) -> str:
    return re.sub(r'\s+', ' ', s).strip()


def blocos(t: str) -> list[tuple[str, str]]:
    """[(título, texto)]: um título é uma linha só em maiúsculas (ou matéria "(para todos os cargos)")."""
    saida, titulo, corpo = [], None, []
    for linha in t.split('\n'):
        l = linha.strip()
        m = re.match(r'^(%s)\s*\(para todos os cargos\)$' % '|'.join(MATERIAS), l)
        cab = m.group(1) if m else (l if l and l.upper() == l and re.search(r'[A-ZÁÉÍÓÚ]{4}', l) and not re.search(r'\d{3}', l) else None)
        if cab:
            if titulo:
                saida.append((titulo, limpa(' '.join(corpo))))
            titulo, corpo = limpa(cab), []
        else:
            corpo.append(l)
    if titulo:
        saida.append((titulo, limpa(' '.join(corpo))))
    return saida


def main():
    t = texto(AQUI / 'edital-011-2026.pdf')
    inicio = t.index('CONTEÚDO PROGRAMÁTICO – NÍVEL FUNDAMENTAL', t.index('ANEXO III', t.index('ANEXO V') + 10))
    anexos = t[inicio:]
    partes = re.split(r'ANEXO (?:IV|V)\s*\n', anexos)
    assert len(partes) == 3, len(partes)
    comuns, especificos = {}, {}
    for nivel, parte in zip(('fundamental', 'medio', 'superior'), partes):
        comuns[nivel] = {}
        for titulo, corpo in blocos(parte):
            if titulo in MATERIAS:
                comuns[nivel][titulo.capitalize()] = re.sub(r'\s*CONHECIMENTOS ESPECÍFICOS \(.*$', '', corpo)
            elif titulo in CODIGOS:
                especificos[CODIGOS[titulo]] = corpo
    errata = texto(AQUI / 'errata-01.pdf')
    for titulo, corpo in blocos(errata[errata.index('Anexo V'):]):
        if titulo in ('ARQUITETO', 'ENGENHEIRO CIVIL'):
            # O fecho da errata ("4. Permanecem inalteradas...") vem colado no último cargo.
            especificos[CODIGOS[titulo]] = re.sub(r'(no serviço público\.).*$', r'\1', corpo)
    faltam = sorted(set(CODIGOS.values()) - set(especificos))
    assert not faltam, f'Sem conteúdo específico: {faltam}'
    for n, m in comuns.items():
        assert {'Língua portuguesa', 'Raciocínio lógico e matemático', 'Conhecimentos gerais'} <= set(m), (n, list(m))
    SAIDA.write_text(
        '/* Gerado por dados/editais/itapema-2026/gerar.py a partir dos PDFs do edital. Não edite à mão. */\n'
        f'export const COMUNS_ITAPEMA = {json.dumps(comuns, ensure_ascii=False, indent=2)} as const;\n\n'
        f'export const ESPECIFICOS_ITAPEMA: Readonly<Record<number, string>> = {json.dumps({str(k): v for k, v in sorted(especificos.items())}, ensure_ascii=False, indent=2)};\n',
        encoding='utf-8')
    print(f'{SAIDA.relative_to(RAIZ)}: {len(especificos)} cargos, níveis {list(comuns)}')


main()
