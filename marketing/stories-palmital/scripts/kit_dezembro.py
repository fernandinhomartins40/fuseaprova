"""Gera marketing/campanha-dezembro/KIT.html: tudo o que se copia e cola na campanha de dezembro (D51).

    python scripts/kit_dezembro.py caminho/questoes.json

O JSON vem do banco (questões reais da FAU publicadas, só leitura). Cada questão leva a prova de origem.
"""
import datetime
import html
import json
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parents[2]
SAIDA = RAIZ / 'campanha-dezembro' / 'KIT.html'
SITE = 'fuseaprova.com.br'
ESCOLHIDAS = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 15, 16, 17, 19, 22, 24, 25, 27, 28, 30, 31, 32, 34, 35, 36]
NOME_DISC = {'portugues': 'Português', 'matematica': 'Matemática', 'gerais': 'Conhecimentos Gerais'}
SEMANA = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo']

qs = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
assert len(qs) > max(ESCOLHIDAS)
escolhidas = [qs[i] for i in ESCOLHIDAS]
assert len(escolhidas) == 25 and all(q['gabarito'] in 'ABCDE' and q['explicacao'] for q in escolhidas)

secoes: list[tuple[str, str, list[tuple[str, str]]]] = []  # (id, título, [(rótulo, texto)])

secoes.append(('links', 'Links da campanha', [
    ('Link da bio (coloque no Instagram)', f'https://{SITE}/links'),
    ('Grupo de estudos (vai no vídeo e nas mensagens)', f'https://{SITE}/grupo'),
    ('Regulamento do concurso cultural', f'https://{SITE}/concurso-cultural'),
    ('Estudar grátis (cadastro direto)', f'https://{SITE}/cadastro'),
]))

secoes.append(('comunidade', 'Comunidade do WhatsApp', [
    ('Nome da Comunidade', 'Estudos · Concurso de Palmital'),
    ('Descrição', 'Grupo de estudos gratuito para o concurso da Prefeitura de Palmital. Questão do dia no estilo da banca, com a resposta comentada à noite, e avisos de prazo. Grupo só de avisos: só a equipe envia mensagens, e o seu número não aparece para os outros. Organizado pelo Fuse Aprova, que não tem vínculo com a FAU-Unicentro nem com a Prefeitura de Palmital.'),
    ('Mensagem fixada de boas-vindas', f'👋 Bem-vindo ao grupo de estudos do concurso de Palmital!\n\nAqui você recebe:\n📌 de manhã, uma questão da banca FAU de provas anteriores;\n✅ à noite, a resposta comentada;\n⏰ os avisos de prazo do concurso.\n\n🎁 Quer treinar mais? Faça 20 questões grátis na trilha do seu cargo: https://{SITE}/cadastro\n\nInscrições do concurso até 27/12 no site da FAU. Bons estudos!'),
]))

dia0 = datetime.date(2026, 12, 2)
for i, q in enumerate(escolhidas):
    d = dia0 + datetime.timedelta(days=i)
    rot = f'{d:%d/%m} ({SEMANA[d.weekday()]})'
    origem = f"FAU · {q['orgao']} · {q['ano']}" if q.get('ano') else 'FAU'
    alts = '\n'.join(f"{a['letra']}) {a['texto']}" for a in q['alternativas'])
    manha = f"📌 QUESTÃO DO DIA · {NOME_DISC[q['disc']]}\n({origem})\n\n{q['enunciado']}\n\n{alts}\n\nResponda de cabeça. A resposta comentada sai hoje à noite! 👀"
    certa = next(a['texto'] for a in q['alternativas'] if a['letra'] == q['gabarito'])
    extra = f"\n💡 Dica de bolso: {q['dica_bolso']}" if q.get('dica_bolso') else ''
    noite = f"✅ RESPOSTA DA QUESTÃO DE HOJE: letra {q['gabarito']}) {certa}\n\n{q['explicacao']}{extra}\n\nQuer treinar mais questões assim? 20 grátis na trilha do seu cargo: https://{SITE}/cadastro"
    secoes.append((f'q{i}', f'Questão do dia · {rot}', [('De manhã (8h)', manha), ('À noite (20h)', noite)]))

