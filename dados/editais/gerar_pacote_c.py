"""
Gera o pacote do edital (D53, D74, D77) de um concurso a partir de `dados/editais/<slug>/edital.json`.

O `edital.json` é conferido à mão contra os PDFs da mesma pasta (valores, vagas, requisitos e datas). Este
script só transforma: escreve em `packages/shared/src/editais/<pasta>/` os arquivos cargos.ts,
textos.gerado.ts, editalPublico.ts, pacote.ts, montagem.ts, index.ts e edital.test.ts.

Uso (na raiz do repositório):
    python -I -X utf8 dados/editais/gerar_pacote_c.py <pasta> [<pasta>...]

Lote C: igual ao gerar_pacote.py, mais `nomeConcurso` (nome do concurso na montagem, para processo
seletivo e órgão que não é prefeitura nem câmara) e `orgaoCurto` opcionais no edital.json, e chaves de
prova fora dos 4 níveis do schema público (as matérias vão no cargo).

Formato do edital.json: as chaves de `EditalPublico` (packages/shared/src/editais/editalPublico.ts), menos
`cargos`, mais:
  pasta, constante ("PINHAIS"), municipio, uf, ano, dataProva, camara (bool), banca (nome canônico do
  banco), cadastroReserva (bool),
  cargos: [{codigo, nome, nivel, vagas (int|null), vagasTexto?, salario, carga, taxa, requisitos, fases,
            materias?, prova? (chave em `provas` do app), area, profissoes, especificos}],
  comuns: {<nível>: {<matéria>: <conteúdo>}}.
As matérias viram os 4 blocos do app pelo nome: Português, Matemática/Raciocínio, Específicos; o resto
(Informática, Gerais, Legislação, Atualidades...) vai para `gerais`. O peso do bloco é o total ÷ questões,
escalado para a prova somar 10 pontos.
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
NIVEIS = ('fundamental', 'medio', 'tecnico', 'superior')  # NIVEIS_EDITAL do editalPublico.ts
EDITAIS = RAIZ / 'packages/shared/src/editais'


def sem_acento(s: str) -> str:
    return unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()


def bloco(materia: str) -> str:
    n = sem_acento(materia)
    if 'especific' in n:
        return 'especificos'
    if 'portugues' in n or 'lingua materna' in n:
        return 'portugues'
    if 'matemat' in n or 'raciocinio' in n or 'logic' in n:
        return 'matematica'
    return 'gerais'


def blocos(materias: list) -> dict:
    soma: dict = {}
    for m in materias:
        if not m['questoes']:
            continue
        b = soma.setdefault(bloco(m['nome']), {'questoes': 0, 'total': 0.0, 'sem_valor': False})
        b['questoes'] += m['questoes']
        if m.get('total') is None:
            b['sem_valor'] = True
        else:
            b['total'] += m['total']
    # O app conta a prova em 10 pontos (montagens.test.ts): os pesos são escalados, sem mudar a proporção.
    if any(v['sem_valor'] for v in soma.values()):
        for v in soma.values():
            v['total'] = float(v['questoes'])
    escala = 10 / sum(v['total'] for v in soma.values())
    return {k: {'questoes': v['questoes'], 'peso': round(v['total'] * escala / v['questoes'], 6)} for k, v in soma.items()}


def ts(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, indent=2)


def gerar(slug: str) -> None:
    pasta_dados = RAIZ / 'dados/editais' / slug
    d = json.loads((pasta_dados / 'edital.json').read_text(encoding='utf-8', newline='\n'))
    X = d['constante']
    pasta = EDITAIS / d['pasta']
    pasta.mkdir(exist_ok=True)
    niveis = {p['nivel']: p['materias'] for p in d['provas']}
    # `divisao`: matérias só para o app, quando o edital dá um total para várias disciplinas juntas (Cuiabá).
    divisao = {p['nivel']: p.pop('divisao', p['materias']) for p in d['provas']}
    cidade = d['municipio']
    pref = re.sub(r'[^a-z0-9]+', '-', sem_acento(cidade)).strip('-')
    orgao_curto = d.get('orgaoCurto') or f"{'Câmara' if d.get('camara') else 'Prefeitura'} de {cidade}-{d['uf']}"
    nome_concurso = d.get('nomeConcurso') or f"Concurso da {orgao_curto} {d['ano']}/{(d['ano'] + 1) % 100:02d}"
    cr = d.get('cadastroReserva', False)

    provas_app: dict = {}
    cargos_app, cargos_edital, especificos = [], [], {}
    codigos, nomes = set(), set()
    for c in d['cargos']:
        assert c['codigo'] not in codigos and c['nome'] not in nomes, c['nome']
        codigos.add(c['codigo'])
        nomes.add(c['nome'])
        assert c['area'] and c['profissoes'], c['nome']
        if c.get('materias'):
            prova = f"c{c['codigo']}"
            provas_app[prova] = blocos(c['materias'])
        else:
            prova = c.get('prova', c['nivel'])
            assert prova in niveis, (c['nome'], prova)
            provas_app.setdefault(prova, blocos(divisao[prova]))
        cargos_app.append({
            'codigo': c['codigo'], 'nome': c['nome'], 'area': c['area'], 'profissoes': c['profissoes'],
            'escolaridade': c['nivel'], 'vagas': c['vagas'], 'prova': prova,
            'comuns': c.get('comuns', prova if prova in d['comuns'] else c['nivel']),
        })
        vagas = re.sub(r'\s*\+\s*', ' + ', (c.get('vagasTexto') or '').replace('*', '')).strip() or (
            'CR' if c['vagas'] is None else f"{c['vagas']:02d}{' + CR' if cr else ''}")
        e = {k: c[k] for k in ('nome', 'nivel', 'salario', 'carga', 'taxa', 'requisitos') if c.get(k)}
        e = {'codigo': str(c['codigo']), **e, 'vagas': vagas, 'fases': c.get('fases', [])}
        for k in ('notaMinima', 'materias'):
            if c.get(k):
                e[k] = c[k]
        if prova not in NIVEIS and 'materias' not in e:
            e['materias'] = niveis[prova]  # chave de prova fora dos 4 níveis do schema público: matérias vão no cargo
        cargos_edital.append(e)
        especificos[str(c['codigo'])] = c.get('especificos', '')
        assert cargos_app[-1]['comuns'] in d['comuns'], (c['nome'], cargos_app[-1]['comuns'])

    edital = {k: d[k] for k in ('orgao', 'numero', 'banca', 'publicacao', 'regime', 'validade', 'links',
                                'cronograma', 'inscricoes', 'aviso') if d.get(k)}
    edital['cargos'] = cargos_edital
    edital['provas'] = [p for p in d['provas'] if p['nivel'] in NIVEIS]
    if d.get('notaMinima'):
        edital['notaMinima'] = d['notaMinima']
    edital['retificacoes'] = d.get('retificacoes', [])

    cab = f"/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/{slug}/edital.json. Não edite à mão. */\n"
    linhas = ',\n'.join('  ' + json.dumps({k: v for k, v in c.items() if k != 'comuns'}, ensure_ascii=False)
                        for c in cargos_app)
    (pasta / 'cargos.ts').write_text(
        cab + "import type { CargoDoEdital } from '../montagem.js';\n\n"
        f"/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */\n"
        f"export const PROVAS_{X} = {ts(provas_app)} as const;\n\n"
        f"export const CARGOS_{X}: readonly CargoDoEdital<keyof typeof PROVAS_{X}>[] = [\n{linhas},\n];\n\n"
        f"/** Conteúdo comum de cada cargo (chave em COMUNS_{X}). */\n"
        f"export const COMUNS_DO_CARGO_{X}: Readonly<Record<number, string>> = "
        f"{ts({str(c['codigo']): c['comuns'] for c in cargos_app})};\n",
        encoding='utf-8', newline='\n')
    (pasta / 'textos.gerado.ts').write_text(
        cab + f"export const COMUNS_{X}: Readonly<Record<string, Readonly<Record<string, string>>>> = {ts(d['comuns'])};\n\n"
        f"export const ESPECIFICOS_{X}: Readonly<Record<number, string>> = {ts(especificos)};\n",
        encoding='utf-8', newline='\n')
    (pasta / 'editalPublico.ts').write_text(
        cab + "import type { EditalPublico } from '../editalPublico.js';\n\n"
        f"/** D77: edital público de {orgao_curto} ({d['banca']}), conferido nos PDFs de dados/editais/{slug}/. */\n"
        f"export const EDITAL_PUBLICO_{X}: EditalPublico = {ts(edital)};\n",
        encoding='utf-8', newline='\n')
    # D82: temas do edital (temas.ts) e autorais (autorais.ts) ficam em arquivos à mão, se existirem.
    tem_temas, tem_autorais = (pasta / 'temas.ts').exists(), (pasta / 'autorais.ts').exists()
    extras_imp = ''.join([
        f"import {{ ASSUNTOS_AUTORAIS_{X} }} from './autorais.js';\n" if tem_autorais else '',
        f"import {{ TEMAS_DO_EDITAL_{X} }} from './temas.js';\n" if tem_temas else '',
    ])
    autorais_val = f'ASSUNTOS_AUTORAIS_{X}' if tem_autorais else '{}'
    temas_val = f'TEMAS_DO_EDITAL_{X}' if tem_temas else '{}'
    (pasta / 'pacote.ts').write_text(
        cab + "import { porCodigo } from '../montagem.js';\n"
        "import type { PacoteEdital } from '../pacote.js';\n"
        f"import {{ CARGOS_{X} }} from './cargos.js';\n"
        f"import {{ EDITAL_PUBLICO_{X} }} from './editalPublico.js';\n"
        f"{extras_imp}\n"
        f"export const PACOTE_{X}_{d['ano']}: PacoteEdital = {{\n"
        f"  slug: '{d['slug']}',\n"
        f"  cargos: CARGOS_{X},\n"
        f"  areaDoCargo: porCodigo(CARGOS_{X}, 'area'),\n"
        f"  profissoesDoCargo: porCodigo(CARGOS_{X}, 'profissoes'),\n"
        f"  assuntosAutorais: {autorais_val},\n"
        f"  unidadeLeisLocais: {{\n    prefixo: '{pref}-',\n    chave: 'trilha:leis-{pref}',\n"
        f"    titulo: 'Leis de {cidade}',\n    area: 'administrativo',\n    ordem: 19,\n  }},\n"
        f"  temasDoEdital: {temas_val},\n"
        f"  bancasDoConcurso: ['{d['banca']}'],\n"
        f"  edital: EDITAL_PUBLICO_{X},\n}};\n",
        encoding='utf-8', newline='\n')
    link = d['links'][0]
    (pasta / 'montagem.ts').write_text(
        cab + "import { montarCargo, type MontagemConcurso } from '../montagem.js';\n"
        f"import {{ CARGOS_{X}, COMUNS_DO_CARGO_{X}, PROVAS_{X} }} from './cargos.js';\n"
        f"import {{ EDITAL_PUBLICO_{X} }} from './editalPublico.js';\n"
        f"import {{ COMUNS_{X}, ESPECIFICOS_{X} }} from './textos.gerado.js';\n\n"
        f"export const MONTAGEM_{X}_{d['ano']}: MontagemConcurso = {{\n"
        f"  slug: '{d['slug']}',\n"
        f"  nome: {json.dumps(nome_concurso, ensure_ascii=False)},\n"
        f"  banca: '{d['banca']}',\n"
        f"  orgao: {json.dumps(d['orgao'], ensure_ascii=False)},\n"
        f"  municipio: {json.dumps(cidade, ensure_ascii=False)},\n"
        f"  uf: '{d['uf']}',\n  ano: {d['ano']},\n  dataProva: {json.dumps(d['dataProva'])},\n"
        f"  links: [{json.dumps(link, ensure_ascii=False)}],\n"
        f"  cargos: CARGOS_{X}.map((c) =>\n"
        f"    montarCargo(c, PROVAS_{X}, COMUNS_{X}[COMUNS_DO_CARGO_{X}[c.codigo]!]!, ESPECIFICOS_{X}[c.codigo]!),\n"
        f"  ),\n  edital: EDITAL_PUBLICO_{X},\n}};\n",
        encoding='utf-8', newline='\n')
    (pasta / 'index.ts').write_text(
        cab + "export * from './cargos.js';\nexport * from './pacote.js';\nexport * from './editalPublico.js';\n",
        encoding='utf-8', newline='\n')
    total = sum(c['vagas'] or 0 for c in cargos_app)
    (pasta / 'edital.test.ts').write_text(
        cab + "import { describe, expect, it } from 'vitest';\n"
        "import { AREAS_CARGO } from '../../dominio.js';\n"
        "import { PROFISSOES } from '../../profissoes.js';\n"
        "import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';\n"
        "import { pacoteDoConcurso } from '../index.js';\n"
        "import { MONTAGENS } from '../montagens.js';\n"
        f"import {{ CARGOS_{X} }} from './cargos.js';\n\n"
        f"describe('edital de {orgao_curto} ({d['banca']})', () => {{\n"
        f"  it('passa no schema, com {len(cargos_app)} cargos e {total} vagas imediatas', () => {{\n"
        f"    const p = pacoteDoConcurso('{d['slug']}')!;\n"
        f"    const e = EditalPublicoSchema.parse(p.edital);\n"
        f"    expect(e.cargos).toHaveLength({len(cargos_app)});\n"
        f"    expect(CARGOS_{X}).toHaveLength({len(cargos_app)});\n"
        f"    expect(totalDeVagas(e)).toBe({total});\n"
        f"    expect(CARGOS_{X}.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe({total});\n"
        f"    expect(p.bancasDoConcurso).toEqual(['{d['banca']}']);\n"
        "  });\n\n"
        "  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {\n"
        f"    const m = MONTAGENS.find((x) => x.slug === '{d['slug']}')!;\n"
        f"    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_{X}.map((c) => c.nome));\n"
        f"    for (const c of CARGOS_{X}) {{\n"
        "      expect(AREAS_CARGO, c.nome).toContain(c.area);\n"
        "      expect(c.profissoes.length, c.nome).toBeGreaterThan(0);\n"
        "      expect(new Set(c.profissoes).size, c.nome).toBe(c.profissoes.length);\n"
        "      for (const x of c.profissoes) expect(PROFISSOES, c.nome).toContain(x);\n"
        "    }\n"
        "    for (const c of m.cargos) {\n"
        "      expect(c.conteudoProgramatico, c.nome).not.toContain('undefined');\n"
        "      const d = c.distribuicao;\n"
        "      expect(d.portugues + d.matematica + d.gerais + d.especificos, c.nome).toBeGreaterThan(0);\n"
        "    }\n"
        "  });\n});\n",
        encoding='utf-8', newline='\n')
    registrar(EDITAIS / 'index.ts', f"PACOTE_{X}_{d['ano']}", f"./{d['pasta']}/pacote.js", 'EDITAIS')
    registrar(EDITAIS / 'montagens.ts', f"MONTAGEM_{X}_{d['ano']}", f"./{d['pasta']}/montagem.js", 'MONTAGENS')
    print(f'{slug}: {len(cargos_app)} cargos, {total} vagas → {pasta.relative_to(RAIZ)}')


def registrar(arquivo: Path, nome: str, de: str, lista: str) -> None:
    """Põe o import e a entrada no fim da lista do registro (se ainda não estiverem)."""
    t = arquivo.read_text(encoding='utf-8', newline='\n')
    if nome in t:
        return
    imports = list(re.finditer(r"^import .*;\n", t, re.M))
    t = t[:imports[-1].end()] + f"import {{ {nome} }} from '{de}';\n" + t[imports[-1].end():]
    t = re.sub(rf"(export const {lista}: [^=]+= \[\n(?:  .*\n)*?)(\](?:\.map\(comBiblioteca\))?;)", rf"\1  {nome},\n\2", t, count=1)
    assert nome + ',' in t, arquivo
    arquivo.write_text(t, encoding='utf-8', newline='\n')


for s in sys.argv[1:]:
    gerar(s)
