"""Monta dados/concursos-campanha.json: os dados de cada concurso do plano de lançamento, para o molde dos vídeos.

    python scripts/concursos_dados.py            # lê a produção (só leitura, ssh fuseaprova-vps) e o plano
    python scripts/concursos_dados.py --cache    # usa a última leitura da produção (tmp/producao-concursos.json)

Fontes: tabela concursos (coluna edital) e cargos da produção, dados/editais/<slug>/edital.json da raiz do repositório
e o calendário de docs/marketing/PLANO-LANCAMENTO-CONCURSOS.md (nível, anúncios e "R$ 197 até").
O que não dá para confirmar fica com "conferir": true e o motivo em "avisos"; nada é inventado.
"""
import json
import pathlib
import re
import subprocess
import sys
import urllib.request

RAIZ = pathlib.Path(__file__).resolve().parent.parent
REPO = RAIZ.parent.parent
CACHE = RAIZ / 'tmp' / 'producao-concursos.json'
SAIDA = RAIZ / 'dados' / 'concursos-campanha.json'
SQL = ("select json_agg(json_build_object('slug',slug,'nome',nome,'municipio',municipio,'uf',uf,'orgao',orgao,'banca',banca,"
       "'data_prova',data_prova,'edital',edital,'cargos',(select json_agg(json_build_object('nome',g.nome,'escolaridade',"
       "g.escolaridade,'vagas',g.vagas) order by g.ordem) from cargos g where g.concurso_id=c.id and g.ativo))) "
       "from concursos c where venda='vendendo'")
ESTADOS = {'SC': 'Santa Catarina', 'PR': 'Paraná', 'RS': 'Rio Grande do Sul', 'SP': 'São Paulo', 'MG': 'Minas Gerais',
           'MT': 'Mato Grosso', 'MS': 'Mato Grosso do Sul', 'ES': 'Espírito Santo', 'RJ': 'Rio de Janeiro', 'DF': 'Distrito Federal', 'PB': 'Paraíba', 'CE': 'Ceará', 'BA': 'Bahia'}
ESCOLA = {'fundamental': 'Ensino fundamental', 'medio': 'Ensino médio', 'tecnico': 'Ensino técnico', 'superior': 'Ensino superior'}
OBJETIVA = re.compile(r'^(aplicação d[aeo]s? )?provas? (objetiva|teórico|escrita)')
# órgão que não segue "Prefeitura/Câmara de <cidade>"
ORGAOS = {
    'ima-sc-2026': dict(orgao='Instituto do Meio Ambiente de Santa Catarina', prep='do', curto='IMA-SC'),
    'furb-sc-2026': dict(orgao='Universidade Regional de Blumenau', prep='da', curto='FURB, em Blumenau'),
    'defensoria-df-2026': dict(orgao='Defensoria Pública do DF', prep='da', curto='Defensoria Pública do DF'),
}


def producao(cache: bool) -> list[dict]:
    if not cache:
        bruto = subprocess.run(['ssh', 'fuseaprova-vps', f'docker exec fuseaprova-postgres psql -U fuse -d fuse -At -c "{SQL}"'],
                               check=True, capture_output=True).stdout
        CACHE.parent.mkdir(exist_ok=True)
        CACHE.write_bytes(bruto)
    return json.loads(CACHE.read_text(encoding='utf-8'))


def ddmm(s: str) -> str:
    """'02/01' -> '2027-01-02' (dezembro é 2026; o resto, 2027)."""
    d, m = (int(x) for x in s.split('/'))
    return f'{2026 if m == 12 else 2027}-{m:02d}-{d:02d}'