secoes.append(('avisos', 'Avisos de prazo (grupo e Stories)', [
    ('04/12 · amanhã acaba o valor promocional', f'⏰ Amanhã, 05/12, é o último dia do preparatório Fuse Aprova por R$ 197 em até 6x sem juros.\nAntes, faça 20 questões grátis e veja como funciona: https://{SITE}/cadastro'),
    ('05/12 · último dia do valor', '🚨 HOJE é o último dia do Fuse Aprova por R$ 197 em até 6x sem juros, até 23h59.\nGaranta pelo link da bio.'),
    ('10/12 · resultado do concurso cultural', '🎉 Saiu o resultado do concurso cultural! Os 3 vencedores já foram avisados por mensagem direta. Obrigado a todos que participaram!\nQuem não ganhou ainda pode estudar grátis: 20 questões na trilha do seu cargo, pelo link da bio.'),
    ('18/12 a 20/12 · chegada do 13º', f'💰 O 13º caiu? Invista no seu futuro: o concurso da Prefeitura de Palmital tem 49 cargos e a prova é em 21/02.\nComece grátis com 20 questões: https://{SITE}/cadastro'),
    ('26/12 · amanhã acabam as inscrições', '⏰ AMANHÃ, 27/12, acabam as inscrições do concurso da Prefeitura de Palmital, no site da FAU. Não deixe para a última hora!'),
    ('27/12 · último dia de inscrição', '🚨 HOJE é o último dia de inscrição no concurso da Prefeitura de Palmital!\n1️⃣ Faça a sua no site da FAU.\n2️⃣ Garanta também o seu preparatório Fuse Aprova pelo link da bio.'),
]))

secoes.append(('concurso', 'Concurso cultural', [
    ('Legenda do post (vídeo V78, fixe no perfil)', '🎁 CONCURSO CULTURAL: 3 acessos completos ao preparatório do concurso de Palmital!\n\n1️⃣ Siga o perfil\n2️⃣ Comente: por que você quer passar no concurso de Palmital?\n3️⃣ Marque 3 amigos diferentes\n4️⃣ Reposte este vídeo nos Stories marcando o perfil (perfil aberto)\n\nVencem as 3 respostas mais criativas. Resultado em 10/12.\nRegulamento no link da bio. Esta ação não é patrocinada nem associada ao Instagram.\n\n#ConcursoPalmital #PrefeituraDePalmital #Palmital #FuseAprova #ConcursoCultural'),
    ('Texto para os Stories (por cima do vídeo)', '🎁 Concurso cultural: 3 acessos grátis! Regras no post fixado 👆'),
    ('Mensagem direta para cada vencedor', 'Oi! 🎉 Sua resposta foi uma das 3 escolhidas no concurso cultural do Fuse Aprova! Você ganhou 1 acesso completo ao preparatório do concurso de Palmital.\nPara liberar, me mande: nome completo, e-mail e celular. Você tem 3 dias para responder. Parabéns!'),
    ('Como apurar (passo a passo)', f'1. Todo dia, abra as menções do perfil e tire print de quem repostou nos Stories (elas somem em 24 h).\n2. No dia 10, abra o post no computador, copie todos os comentários e cole em {SITE}/super/concurso-cultural.\n3. A tela mostra quem cumpriu as regras. Marque o repost de quem está nos prints.\n4. Escolha as 3 melhores respostas na ordem (1º, 2º e 3º) e toque em "Revelar os vencedores". Grave a tela ou passe em live.\n5. Libere o acesso dos vencedores no painel, como pagamento manual (forma "outro", observação "concurso cultural").'),
]))

secoes.append(('amostra', 'Mensagens para quem fez a amostra e não pagou', [
    ('No dia seguinte', 'Oi, [nome]! Vi que você testou o Fuse Aprova e fez as questões grátis. O que achou? Se quiser continuar, a trilha do seu cargo, a revisão dos erros e os simulados estão no acesso completo. Posso te ajudar com alguma dúvida?'),
    ('Três dias depois', 'Oi, [nome]! Passando para lembrar: as inscrições do concurso de Palmital vão até 27/12 e a prova é em 21/02. Quanto antes começar, mais tranquilo você chega. Quer que eu te mande o link para garantir o acesso?'),
]))

