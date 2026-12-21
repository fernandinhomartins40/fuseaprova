"""Foto de perfil do grupo de um concurso (dono, 20/12): 1:1, alta definição, mostrando que é o grupo daquela cidade.

REGRA do dono: o Codex GERA a imagem inteira, com o texto. Nada de recorte nem montagem por cima; as imagens só entram como
referência (a Capi, o logo e a foto real da igreja matriz). Confira o texto (acentos) olhando a imagem antes de aplicar.

Uso: python -I -X utf8 capa_grupo.py gerar <pasta> "<Cidade>" "<UF · prova dd/mm>" ["<descrição da igreja>"]
       (a pasta pode ter igreja.jpg; sem ela, o fundo é uma pracinha genérica de cidade do interior)
     python -I -X utf8 capa_grupo.py aplicar <slug> <imagem.png>   # sobe ao painel e põe como foto do grupo
"""
import json
import pathlib
import shutil
import subprocess
import sys

AQUI = pathlib.Path(__file__).resolve().parent
MARCA = AQUI.parents[0] / 'stories-palmital' / 'public' / 'img'
REFS = {'capi.png': MARCA / 'marca3d' / 'mascote_estudando.png', 'logo.png': MARCA / 'mundos' / 'logo.png'}


def gerar(pasta: str, cidade: str, linha: str, igreja: str = '') -> None:
    p = pathlib.Path(pasta)
    p.mkdir(parents=True, exist_ok=True)
    for n, src in REFS.items():
        shutil.copy(src, p / n)
    tem = (p / 'igreja.jpg').exists()
    fundo = (f'Atrás dela, a igreja matriz da cidade, desenhada no mesmo estilo a partir da foto igreja.jpg ({igreja}), reconhecível, '
             'como cartão-postal.' if tem else
             'Atrás dela, uma pracinha de cidade pequena do interior do Brasil (coreto, árvores, casinhas baixas coloridas), como cartão-postal.')
    prompt = f"""Use a skill de imagegen para gerar UMA imagem quadrada 1:1 em alta definição (2048x2048), pronta para ser a foto de perfil de um grupo de WhatsApp. Gere a imagem inteira de uma vez, com o texto, sem montagem.
O WhatsApp corta em círculo: tudo (desenho e textos) fica dentro do círculo central, com margem.
Marca: Fuse Aprova, curso preparatório. Personagem: a capivara 3D das imagens capi.png e logo.png (mesmo personagem, mesmo lenço turquesa, estilo 3D polido). Paleta da marca: fundo petróleo (#0E4F5C) com leve gradiente turquesa, laranja (#FF7A1A) e marfim (#FFF6E8).
Cena, no meio do círculo: a capivara sorrindo, segurando um celular, com um balão verde de grupo de mensagens (ícone de pessoas) saindo dele. {fundo}
Textos, escritos exatamente assim, com estes acentos, em letras arredondadas grossas e muito legíveis:
- no topo, pequeno, em turquesa claro: GRUPO DE ESTUDOS
- embaixo do desenho, bem grande, em marfim: {cidade}
- logo abaixo, menor, em laranja: {linha}
Estilo limpo, moderno, comercial, nítido. Nada de brasão nem símbolo oficial de prefeitura. Nenhum outro texto. Sem marca d'água.
Salve o PNG nesta pasta como capa.png."""
    (p / 'prompt.txt').write_text(prompt, encoding='utf-8')
    ext = sorted((pathlib.Path.home() / '.vscode' / 'extensions').glob('openai.chatgpt-*-win32-x64'))[-1]
    imgs = sum((['-i', n] for n in ['capi.png', 'logo.png'] + (['igreja.jpg'] if tem else [])), [])
    subprocess.run([str(ext / 'bin' / 'windows-x86_64' / 'codex.exe'), 'exec', '--skip-git-repo-check', '-s', 'workspace-write', *imgs, '-'],
                   cwd=p, input=prompt, text=True, encoding='utf-8', capture_output=True, check=True)
    print(p / 'capa.png', (p / 'capa.png').exists())


def aplicar(slug: str, png: str) -> None:
    sys.path.insert(0, str(AQUI))  # -I tira a pasta do script do caminho
    import criar_grupos as cg
    nome = f'grupo-{slug}.png'
    dst = pathlib.Path(png).with_name(nome)
    if dst != pathlib.Path(png):
        dst.write_bytes(pathlib.Path(png).read_bytes())
    r = subprocess.run(['curl', '-sS', '-f', '-H', '@-', '-F', f'files=@{nome}', 'https://painel.fuseagencia.com.br/campanhas/api/media'],
                       cwd=dst.parent, input=f'Authorization: Bearer {cg.CHAVE}', capture_output=True, text=True, check=True)
    mid = json.loads(r.stdout)['media'][0]['id']
    g = json.loads(cg.ESTADO.read_text(encoding='utf-8'))[slug]['id']
    print(slug, cg.mcp('configurar_grupo', {'grupo': g, 'foto': f'#{mid}', 'fechar': True, 'travar': True}))  # o painel exige um ajuste junto


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    {'gerar': gerar, 'aplicar': aplicar}[sys.argv[1]](*sys.argv[2:])
