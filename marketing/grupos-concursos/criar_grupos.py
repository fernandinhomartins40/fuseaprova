"""Grupos de estudos do WhatsApp, um por concurso (D85, plano de lançamento de 19/12/2026).

Reveza a criação entre os WhatsApps do painel de campanhas (MCP) e põe os outros como administradores
(dono, 22/12: "5 com cada WhatsApp"). Depois de criado, quem configura, pega o link de convite, manda as
boas-vindas e agenda as questões é o WhatsApp 1, por isso ele precisa entrar como administrador. O link
vai para a página do concurso (concursos.links, auditoria `concurso.grupo`).

No máximo 5 grupos por número a cada 24 horas, na ordem da data da prova. O WhatsApp não publica o
limite; criar muitos seguidos pode bloquear o número. O estado (ids e links) fica FORA do repositório, em ~/.zapfuse/grupos-concursos.json,
porque o repositório é público e link de convite exposto atrai spam.

Uso: python -I -X utf8 criar_grupos.py [--max 5 por número] [--numeros 1,2,v] [--so slug,slug] [--simular]
"""
import argparse
import datetime as dt
import json
import pathlib
import subprocess
import sys
import time
import urllib.request

CASA = pathlib.Path.home() / '.zapfuse'
ESTADO = CASA / 'grupos-concursos.json'
CHAVE = (CASA / 'chave').read_text().strip()
MCP = 'https://painel.fuseagencia.com.br/campanhas/mcp'
VITRINE = 'https://www.fuseaprova.com.br/api/publico/concursos'
SITE = 'https://www.fuseaprova.com.br'
# WhatsApps do painel que criam grupos; número novo entra aqui IGUAL ao que gerenciar_whatsapps mostra
# (estes são registrados sem o nono dígito; com ele o WhatsApp responde 404 e o número não entra)
NUMEROS = {'1': '554288781321', 'v': '554288648569'}
# 23/12/2026: o WhatsApp 2 foi bloqueado depois de criar 7 grupos em 33 h. O 1 é o número que o dono não pode perder:
# é administrador, mas não cria grupo nem envia nada (trava no painel). Criar grupo está pausado até o dono liberar.
CRIA, PAUSADO = 'v', True
# foto: cada grupo ganha a sua (capa_grupo.py, dono 20/12: 1:1 com o nome da cidade); o logo cortado não serve mais
LIMITE_DIA = 1  # por número
FORA = {'palmital-pr-2026'}  # já tem o grupo dele
SP = dt.timezone(dt.timedelta(hours=-3))  # São Paulo, sem horário de verão desde 2019

NOMES = {
    'furb-sc-2026': 'Processo Seletivo FURB Blumenau',
    'ima-sc-2026': 'Concurso IMA SC',
    'defensoria-df-2026': 'Concurso Defensoria DF',
    'conisca-sp-2026': 'Seleção CONISCA SP',
    'cim-amfri-sc-2026': 'Processo Seletivo CIM-AMFRI SC',
    'pinhais-pr-2026-edital-003': 'Concurso Pinhais PR (Edital 003)',
}


def mcp(nome: str, args: dict) -> str:
    corpo = json.dumps({'jsonrpc': '2.0', 'id': 1, 'method': 'tools/call', 'params': {'name': nome, 'arguments': args}}).encode()
    req = urllib.request.Request(MCP, corpo, {'Authorization': 'Bearer ' + CHAVE, 'Content-Type': 'application/json',
                                              'Accept': 'application/json, text/event-stream'})
    t = urllib.request.urlopen(req, timeout=180).read().decode('utf-8')
    if not t.lstrip().startswith('{'):
        t = t.split('data: ', 1)[1]
    d = json.loads(t)
    if 'error' in d or d.get('result', {}).get('isError'):
        raise RuntimeError(f'{nome}: {json.dumps(d, ensure_ascii=False)[:600]}')
    return ''.join(c.get('text', '') for c in d.get('result', {}).get('content', []))


def nome_grupo(c: dict) -> str:
    if c['slug'] in NOMES:
        base = NOMES[c['slug']]
    elif c['slug'].startswith('camara-'):
        base = f"Câmara de {c['municipio']} {c['uf']}"
    elif c['slug'].endswith('-ps'):
        base = f"Processo Seletivo {c['municipio']} {c['uf']}"
    else:
        base = f"Concurso {c['municipio']} {c['uf']}"
    return f'Grupo de Estudos - {base}'