def plano() -> dict[str, dict]:
    linhas = (REPO / 'docs' / 'marketing' / 'PLANO-LANCAMENTO-CONCURSOS.md').read_text(encoding='utf-8').splitlines()
    out = {}
    for l in linhas:
        c = [x.strip() for x in l.strip().strip('|').split('|')]
        if len(c) == 11 and re.fullmatch(r'[a-z][a-z0-9-]+', c[0]):
            ini, fim = c[5].split(' a ')
            out[c[0]] = dict(nivel=c[1], prova_plano=ddmm(c[2]), videos=[1, 4] if c[1] == 'C' else [1, 2, 3, 4, 5], anuncios=[ddmm(ini), ddmm(fim)],
                             r197_ate=ddmm(c[6]), cupom_grupo=[ddmm(x) for x in c[7].split(' a ')], verba_dia=int(c[9].replace('R$ ', '')))
    return out


def reais(s: str | None) -> float | None:
    m = re.search(r'R\$\s*([\d.]+,\d{2})', s or '')
    return float(m.group(1).replace('.', '').replace(',', '.')) if m else None


def vagas(v) -> int:
    if isinstance(v, int):
        return v
    m = re.match(r'\s*(\d+)', str(v or ''))
    return int(m.group(1)) if m else 0


def destaques(cargos: list[dict]) -> list[dict]:
    """3 cargos: o de maior salário de cada escolaridade (superior, médio/técnico, fundamental), completando pelos salários."""
    com = [c for c in cargos if c['salario']]
    ordem = sorted(com, key=lambda c: (c['vagas'] > 0, c['salario']), reverse=True)
    escolha: list[dict] = []
    for grupo in (['superior'], ['medio', 'tecnico'], ['fundamental']):
        for c in ordem:
            if c['nivel'] in grupo and c not in escolha:
                escolha.append(c)
                break
    for c in ordem:
        if len(escolha) >= 3:
            break
        if c not in escolha and c['nome'] not in [e['nome'] for e in escolha]:
            escolha.append(c)
    return sorted(escolha[:3], key=lambda c: -c['salario'])


