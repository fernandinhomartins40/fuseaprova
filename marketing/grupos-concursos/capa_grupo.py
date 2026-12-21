"""Foto de perfil do grupo de um concurso (dono, 20/12): 1:1, alta definição, mostrando que é o grupo daquela cidade.

REGRAS do dono: o Codex GERA a imagem inteira, com logo e texto, sem recorte nem montagem por cima; quadrada até os cantos, SEM círculo
desenhado (o WhatsApp corta); 3D bonito que chame atenção, nunca flat, no padrão da foto do grupo de Palmital; com a paisagem da
cidade, o balão do grupo, o logo oficial, a NOSSA capivara (sem mudar o rosto) e o nome da cidade.
Confira o logo e os acentos olhando a imagem, mostre ao dono e só então aplique.

Uso: python -I -X utf8 capa_grupo.py gerar <pasta> "<Cidade>" ["<descrição do lugar>"] [dia|tarde]
       (a pasta pode ter igreja.jpg; sem ela, o fundo é uma pracinha genérica de cidade do interior)
     python -I -X utf8 capa_grupo.py aplicar <slug> <imagem.png>   # sobe ao painel e põe como foto do grupo
"""
import json
import pathlib
import subprocess
import sys

AQUI = pathlib.Path(__file__).resolve().parent
LOGO = AQUI.parent / 'kit-redes-sociais' / '08-marca' / 'logo-oficial-transparente.png'
ESTILO = AQUI.parent / 'grupo-whatsapp' / 'variacao-2-gerada.png'  # foto do grupo de Palmital: o padrão pedido pelo dono
CAPI = AQUI.parent / 'stories-palmital' / 'public' / 'img' / 'marca3d' / 'mascote_boas_vindas.png'
LUZ = {
    'dia': 'luz de dia ensolarado, céu azul vivo com nuvens volumosas, cores vibrantes',
    'tarde': 'luz dourada de fim de tarde, céu em degradê laranja e pêssego, contraluz quente de cinema',
}


def limpa(src: pathlib.Path, dst: pathlib.Path, largura: int) -> None:
    from PIL import Image
    im = Image.open(src).convert('RGBA')
    im = im.crop(im.getbbox())
    ref = Image.new('RGBA', (im.width + 80, im.height + 80), 'white')  # sobre branco: a referência chega sem borda suja ao Codex
    ref.alpha_composite(im, (40, 40))
    ref = ref.convert('RGB')
    ref.resize((largura, ref.height * largura // ref.width), Image.LANCZOS).save(dst)


def gerar(pasta: str, cidade: str, lugar: str = '', luz: str = 'dia') -> None:
    p = pathlib.Path(pasta)
    p.mkdir(parents=True, exist_ok=True)
    limpa(LOGO, p / 'logo.png', 2000)
    limpa(CAPI, p / 'capi.png', 1024)
    (p / 'estilo.png').write_bytes(ESTILO.read_bytes())
    tem = (p / 'igreja.jpg').exists()
    cena = (f'{lugar}, a partir da foto igreja.jpg, fiel às formas e cores reais para o morador reconhecer na hora' if tem else
            lugar or 'praça de cidade pequena do interior do Brasil, com coreto, árvores, casas e uma igreja')
    prompt = f"""Use a skill de imagegen para gerar UMA imagem quadrada 1:1 em alta definição (2048x2048): a foto de perfil do grupo de estudos de uma cidade no WhatsApp. O imagegen gera a imagem inteira de uma vez, com logo e textos. Não faça montagem, recorte nem composição com Pillow ou HTML.

REFERÊNCIAS
- estilo.png: arte nossa já aprovada. É o PADRÃO de acabamento: 3D de estúdio, letras 3D grossas com relevo, Capi grande, balão verde.
- capi.png: a Capi, nossa mascote oficial. É ESTA personagem, sem mudar nada: mesmo rosto, mesmo focinho marrom largo, mesmos olhos castanhos, mesmas sobrancelhas, mesmo sorriso FECHADO (sem dentes e sem boca aberta), mesmas orelhas, mesma pelagem caramelo, mesmo lenço turquesa com a estrela laranja. Não reinterprete nem rejuvenesça.
- logo.png: o logo oficial do Fuse Aprova. Reproduza igual: mesmas letras, cores, capivara e estrela.
{'- igreja.jpg: lugar real da cidade.' if tem else ''}

CENA: render 3D profissional, nível animação de cinema, bonito e que chama a atenção. Ao fundo, a paisagem da cidade em 3D detalhado: {cena}; em volta, árvores, gramado, casas e morros da região. {LUZ[luz][0].upper() + LUZ[luz][1:]}, profundidade de campo e sombras reais. Na frente e no centro, a Capi grande, da cintura para cima, acenando. Ao lado do rosto dela, um balão de conversa 3D verde de WhatsApp com o ícone de um grupo de pessoas, brilhante e grande.

LOGO E TEXTOS (só estes, com estes acentos)
- no alto, centralizado: o logo oficial, nítido, sobre uma placa branca 3D de cantos arredondados
- embaixo, na frente da Capi, o maior elemento de texto: {cidade.upper()}, em letras 3D grossas marfim com contorno e profundidade em laranja escuro, como em estilo.png
- logo abaixo: Grupo de estudos, em letras 3D brancas sobre uma faixa 3D petróleo

FORMATO: a paisagem ocupa o quadrado inteiro, até os quatro cantos. NÃO desenhe círculo, anel, aro, moldura nem vinheta: o próprio aplicativo corta redondo. Por isso, logo, rosto, balão e textos ficam na área central, longe dos cantos (nada importante a menos de 15% das bordas laterais nem 10% de cima e de baixo).
Nada de flat design. Nenhum outro texto. Sem brasão nem símbolo oficial de prefeitura. Sem marca d'água.
Antes de salvar, compare com capi.png e logo.png; se o rosto da Capi ou o logo mudou, ou se houver erro de escrita, gere de novo.
Salve o PNG nesta pasta como capa.png."""
    (p / 'prompt.txt').write_text(prompt, encoding='utf-8')
    ext = sorted((pathlib.Path.home() / '.vscode' / 'extensions').glob('openai.chatgpt-*-win32-x64'))[-1]
    imgs = sum((['-i', n] for n in ['estilo.png', 'capi.png', 'logo.png'] + (['igreja.jpg'] if tem else [])), [])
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