# só estas bancas têm caderno público lido por nós; nas outras a questão do dia é nossa, no estilo da banca (a da Quest não pode sair do app)
COM_CADERNO = {'FURB', 'AMEOSC', 'FEPESE', 'FAFIPA', 'UniFil', 'EDUCA', 'EDUCA-PB'}


def autoral(c: dict) -> bool:
    return c['banca'] not in COM_CADERNO


def descricao(c: dict) -> str:
    prova = dt.date.fromisoformat(c['dataProva'][:10]).strftime('%d/%m/%Y')
    alvo = c['nome'].replace(' 2026/27', '')
    return (f'Grupo de estudos gratuito para quem vai fazer o {alvo} (banca {c["banca"]}, prova em {prova}).\n\n'
            f'Todo dia às 8h05 uma questão {"no estilo da banca" if autoral(c) else "da banca"} em enquete '
            'e às 20h a resposta comentada.\n\n'
            f'Página do concurso, edital mastigado e "Encontre o seu cargo": {SITE}/concursos/{c["slug"]}\n\n'
            'Organizado pelo Fuse Aprova, curso preparatório independente, sem vínculo com a prefeitura, '
            'o órgão ou a banca.')


def boas_vindas(c: dict) -> str:
    alvo = c['nome'].replace(' 2026/27', '')
    return (f'👋 Bem-vindo ao grupo de estudos do {alvo}!\n\n'
            f'Aqui você treina com questões {"no estilo " if autoral(c) else ""}da banca {c["banca"]}, '
            f'{"" if autoral(c) else "a mesma "}que vai aplicar a sua prova:\n'
            '📌 8h05: a questão do dia, em enquete\n'
            '✅ 20h: a resposta comentada\n\n'
            f'Edital mastigado, datas e o cargo certo para você: {SITE}/concursos/{c["slug"]}\n\n'
            'Fuse Aprova, curso preparatório independente, sem vínculo com a prefeitura, o órgão ou a banca.')


def gravar_link(slug: str, url: str) -> None:
    """Mesmo efeito de superConcursoGrupoSalvar: troca o link do WhatsApp e audita `concurso.grupo`."""
    sql = f"""
begin;
insert into auditoria (acao, alvo, detalhes, motivo, antes, depois)
  select 'concurso.grupo', 'concurso:'||id, jsonb_build_object('slug', slug, 'via', 'criar_grupos.py'),
         'Grupo de estudos do concurso (D85)',
         jsonb_build_object('grupoUrl', (select l->>'url' from jsonb_array_elements(links) l where l->>'url' like 'https://chat.whatsapp.com/%' limit 1)),
         jsonb_build_object('grupoUrl', '{url}')
  from concursos where slug = '{slug}';
update concursos set
  links = coalesce((select jsonb_agg(l) from jsonb_array_elements(links) l where l->>'url' not like 'https://chat.whatsapp.com/%'), '[]'::jsonb)
          || jsonb_build_array(jsonb_build_object('titulo', 'Grupo de estudos (WhatsApp)', 'url', '{url}')),
  atualizado_em = now()
where slug = '{slug}';
commit;
"""
    r = subprocess.run(['ssh', 'fuseaprova-vps', 'docker exec -i fuseaprova-postgres psql -U fuse -d fuse -v ON_ERROR_STOP=1'],
                       input=sql, capture_output=True, text=True, encoding='utf-8')
    if r.returncode != 0 or 'UPDATE 1' not in r.stdout:
        raise RuntimeError(f'gravar link de {slug}: {r.stdout} {r.stderr}')


def promover(grupo: str, criador: str, telefones: list) -> None:
    """Sem o WhatsApp 1 de administrador nada mais funciona; 404 aqui = o número não entrou no grupo."""
    r = mcp('membros_grupo', {'whatsapp': criador, 'grupo': grupo, 'acao': 'promover', 'telefones': telefones})
    if r.count('error: None') != len(telefones):
        raise RuntimeError(f'nem todos viraram administradores: {r[:900]}')