def montar(c: dict, p: dict) -> dict:
    avisos: list[str] = []
    e = c['edital'] or {}
    local = REPO / 'dados' / 'editais' / c['slug'] / 'edital.json'
    if not e and local.exists():
        e = json.loads(local.read_text(encoding='utf-8'))
    if not e:  # editais que só existem no pacote do app (Vargem, Belmonte): a página pública mostra o mesmo edital
        with urllib.request.urlopen(f"https://www.fuseaprova.com.br/api/publico/concursos/{c['slug']}", timeout=30) as r:
            e = json.load(r).get('edital') or {}
    if not e:
        avisos.append('sem edital estruturado na produção nem em dados/editais: cargos e vagas vêm da tabela cargos; salários e inscrições a conferir no PDF')
    tipo = 'processo seletivo' if (c['slug'].endswith('-ps') or str(e.get('numero', '')).lower().startswith('processo') or c['nome'].startswith('Processo')) else 'concurso'
    cidade, uf = c['municipio'], c['uf']
    if c['slug'] in ORGAOS:
        o = ORGAOS[c['slug']]
        orgao, prep, curto = o['orgao'], o['prep'], o['curto']
    elif 'Câmara' in c['orgao']:
        orgao, prep, curto = f'Câmara de {cidade}', 'da', f'Câmara de {cidade}-{uf}'
    else:
        orgao, prep, curto = f'Prefeitura de {cidade}', 'da', f'Prefeitura de {cidade}-{uf}'
    alvo = f'{tipo} {prep} {orgao}'
    selo = f'{tipo.capitalize()} {prep} {curto}'

    if e.get('cargos'):
        cargos = [dict(nome=g['nome'], nivel=g.get('nivel'), vagas=vagas(g.get('vagas')), salario=reais(g.get('salario')), texto_salario=g.get('salario')) for g in e['cargos']]
    else:
        cargos = [dict(nome=g['nome'], nivel=g.get('escolaridade'), vagas=vagas(g.get('vagas')), salario=None, texto_salario=None) for g in (c['cargos'] or [])]
    if tipo == 'concurso':  # edital conjunto (Belmonte): os cargos do processo seletivo não são do concurso
        cargos = [g for g in cargos if '(Processo Seletivo)' not in g['nome']]
    for g in cargos:  # nome que o corte no parêntese deixaria só "Técnico" (Irapuã)
        if g['nome'].startswith('Técnico(a) de Referência'):
            g['nome'] = 'Técnico de Referência do CRAS'
    nomes = {g['nome'] for g in cargos}
    total_vagas = sum(g['vagas'] for g in cargos)
    if total_vagas == 0:
        avisos.append('nenhuma vaga imediata no edital (só cadastro reserva): o vídeo fala em cargos, não em vagas')
    dest = destaques(cargos)
    if len(dest) < 3:
        avisos.append(f'só {len(dest)} cargo(s) com salário: o vídeo 2 mostra só esses')

    insc = e.get('inscricoes') or {}
    prova = c['data_prova']
    if prova != p['prova_plano']:
        avisos.append(f'data da prova diferente: produção {prova}, plano {p["prova_plano"]}')
    for x in e.get('cronograma', []):
        t = x.get('texto', '').lower()
        if not OBJETIVA.match(t):
            continue
        if x.get('inicio') != prova:
            avisos.append(f'cronograma do edital diz "{x["texto"]}" em {x["inicio"]}, a produção diz {prova}')
        if x.get('provavel'):
            avisos.append(f'data da prova é provável no edital: "{x["texto"]}"')
    if not insc.get('fim'):
        avisos.append('fim das inscrições não confirmado')
    # inscrições que fecham antes dos anúncios: os vídeos falam só da prova (não é dúvida, é regra do molde)
    fala_inscricoes = bool(insc.get('fim')) and insc['fim'] >= p['anuncios'][0]
    return dict(
        slug=c['slug'], tipo=tipo, orgao=orgao, alvo=alvo, selo=selo, cidade=cidade, uf=uf, estado=ESTADOS.get(uf, uf),
        banca=(e.get('banca') or c['banca']).removeprefix('Instituto '),  # os roteiros dizem "a <banca>" edital=e.get('numero'),
        vagas=total_vagas, cargos=len(nomes),
        niveis=[ESCOLA[n] for n in ESCOLA if any(g['nivel'] == n for g in cargos)],
        destaques=[dict(nome=d['nome'], salario=d['salario'], texto_salario=d['texto_salario'], escolaridade=ESCOLA.get(d['nivel'] or '', d['nivel']), vagas=d['vagas']) for d in dest],
        inscricoes=dict(inicio=insc.get('inicio'), fim=insc.get('fim')), fala_inscricoes=fala_inscricoes, prova=prova,
        link=f'https://www.fuseaprova.com.br/concursos/{c["slug"]}',
        preco=dict(lancamento=197, cheio=297, parcelas=6), **p,
        pronuncia={}, conferir=bool(avisos), avisos=avisos,
    )


if __name__ == '__main__':
    assert ddmm('23/12') == '2026-12-23' and ddmm('02/01') == '2027-01-02'
    assert reais('R$ 3.809,85 + Auxílio') == 3809.85 and vagas('03 + CR') == 3 and vagas('CR') == 0
    pl = plano()
    prod = {c['slug']: c for c in producao('--cache' in sys.argv)}
    faltam = [s for s in pl if s not in prod]
    assert not faltam, f'no plano e fora da venda na produção: {faltam}'
    anterior = {c['slug']: c for c in json.loads(SAIDA.read_text(encoding='utf-8'))} if SAIDA.exists() else {}
    dados = []
    for s in pl:
        d = montar(prod[s], pl[s])
        d['pronuncia'] = anterior.get(s, {}).get('pronuncia', {})  # correções feitas à mão (confere_cidade) ficam
        dados.append(d)
    SAIDA.parent.mkdir(exist_ok=True)
    SAIDA.write_text(json.dumps(dados, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(dados)} concursos -> {SAIDA.relative_to(RAIZ)}; a conferir: {sum(d["conferir"] for d in dados)}')
    for d in dados:
        for a in d['avisos']:
            print(f'  {d["slug"]}: {a}')
