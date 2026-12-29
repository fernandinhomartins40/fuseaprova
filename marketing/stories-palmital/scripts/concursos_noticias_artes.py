import subprocess,glob,os,sys,shutil,pathlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
CX=sorted(glob.glob(os.path.expanduser('~/.vscode/extensions/openai.chatgpt-*-win32-x64/bin/windows-x86_64/codex.exe')))[-1]
R=pathlib.Path('tmp/fcig/art').resolve()
l=Image.open('apps/web/src/assets/fuse-concursos.webp').convert('RGBA'); f=Image.new('RGB',(l.width+80,l.height+80),'white'); f.paste(l,(40,40),l); f.save(R/'logo.png')
BASE='''Use a ferramenta de geração de imagens (imagegen) para criar UMA imagem inteira, vertical 4:5 (1080x1350 ou maior), pronta para o feed do Instagram. Nada de montagem, recorte, script, HTML ou Pillow: a imagem sai inteira do imagegen, com o texto dentro.
A imagem anexada é a logo oficial do "Fuse Concursos", perfil de notícias de concursos. Reproduza a logo fielmente, sem redesenhar, pequena, no canto superior esquerdo, sobre fundo claro.
Estilo: capa de portal de notícias moderno, limpa, comercial, de alto contraste, para ser lida em 1 segundo no celular. Tipografia sem serifa muito grossa e enorme. Paleta da logo: azul-marinho #020B2B, azul #0638BF, ciano #12D8F0, verde-água #12F0A8 e branco. Muito respiro, margem de 80 px em todos os lados, nada encostando na borda. Um único elemento visual realista em 3D, bem acabado, indicado abaixo, sem cobrir o texto. Nada infantil, sem mascote, sem confete.
Proibido: brasão, bandeira ou logotipo de órgão público, rosto de pessoa, qualquer texto além do pedido, @ ou site. Português com todos os acentos corretos, exatamente como está escrito.
Salve o PNG final nesta pasta com o nome arte.png.

TEXTO E CENA:
'''
P={
'1-apresentacao':'''Fundo branco com uma larga fita em degradê (verde-água, ciano, azul) como a da logo atravessando a parte de baixo. Manchete enorme em azul-marinho: "Concurso aberto você vê primeiro aqui." Abaixo, três linhas curtas com ícone simples: "Vagas", "Salário", "Prazo de inscrição". Elemento 3D: um celular com um sino azul de notificação na tela.''',
'2-bacen':'''Fundo azul-marinho; faixa branca no alto só para a logo. Selo ciano: "BANCO CENTRAL". Manchete gigante em branco: "R$ 8.300" e, logo abaixo, em verde-água: "com nível médio". Linha menor em branco: "50 vagas de Técnico". Rodapé em barra ciano com texto marinho: "Inscrições de 4/1 a 4/2". Elemento 3D: pilha de moedas metálicas sem inscrições.''',
'3-angra':'''Fundo azul #0638BF; faixa branca no alto só para a logo. Selo branco: "ANGRA DOS REIS - RJ". Manchete gigante em branco: "200 vagas" e abaixo, em verde-água: "para guarda municipal". Atenção: a palavra municipal tem o pingo nas duas letras i. Linha menor em branco: "R$ 3.872 · nível médio". Rodapé em barra verde-água com texto marinho: "Inscrição só até 5/1". Elemento 3D: um quepe azul-marinho liso, sem distintivo.''',
'4-2027':'''Fundo branco. Manchete enorme em azul-marinho: "Marque quem vai passar em 2027." O "2027" é o elemento 3D: números enormes feitos de fita dobrada em degradê verde-água, ciano, azul e roxo, no mesmo estilo da logo. Escreva 2027 uma vez só. Nada mais.''',
'5-jandira':'''Fundo branco. Selo azul: "JANDIRA - SP". Manchete gigante em azul #0638BF: "1.380 vagas". Abaixo, em azul-marinho: "do fundamental ao superior". Rodapé em barra azul-marinho com texto branco: "Inscrição só até 4/1". Elemento 3D: uma prancheta com ficha de inscrição em branco e uma caneta azul.''',
'6-receita':'''Fundo azul-marinho; faixa branca no alto só para a logo. Selo verde-água: "RECEITA FEDERAL". Manchete gigante em branco: "146 vagas" e abaixo, em ciano: "até R$ 22.921 por mês". Linha menor em branco: "nível superior". Rodapé em barra branca com texto marinho: "Inscrição até 4/2, às 16h". Elemento 3D: uma calculadora elegante azul com o visor apagado.''',
'7-campinas':'''Fundo ciano claro. Selo azul-marinho: "CAMPINAS - SP". Manchete gigante em azul-marinho: "100 vagas" e abaixo, em azul #0638BF: "para guarda municipal". Linha menor em azul-marinho, em duas linhas: "R$ 3.796 + R$ 2.150 de vale-alimentação" e "nível médio". Rodapé em barra azul-marinho com texto branco: "Inscrição até 8/1". Elemento 3D: um apito metálico com cordão azul.''',
'8-campina-grande':'''Fundo em degradê verde-água para ciano; faixa branca no alto só para a logo. Selo azul-marinho: "CAMPINA GRANDE - PB". Manchete gigante em azul-marinho: "1.005 vagas". Abaixo, em azul-marinho: "80 delas para agente administrativo, com nível médio". Rodapé em barra azul-marinho com texto branco: "Inscrição até 20/1". Elemento 3D: um crachá em branco com cordão azul.''',
'9-anpd':'''Fundo branco. Selo azul: "ANPD, AGÊNCIA FEDERAL". Manchete gigante em azul #0638BF: "R$ 17.726". Abaixo, em azul-marinho: "por mês, com 50 vagas". Linha menor em azul-marinho: "nível superior". Rodapé em barra azul com texto branco: "Inscrição até 25/1". Elemento 3D: um cadeado azul metálico moderno.''',
}
def f(n):
    d=R/n; d.mkdir(exist_ok=True)
    if (d/'arte.png').exists(): return n,'já existe'
    with open(d/'log.txt','w',encoding='utf-8') as lg:
        try: subprocess.run([CX,'exec','--skip-git-repo-check','-s','workspace-write','-i','../logo.png','-'],cwd=d,input=(BASE+P[n]).encode(),stdout=lg,stderr=lg,timeout=900)
        except subprocess.TimeoutExpired: pass
    return n,(d/'arte.png').exists()
alvo=sys.argv[1:] or list(P)
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(f,alvo): print(*r,flush=True)