def reveza(fila: list, vagas: dict) -> list:
    """Dá a cada concurso o número com mais vagas (empate: ordem de NUMEROS); para quando acabam."""
    vagas, out = dict(vagas), []
    for c in fila:
        n = max(vagas, key=vagas.get)
        if vagas[n] <= 0:
            break
        vagas[n] -= 1
        out.append((c, n))
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--max', type=int, default=LIMITE_DIA)
    ap.add_argument('--numeros', default=CRIA)
    ap.add_argument('--so', default='')
    ap.add_argument('--simular', action='store_true')
    a = ap.parse_args()
    estado = json.loads(ESTADO.read_text(encoding='utf-8')) if ESTADO.exists() else {}
    hoje = dt.datetime.now(SP).date().isoformat()
    limite = (dt.datetime.now(SP) - dt.timedelta(hours=24)).isoformat(timespec='seconds')
    # janela de 24 h, não dia do calendário; os primeiros grupos, sem criado_por, são do WhatsApp 1
    feitos = {n: sum(1 for g in estado.values() if g.get('criado_por', '1') == n and g.get('criado_em', '') > limite) for n in NUMEROS}
    if '1' in a.numeros.split(','):
        raise SystemExit('o WhatsApp 1 é protegido e não cria grupo')
    if PAUSADO and not a.simular:
        raise SystemExit('criação de grupos pausada (bloqueio do WhatsApp 2 em 23/12); só o dono libera')
    vagas = {n: min(a.max, LIMITE_DIA - feitos[n]) for n in a.numeros.split(',')}
    vit = json.loads(urllib.request.urlopen(f'{VITRINE}?t={time.time():.0f}', timeout=60).read().decode('utf-8'))['concursos']
    fila = sorted((c for c in vit if c['venda'] == 'vendendo' and c['slug'] not in FORA and c['dataProva']
                   and c['dataProva'][:10] > hoje and not estado.get(c['slug'], {}).get('link')),
                  key=lambda c: (c['dataProva'], c['slug']))
    if a.so:
        fila = [c for c in fila if c['slug'] in a.so.split(',')]
    print(f'hoje {hoje}: criados nas últimas 24 h {feitos}, vagas {vagas}, {len(fila)} na fila')
    # grupo que ficou pela metade (já criado, sem link) termina primeiro e não gasta vaga
    meio = [(c, estado[c['slug']].get('criado_por', '1')) for c in fila if estado.get(c['slug'], {}).get('id')]
    for c, n in meio + reveza([c for c in fila if not estado.get(c['slug'], {}).get('id')], vagas):
        nome = nome_grupo(c)
        outros = [t for k, t in NUMEROS.items() if k != n]
        print('->', c['slug'], '|', nome, '| WhatsApp', n)
        if a.simular:
            continue
        g = estado.get(c['slug'], {})
        if not g.get('id'):
            r = mcp('criar_grupo', {'whatsapp': n, 'nome': nome, 'telefones': outros, 'descricao': descricao(c)})
            print('   criar_grupo:', r[:300])
            gid = json.loads(r).get('id') or json.loads(r).get('grupo', {}).get('id')
            g = {'id': gid, 'nome': nome, 'criado_por': n, 'criado_em': dt.datetime.now(SP).isoformat(timespec='seconds')}
            estado[c['slug']] = g
            ESTADO.write_text(json.dumps(estado, ensure_ascii=False, indent=1), encoding='utf-8')
            time.sleep(8)
        promover(g['id'], n, outros)
        print('   administradores ok:', len(outros))
        time.sleep(8)
        print('   configurar:', mcp('configurar_grupo', {'grupo': g['id'], 'travar': True, 'fechar': True})[:200])
        time.sleep(4)
        r = mcp('convite_grupo', {'grupo': g['id']})
        link = next((p for p in r.replace('"', ' ').split() if p.startswith('https://chat.whatsapp.com/')), None)
        if not link:
            raise RuntimeError(f'sem link de convite: {r[:300]}')
        gravar_link(c['slug'], link)
        g['link'] = link
        ESTADO.write_text(json.dumps(estado, ensure_ascii=False, indent=1), encoding='utf-8')
        time.sleep(4)
        mcp('enviar_mensagem_whatsapp', {'whatsapp': '1', 'grupo': g['id'], 'texto': boas_vindas(c)})
        g['boas_vindas'] = True
        ESTADO.write_text(json.dumps(estado, ensure_ascii=False, indent=1), encoding='utf-8')
        print('   ok, link gravado na página do concurso')
        time.sleep(30)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