PROMPTS = [
    ('Post quadrado · concurso cultural', 'Arte publicitária quadrada 1080x1080, estilo 3D moderno e limpo, fundo roxo profundo com luz suave de estúdio e partículas de bokeh. No centro, uma caixa de presente vermelha brilhante com laço dourado se abrindo, de onde sobe um cartão branco com três selos verdes de check. Título em português, fonte arredondada e pesada, branco com destaque turquesa: "CONCURSO CULTURAL". Subtítulo: "3 acessos ao preparatório do concurso de Palmital". Faixa inferior: "Resultado em 10/12". Sem logotipos de redes sociais, sem marcas de terceiros, sem pessoas reais. Iluminação cinematográfica, sombras suaves, alta nitidez.'),
    ('Story 9:16 · estude grátis', 'Arte vertical 1080x1920 para Stories, estilo 3D premium, fundo azul-petróleo escuro com brilho laranja suave. Um smartphone moderno flutuando inclinado mostra uma tela de app de estudos com uma trilha de lições em círculos coloridos. Atrás dele, a palavra gigante "GRÁTIS" em letras 3D brancas com reflexo. Texto: "Estude grátis para o concurso de Palmital" e "20 questões · sem Pix e sem cartão". Espaço livre no topo e na base (zonas seguras do Stories). Sem logos de terceiros, sem pessoas reais, tipografia arredondada, cores laranja #FF6A1F e turquesa #22C3B5.'),
    ('Story 9:16 · grupo de estudos', 'Arte vertical 1080x1920, estilo 3D moderno, fundo verde-escuro com luz dourada difusa. Um celular mostra uma conversa de grupo genérica (sem logotipo de aplicativo) com o balão "Questão do dia" e alternativas A e B. Ao redor, ícones 3D flutuando: livro, lápis, check verde e relógio. Texto grande: "Grupo de estudos grátis" e "Uma questão comentada por dia · Concurso de Palmital". Visual limpo, alto contraste, tipografia arredondada pesada, sem marcas de terceiros, sem pessoas reais.'),
    ('Post quadrado · contagem das inscrições', 'Arte quadrada 1080x1080, estilo 3D realista, um calendário de mesa vermelho e branco sobre um pedestal escuro com friso de luz laranja, a folha mostrando o dia "27" com círculo de caneta vermelha, uma folha voando. Fundo vinho escuro com luz de estúdio. Texto: "Inscrições até 27/12" e "Concurso da Prefeitura de Palmital". Tipografia arredondada pesada, branco e amarelo #FFC233. Sem logos de terceiros, sem pessoas reais, sombras suaves, alta nitidez.'),
    ('Capa de destaque (ícone redondo)', 'Ícone circular 1080x1080 para capa de destaque do Instagram, fundo gradiente laranja #FF6A1F para #D9480F, no centro um ícone 3D branco minimalista de um presente com laço, sombra suave, estilo moderno e limpo, sem texto.'),
]
secoes.append(('prompts', 'Prompts de imagem para o Codex', PROMPTS))

css = """
:root{--bg:#fbf5ea;--ink:#14262a;--muted:#5b6b6d;--band:#0f3d44;--accent:#f26b1d;--card:#fff;--line:#e6dccb;--soft:#f4ecdd;--teal:#007c83}
@media (prefers-color-scheme:dark){:root{--bg:#0d1f22;--ink:#eef3f1;--muted:#a9b8b8;--card:#16343a;--line:#24474e;--soft:#12292e;--teal:#4cc3c9}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
header{background:var(--band);color:#fbf5ea;padding:28px 16px}header h1{margin:0;font-size:28px}header p{margin:8px 0 0;opacity:.9}
nav{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--line);padding:10px 16px;display:flex;gap:8px;overflow-x:auto;z-index:2}
nav a{flex:none;text-decoration:none;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px 12px;font-weight:700;font-size:14px}
main{max-width:860px;margin:0 auto;padding:8px 16px 60px}section{padding-top:26px}h2{font-size:22px;margin:0 0 10px}
.item{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:12px}
.rot{font-weight:800;color:var(--teal);font-size:14px;margin-bottom:6px}
pre{white-space:pre-wrap;word-wrap:break-word;font:15px/1.5 system-ui,sans-serif;background:var(--soft);border-radius:10px;padding:12px;margin:0 0 10px}
button{font:inherit;font-weight:800;background:var(--accent);color:#fff;border:0;border-radius:10px;padding:9px 16px;min-height:42px;cursor:pointer}
button.ok{background:var(--teal)}
"""
js = """
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const t = document.getElementById('t' + b.dataset.i).innerText;
  let ok = false;
  try { await navigator.clipboard.writeText(t); ok = true; } catch (_) {
    const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select();
    try { ok = document.execCommand('copy'); } catch (_) {} a.remove();
  }
  b.textContent = ok ? 'Copiado!' : 'Selecione e copie'; b.classList.toggle('ok', ok);
  setTimeout(() => { b.textContent = 'Copiar'; b.classList.remove('ok'); }, 1600);
});
"""
partes = []
k = 0
for sid, titulo, itens in secoes:
    blocos = []
    for rot, texto in itens:
        blocos.append(f'<div class="item"><div class="rot">{html.escape(rot)}</div><pre id="t{k}">{html.escape(texto)}</pre><button type="button" data-i="{k}">Copiar</button></div>')
        k += 1
    partes.append(f'<section id="{sid}"><h2>{html.escape(titulo)}</h2>{"".join(blocos)}</section>')
menu = ''.join(f'<a href="#{sid}">{html.escape(t.split(" · ")[0] if sid.startswith("q") else t)}</a>' for sid, t, _ in secoes if not sid.startswith('q') or sid == 'q0')
pagina = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kit da campanha de dezembro</title><style>{css}</style></head><body>
<header><h1>Kit da campanha de dezembro</h1><p>Amostra grátis, grupo de estudos e concurso cultural. Toque em Copiar e cole no WhatsApp, no Instagram ou no Codex.</p></header>
<nav aria-label="Seções">{menu}</nav><main>{''.join(partes)}</main><script>{js}</script></body></html>"""
SAIDA.parent.mkdir(parents=True, exist_ok=True)
SAIDA.write_text(pagina, encoding='utf-8')
print(SAIDA, k, 'textos')
