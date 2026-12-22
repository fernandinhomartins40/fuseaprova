"""Série "Saiu o concurso" (v49–v77): um vídeo por dia de 29/11 a 27/12. Fonte única dos roteiros e das legendas.

    python scripts/saiu.py                  # grava roteiros/vNN.json, src/vNN/index.ts e out/saiu-o-concurso/CALENDARIO.md (v52–v77)
    python scripts/saiu.py voz v52 [v53..]  # narração + conferência do nome + trilha + registro no Raiz
    python scripts/saiu.py final v52 [..]   # render e cópia para out/saiu-o-concurso/<dd-mm>-vNN.mp4

O visual de cada vídeo fica em src/saiu/videos.tsx (mesmos nomes de cena: gancho, meio, app, oferta, fecho).
Até 21/12 (prorrogado em 06/12): R$ 197 em até 6x sem juros no cartão. De 22/12 a 27/12: o mesmo preço, sem prazo (D88, Palmital fica em R$ 197 até a prova).
Regras dos anúncios: sem salário, sem preço riscado, sem promessa de aprovação. O nome sai como "o Fuse Aprova é…" ou
"no Fuse Aprova…", que a voz lê como nome (no fim de frase com vírgula ela lê "Fuse a prova"); confere_nome.py confere.
"""
import json
import pathlib
import shutil
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SAIDA = RAIZ / 'out' / 'saiu-o-concurso'
AJUSTES = {'stability': 0.45, 'similarity_boost': 0.8, 'use_speaker_boost': True, 'speed': 1.1}
VOZ_CAMPANHA = ('Pxxu743NJcLUqO1QxfD6', 'Isabela')  # voz comercial e elegante dos vídeos de campanha (78+)
VOZ_GRUPO = ('uSLIsyEZR0zap18vVyEt', 'João')  # masculina, animada e comercial (pedido do dono para o vídeo do grupo)
VOZES = [('7lu3ze7orhWaNeSPowWx', 'Lucas'), ('GDzHdQOi6jjf8zaXhCYD', 'Raquel'), ('ORgG8rwdAiMYRug8RJwR', 'Ana Alice'), ('2CECaLAGTS5NRGxgbcxr', 'Davi Andrei')]
FECHO_A = 'Garanta o seu no link da bio. O Fuse Aprova é o preparatório do concurso da Prefeitura de Palmital.'
FECHO_B = 'O link tá na bio. O Fuse Aprova é o preparatório do concurso de Palmital.'
OFERTA_197 = 'O acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'  # Palmital fica em R$ 197 até a prova (D88)
OFERTA_297 = 'O acesso completo sai por duzentos e noventa e sete reais, à vista no Pix.'
OFERTA_PIX = 'O acesso completo sai por duzentos e noventa e sete reais no Pix, e libera assim que o pagamento é confirmado.'
TAGS = '#ConcursoPalmital #PrefeituraDePalmital #Palmital #FuseAprova #ConcursoPublico'

# (n, dia, título, falas por cena, legenda do post)
VIDEOS = [
    (52, '02/12', 'A contagem começou', {
        'gancho': ['Palmital, a contagem começou: faltam vinte e cinco dias pra acabar a inscrição do concurso da Prefeitura.'],
        'meio': ['Inscrição até vinte e sete de dezembro. Prova em vinte e um de fevereiro. Dá tempo, se você começar agora.'],
        'app': ['No Fuse Aprova, você segue a trilha do seu cargo, treina com questões no estilo da banca FAU e revisa o que errou.'],
        'oferta': ['Até vinte e um de dezembro, tudo isso sai por cento e noventa e sete reais, em até seis vezes sem juros.', 'Depois, duzentos e noventa e sete.'],
        'fecho': [FECHO_B]}, '⏳ A contagem começou: faltam 25 dias para acabar a inscrição do concurso de Palmital.\nDá tempo de começar agora! Fuse Aprova por R$ 197 em até 6x sem juros, até 21/12.\n👉 Link na bio!'),
    (53, '03/12', 'Chegou no grupo', {
        'gancho': ['Já chegou no grupo da família: saiu o concurso da Prefeitura de Palmital. E a pergunta é uma só: por onde começar?'],
        'meio': ['O preparo tem três peças: o conteúdo do seu cargo, as questões da banca e a revisão do que você erra.'],
        'app': ['No Fuse Aprova, as três peças já vêm encaixadas, direto no seu celular.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.', 'Depois, duzentos e noventa e sete.'],
        'fecho': [FECHO_A]}, '💬 Chegou no grupo: saiu o concurso de Palmital! Mas por onde começar?\nConteúdo do cargo, questões da banca e revisão num lugar só. R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (54, '04/12', 'Como estudar?', {
        'gancho': ['Tá pesquisando como estudar pro concurso da Prefeitura de Palmital? Então olha isso.'],
        'meio': ['A resposta é constância: um pouco por dia, todo dia, até a prova.'],
        'app': ['O Fuse Aprova monta esse plano pra você, em lições curtas, pela trilha do seu cargo.'],
        'oferta': ['Até vinte e um de dezembro, sai por cento e noventa e sete reais, em até seis vezes sem juros.', 'Depois, duzentos e noventa e sete.'],
        'fecho': ['Garanta o seu no link da bio. O Fuse Aprova é o preparatório do concurso de Palmital.']}, '🔎 Como estudar para o concurso da Prefeitura de Palmital? Um pouco por dia, todo dia.\nFuse Aprova por R$ 197 em até 6x até 21/12. Depois, R$ 297.\n👉 Link na bio!'),
    (55, '05/12', 'Até 21/12', {
        'gancho': ['Atenção, Palmital: o Fuse Aprova por cento e noventa e sete reais vai só até vinte e um de dezembro.'],
        'meio': ['Não deixe pra última hora: escolha o seu cargo, garanta o preparatório e comece a trilha ainda hoje.'],
        'app': ['Você leva a trilha do seu cargo, simulados no formato da prova e explicação em cada questão.'],
        'oferta': ['Até vinte e um de dezembro: cento e noventa e sete reais, em até seis vezes sem juros no cartão.', 'Depois, duzentos e noventa e sete.'],
        'fecho': ['O link tá na bio. O Fuse Aprova é o preparatório do concurso da Prefeitura de Palmital.']}, '🚨 Atenção: o Fuse Aprova por R$ 197 vai só até 21/12!\nPrepare-se para o concurso de Palmital em até 6x sem juros. Depois, R$ 297.\n👉 Link na bio!'),
    (56, '06/12', 'Faltam 21 dias', {
        'gancho': ['Seis de dezembro. Faltam vinte e um dias pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['Primeiro a inscrição. Depois, estudo todo dia e simulados. Degrau por degrau, até a prova.'],
        'app': ['No Fuse Aprova, cada degrau já está pronto: trilha do cargo, mais de dez mil questões e simulados.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_A]}, '📅 Faltam 21 dias para acabar a inscrição do concurso da Prefeitura de Palmital.\nDegrau por degrau até a prova: trilha, questões e simulados por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (57, '07/12', 'Mire no seu cargo', {
        'gancho': ['Palmital, faltam vinte dias pra encerrar a inscrição do concurso da Prefeitura. São quarenta e nove cargos.'],
        'meio': ['Não estude tudo de tudo. Mire no seu alvo: o edital, o seu cargo e as questões da banca.'],
        'app': ['O Fuse Aprova lê o edital com você e te ajuda a achar o seu cargo.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_B]}, '🎯 São 49 cargos no concurso de Palmital. Qual é o seu?\nO Fuse Aprova ajuda você a achar o seu cargo no edital. R$ 197 em até 6x até 21/12. Inscrições até 27/12!\n👉 Link na bio!'),
    (58, '08/12', 'Lembrete do dia', {
        'gancho': ['Lembrete do dia: faltam dezenove dias pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['Quinze minutos por dia já fazem diferença: uma lição, algumas questões e a revisão do que você errou.'],
        'app': ['O Fuse Aprova tem lembretes de estudo e traz de volta o que você errou, no tempo certo.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_A]}, '📲 Lembrete do dia: faltam 19 dias para acabar a inscrição do concurso de Palmital.\n15 minutos por dia já fazem diferença. Acesso completo por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (59, '09/12', 'Edição extra', {
        'gancho': ['Edição extra: o concurso da Prefeitura de Palmital tem quarenta e nove cargos, e faltam dezoito dias pra se inscrever.'],
        'meio': ['Com dez questões por dia, em quatro semanas são duzentas e oitenta questões feitas.'],
        'app': ['No Fuse Aprova são mais de dez mil questões no estilo da banca, cada uma com explicação.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': ['O link tá na bio. O Fuse Aprova é o preparatório do concurso da Prefeitura de Palmital.']}, '🗞️ Edição extra: 49 cargos e 18 dias para se inscrever no concurso de Palmital!\nTreine com +10 mil questões explicadas, no estilo da banca, por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (60, '10/12', 'Anota aí', {
        'gancho': ['Anota aí: inscrição até vinte e sete de dezembro, prova em vinte e um de fevereiro, e quarenta e nove cargos.'],
        'meio': ['Errou uma questão? Ela volta na revisão, até você acertar.'],
        'app': ['O Fuse Aprova explica cada erro na hora e guarda a questão pra você revisar depois.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': ['Garanta o seu no link da bio. O Fuse Aprova é o preparatório do concurso de Palmital.']}, '📌 Anota aí: inscrição até 27/12 e prova prevista para 21/02 no concurso de Palmital.\nErrou? A questão volta na revisão. Acesso completo por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (61, '11/12', 'Destino: Prefeitura', {
        'gancho': ['Atenção, passageiros com destino à Prefeitura de Palmital: a inscrição segue aberta por mais dezesseis dias.'],
        'meio': ['Daqui até a prova são setenta e dois dias. Tempo bom pra quem começa agora.'],
        'app': ['No Fuse Aprova, a viagem já vem planejada: trilha do seu cargo, simulados e revisão.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': ['Embarque pelo link da bio. O Fuse Aprova é o preparatório do concurso da Prefeitura de Palmital.']}, '🛫 Destino: Prefeitura de Palmital! Faltam 16 dias para acabar a inscrição.\nTrilha do cargo, simulados e revisão para a sua viagem até a prova. R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (62, '12/12', 'Tá na placa', {
        'gancho': ['Tá até na placa: faltam quinze dias pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['Sem plano, você estuda o que aparece e esquece. Com plano, estuda o que cai, revisa os erros e sabe o próximo passo.'],
        'app': ['O Fuse Aprova é esse plano: você abre o app e sabe exatamente o que estudar hoje.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': ['Garanta o seu no link da bio. O Fuse Aprova é o preparatório do concurso de Palmital.']}, '🪧 Tá na placa: faltam 15 dias para acabar a inscrição do concurso de Palmital.\nCom um plano, você sabe o que estudar hoje. Comece por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (63, '13/12', 'Duas semanas', {
        'gancho': ['Faltam duas semanas pra acabar a inscrição do concurso da Prefeitura de Palmital.'],
        'meio': ['O kit do preparo é simples: a trilha do cargo, questões da banca, simulados e revisão.'],
        'app': ['No Fuse Aprova, o kit inteiro cabe no celular, com lições curtas e videoaulas.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': ['O link tá na bio. O Fuse Aprova é o preparatório do concurso da Prefeitura de Palmital.']}, '📦 Faltam duas semanas para acabar a inscrição do concurso de Palmital.\nO kit cabe no celular: trilha, questões, simulados e videoaulas por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (64, '14/12', 'Dada a largada', {
        'gancho': ['Valendo! Faltam treze dias pra acabar a inscrição, e quem larga agora chega mais preparado.'],
        'meio': ['Três passos: faça a inscrição, estude todo dia e treine com simulados no formato da prova.'],
        'app': ['No Fuse Aprova, os três passos já vêm organizados pra você, do primeiro dia até a prova.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_B]}, '🏁 Valendo! Faltam 13 dias para acabar a inscrição do concurso da Prefeitura de Palmital.\nInscreva-se, estude todo dia e treine com simulados. Fuse Aprova por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (65, '15/12', 'Chegou um lembrete', {
        'gancho': ['Chegou um lembrete pra você: faltam doze dias pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['Monte a semana assim: um bloco de estudo por dia, sem pular. Sete dias, sete blocos.'],
        'app': ['O Fuse Aprova cabe na rotina: lições curtas, no seu ritmo, no intervalo ou em casa.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_A]}, '✉️ Chegou um lembrete: faltam 12 dias para acabar a inscrição do concurso de Palmital.\nUm bloco de estudo por dia, no seu ritmo. Acesso completo por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (66, '16/12', 'Urgente', {
        'gancho': ['Urgente: faltam onze dias pra acabar a inscrição do concurso da Prefeitura de Palmital.'],
        'meio': ['Na prova, cada ponto conta. Comece pela base: português, matemática e conhecimentos gerais.'],
        'app': ['No Fuse Aprova, você treina cada parte com questões no estilo da banca FAU.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_B]}, '📢 Urgente: faltam 11 dias para acabar a inscrição do concurso de Palmital!\nComece pela base e treine no estilo da banca FAU. R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (67, '17/12', 'Faltam 10 dias', {
        'gancho': ['No grupo do trabalho, a conversa é uma só: faltam dez dias pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['Coloca na lista da semana: fazer a inscrição, escolher o cargo e estudar quinze minutos por dia.'],
        'app': ['O Fuse Aprova te ajuda a achar o seu cargo no edital e já começa a trilha com você.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_A]}, '👀 A conversa no grupo é uma só: faltam 10 dias para acabar a inscrição em Palmital!\nEscolha o cargo e estude 15 minutos por dia. Fuse Aprova por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (68, '18/12', 'Até quando?', {
        'gancho': ['Até quando vai a inscrição? Até vinte e sete de dezembro. Ou seja: faltam nove dias.'],
        'meio': ['Com pouco tempo, cada hora conta. Estude no alvo: o edital do seu cargo, questões da banca e revisão.'],
        'app': ['No Fuse Aprova, cada questão vem com explicação, e o que você erra volta na revisão.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_B]}, '❓ Até quando vai a inscrição do concurso de Palmital? Até 27/12: faltam 9 dias!\nEstude no alvo: conteúdo do cargo, questões da banca e revisão. R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (69, '19/12', 'A contagem continua', {
        'gancho': ['A contagem continua: faltam oito dias pra acabar a inscrição do concurso da Prefeitura de Palmital.'],
        'meio': ['Com cinco questões por dia, em três semanas você já treinou mais de cem.'],
        'app': ['No Fuse Aprova, o treino é com questões no estilo da banca FAU e simulados no formato da prova.'],
        'oferta': ['Até vinte e um de dezembro, o acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': [FECHO_A]}, '🔢 Faltam 8 dias para acabar a inscrição do concurso da Prefeitura de Palmital.\n5 questões por dia = mais de 100 em 3 semanas. Comece por R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
    (70, '20/12', 'Uma semana', {
        'gancho': ['Vinte de dezembro. Falta uma semana pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['Daqui a uma semana, fecha a inscrição. E, contando de hoje, são sessenta e três dias até a prova.'],
        'app': ['No Fuse Aprova, cada um desses dias vira uma lição da trilha do seu cargo.'],
        'oferta': ['Amanhã é o último dia do valor promocional: cento e noventa e sete reais, em até seis vezes sem juros.', 'Depois do dia vinte e um, duzentos e noventa e sete.'],
        'fecho': ['O link tá na bio. O Fuse Aprova é o preparatório do concurso da Prefeitura de Palmital.']}, '🗓️ Falta 1 semana para acabar a inscrição do concurso de Palmital!\nAproveite cada dia até a prova com a trilha do seu cargo. R$ 197 em até 6x só até amanhã, 21/12.\n👉 Link na bio!'),
    (71, '21/12', 'Seu celular avisou', {
        'gancho': ['Seu celular tá avisando: faltam seis dias pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['O segredo é revisar: a questão que você erra hoje volta depois, até virar acerto.'],
        'app': ['O Fuse Aprova faz isso sozinho: guarda os seus erros e traz de volta no tempo certo.'],
        'oferta': ['Hoje é o último dia: cento e noventa e sete reais, em até seis vezes sem juros.', 'Amanhã, duzentos e noventa e sete.'],
        'fecho': ['Garanta o seu no link da bio. O Fuse Aprova é o preparatório do concurso de Palmital.']}, '📳 Seu celular avisou: faltam 6 dias para acabar a inscrição em Palmital!\nO segredo é revisar: no Fuse Aprova, o que você erra volta no tempo certo. Hoje é o último dia do R$ 197 em até 6x.\n👉 Link na bio!'),
    (72, '22/12', 'A areia tá correndo', {
        'gancho': ['A areia tá correndo: faltam cinco dias pra acabar a inscrição do concurso de Palmital.'],
        'meio': ['Não precisa de horas: quinze minutos por dia, com lição, questões e revisão, já te colocam no ritmo.'],
        'app': ['O Fuse Aprova organiza esses quinze minutos pra você, todo dia, até a prova.'],
        'oferta': [OFERTA_197],
        'fecho': ['O link tá na bio. O Fuse Aprova é o preparatório do concurso da Prefeitura de Palmital.']}, '⌛ A areia tá correndo: faltam 5 dias para acabar a inscrição do concurso de Palmital.\n15 minutos por dia já colocam você no ritmo. Fuse Aprova por R$ 197 em até 6x sem juros.\n👉 Link na bio!'),
    (73, '23/12', 'Notícia do dia', {
        'gancho': ['Notícia do dia: faltam quatro dias pra acabar a inscrição do concurso da Prefeitura de Palmital.'],
        'meio': ['O caminho é este: inscrição até vinte e sete, trilha do cargo todo dia e simulados antes da prova.'],
        'app': ['No Fuse Aprova, esse caminho já vem pronto, degrau por degrau.'],
        'oferta': ['O acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': ['Garanta o seu no link da bio. O Fuse Aprova é o preparatório do concurso de Palmital.']}, '📰 Notícia do dia: faltam 4 dias para acabar a inscrição do concurso de Palmital!\nComece antes do Natal, degrau por degrau, por R$ 197 em até 6x sem juros.\n👉 Link na bio!'),
    (74, '24/12', 'Um presente', {
        'gancho': ['Na véspera de Natal, que tal um presente pro seu futuro? Faltam três dias pra acabar a inscrição de Palmital.'],
        'meio': ['Quem deixa pra janeiro corre no fim. Quem começa agora estuda com calma e revisa com tempo.'],
        'app': ['O Fuse Aprova é o presente certo: trilha do seu cargo, questões da banca e simulados.'],
        'oferta': ['O acesso completo sai por cento e noventa e sete reais, em até seis vezes sem juros.'],
        'fecho': ['Garanta o seu no link da bio. E o Fuse Aprova deseja um feliz Natal pra você e sua família.']}, '🎁 Que tal um presente para o seu futuro? Faltam 3 dias para a inscrição em Palmital acabar!\nComece a estudar com calma por R$ 197 em até 6x sem juros. Feliz Natal para você e sua família!\n👉 Link na bio!'),
    (75, '25/12', 'Feliz Natal', {
        'gancho': ['Feliz Natal, Palmital! E um lembrete de presente: faltam só dois dias pra acabar a inscrição do concurso.'],
        'meio': ['O preparo cabe numa caixa só: trilha do cargo, questões, simulados e revisão.'],
        'app': ['No Fuse Aprova, tudo isso fica no seu celular, pra estudar no seu ritmo.'],
        'oferta': [OFERTA_197],
        'fecho': [FECHO_B]}, '🎄 Feliz Natal, Palmital! Faltam só 2 dias para acabar a inscrição do concurso da Prefeitura.\nTrilha, questões, simulados e revisão no seu celular. R$ 197 em até 6x sem juros.\n👉 Link na bio!'),
    (76, '26/12', 'Última chamada', {
        'gancho': ['Última chamada: a inscrição do concurso de Palmital acaba amanhã, vinte e sete de dezembro.'],
        'meio': ['Hoje ainda dá tempo: separe os documentos, faça a inscrição e garanta o seu preparatório.'],
        'app': ['Depois da inscrição, o Fuse Aprova te acompanha todo dia até a prova.'],
        'oferta': [OFERTA_197],
        'fecho': [FECHO_A]}, '📣 Última chamada: amanhã, 27/12, acaba a inscrição do concurso de Palmital!\nFaça a sua no site da FAU e garanta também o preparatório Fuse Aprova por R$ 197 em até 6x sem juros.\n👉 Link na bio!'),
    (77, '27/12', 'É hoje', {
        'gancho': ['É hoje: último dia de inscrição no concurso da Prefeitura de Palmital.'],
        'meio': ['Faça a inscrição hoje, no site da FAU. Depois, são cinquenta e seis dias até a prova.'],
        'app': ['E aproveite: garanta também o seu preparatório no Fuse Aprova, pra buscar a sua vaga na Prefeitura.'],
        'oferta': [OFERTA_197],
        'fecho': ['Então são dois passos: faça a sua inscrição no site da FAU, e garanta o seu preparatório no link da bio.']}, '🚨 É hoje! Último dia de inscrição no concurso da Prefeitura de Palmital.\n1️⃣ Inscreva-se na prova pelo site da FAU.\n2️⃣ Garanta também o seu preparatório Fuse Aprova: R$ 197 em até 6x sem juros.\n👉 Preparatório no link da bio!'),
]
# Campanha da amostra grátis e do sorteio (D51, 01/12): fora do calendário diário, postar quando quiser.
EXTRAS = [
    (78, 'campanha', 'Sorteio', {
        'gancho': ['Atenção, Palmital! Este é o vídeo oficial do sorteio de três acessos completos ao preparatório do concurso da Prefeitura.'],
        'meio': ['Pra participar é simples: siga o perfil, comente neste vídeo marcando três amigos e reposte este vídeo nos seus Stories.'],
        'app': ['E enquanto o sorteio não sai, você já pode estudar grátis: são vinte questões na trilha do seu cargo.'],
        'oferta': ['O sorteio acontece no dia quatorze de dezembro, ao vivo. E cada comentário com três amigos novos vale mais uma chance.'],
        'fecho': ['Comente agora neste vídeo. As regras estão no link da bio. O Fuse Aprova é o preparatório do concurso de Palmital.']},
     '🎁 VÍDEO OFICIAL DO SORTEIO: 3 acessos completos ao preparatório do concurso de Palmital!\nPara participar:\n1️⃣ Siga o perfil\n2️⃣ Comente neste vídeo marcando 3 amigos (cada comentário com 3 amigos novos vale mais uma chance)\n3️⃣ Reposte este vídeo nos seus Stories marcando o perfil\n📅 Sorteio ao vivo em 14/12. Regras no link da bio. Esta ação não tem vínculo com o Instagram.'),
    (79, 'campanha', 'Estude grátis', {
        'gancho': ['Agora dá pra estudar grátis pro concurso da Prefeitura de Palmital. Sem Pix e sem cartão.'],
        'meio': ['Crie a sua conta, escolha o seu cargo e faça vinte questões no estilo da banca, com explicação.'],
        'app': ['No Fuse Aprova, você vê na prática como é estudar pela trilha do seu cargo.'],
        'oferta': ['E tem mais: entre no grupo de estudos no WhatsApp e receba uma questão comentada por dia.'],
        'fecho': [FECHO_B]},
     '📚 Agora dá pra estudar GRÁTIS para o concurso da Prefeitura de Palmital!\nCrie a conta, escolha o seu cargo e faça 20 questões no estilo da banca, com explicação. Sem Pix e sem cartão.\n💬 E entre no grupo de estudos: uma questão comentada por dia.\n👉 Link na bio!'),
    # v80: só o grupo, sem falar do Fuse Aprova e sem oferecer produto (teste: o grupo sozinho atrai mais?)
    (80, 'campanha', 'O grupo', {
        'gancho': ['Atenção, Palmital! Tem grupo de estudos grátis no WhatsApp pro concurso da Prefeitura!'],
        'meio': ['Todo dia, às oito da manhã, chega uma questão da banca da prova. E às oito da noite, a resposta comentada.'],
        'app': ['Pra entrar é fácil: toque no link da bio e entre no grupo.'],
        'oferta': ['É grátis, todo dia, até o dia da prova.'],
        'fecho': ['Corre, que o link tá na bio! Entra agora e bora estudar!']},
     '💬 Grupo de estudos GRÁTIS no WhatsApp para o concurso da Prefeitura de Palmital!\n📌 Uma questão da banca todo dia às 8h\n✅ A resposta comentada às 20h\nTodo dia, até a prova (21/02).\n👉 Entre pelo link da bio!'),
    # v81 (07/12): como fazer a inscrição, tudo do Edital nº 01/2026 (itens 3.1, 5.2 a 5.12) e dos botões do site da FAU
    (81, 'campanha', 'Como se inscrever', {
        'gancho': ['Não sabe fazer a inscrição no concurso da Prefeitura de Palmital? Vem comigo, que eu te mostro no site de verdade.'],
        'meio': ['A inscrição é só pela internet. Abra o navegador e digite: concursos FAU ponto com ponto bê érre.', 'Desça até concursos abertos e toque em saiba mais, na Prefeitura Municipal de Palmital.', 'Aqui ficam o edital e o cronograma. Desça até o fim e toque em inscreva-se aqui.'],
        'app': ['Se é a sua primeira vez, toque em primeira inscrição.', 'Preencha o cadastro completo: nome, CPF, endereço, celular, e-mail e uma senha. Guarde essa senha.', 'No final, marque que concorda com as normas do edital e toque em cadastrar e continuar. Depois, escolha o seu cargo com atenção, porque não dá pra trocar, e gere o boleto.'],
        'oferta': ['A taxa é de cem, cento e cinquenta ou duzentos reais, conforme a escolaridade do cargo. Pague o boleto em qualquer banco até vinte e oito de dezembro. Pix não vale.', 'Ainda não sabe qual cargo escolher? Use o Encontre o seu cargo: você conta a sua escolaridade e vê os cargos em que pode concorrer, antes de fazer a inscrição. É grátis e sem cadastro.'],
        'fecho': ['A inscrição vai até vinte e sete de dezembro. O Encontre o seu cargo tá no Fuse Aprova, pelo link da bio.']},
     '📝 Como fazer a inscrição no concurso da Prefeitura de Palmital:\n1️⃣ Entre em www.concursosfau.com.br\n2️⃣ Concursos abertos > Prefeitura Municipal de Palmital > Inscreva-se aqui\n3️⃣ Faça o cadastro e escolha o seu cargo (depois não dá para trocar)\n4️⃣ Gere o boleto: R$ 100 (fundamental), R$ 150 (médio/técnico) ou R$ 200 (superior)\n5️⃣ Pague em qualquer banco até 28/12. Pix, transferência e depósito não valem.\n📅 Inscrições até 27/12 às 23h59.\n🔎 Não sabe qual cargo escolher? Use o Encontre o seu cargo, grátis e sem cadastro, antes de se inscrever: link na bio.\nFonte: Edital nº 01/2026, itens 3.1 e 5.2 a 5.12.'),
]
SEM_MARCA = {80}  # sem a logo no fim e sem o nome na narração
ANTERIORES = [
    (49, '29/11', 'Plantão', '📺 Plantão: saiu o concurso da Prefeitura de Palmital! São 49 cargos, com prova prevista para 21/02.\nEstude pela trilha do seu cargo por R$ 197 em até 6x sem juros, até 21/12.\n👉 Link na bio!'),
    (50, '30/11', 'A rota até a prova', '🗺️ Saiu o edital, e a sua rota até a prova da Prefeitura de Palmital começa agora.\nQuestões da banca com explicação e revisão dos erros: R$ 197 em até 6x até 21/12. Depois, R$ 297.\n👉 Link na bio!'),
    (51, '01/12', 'Notificação', '🔔 Atenção, Palmital: inscrições abertas até 27/12 no concurso da Prefeitura!\nEstude pelo celular, em lições curtas e no seu ritmo. R$ 197 em até 6x até 21/12.\n👉 Link na bio!'),
]
POSTS = ANTERIORES + [(n, d, t, leg) for n, d, t, _, leg in VIDEOS]  # usado também por scripts/legendas2.py
SOBRA = '{ gancho: 25, meio: 15, app: 15, oferta: 20, fecho: 45 }'


def dia_pasta(dia: str) -> str:
    return dia.replace('/', '-')


def gerar() -> None:
    assert [n for n, *_ in VIDEOS] == list(range(52, 78))
    calendario = ['# Série "Saiu o concurso": um vídeo por dia (29/11 a 27/12)', '',
                  'Os arquivos estão nesta pasta com a data no nome (`dd-mm-vNN.mp4`). Cronograma refeito em 06/12: um por dia às 12h.',
                  'Até 21/12 os vídeos falam de R$ 197 em até 6x (prorrogado em 06/12); desde 22/12, de R$ 197 em até 6x sem prazo (D88).', '',
                  '| Dia | Vídeo | Título |', '|---|---|---|']
    calendario += [f'| {d} | v{n} | {t} |' for n, d, t, _ in ANTERIORES]
    for i, (n, dia, titulo, falas, legenda) in enumerate(VIDEOS + EXTRAS):
        v = f'v{n}'
        texto = ' '.join(t for lista in falas.values() for t in lista).lower()
        assert 'salário' not in texto and 'aprovad' not in texto and 'garantimos' not in texto, v
        assert ('197' in legenda) == (n <= 77), v  # D88: R$ 197 até a prova
        assert ('cento e noventa e sete' in texto) == (n <= 77), v
        assert n not in SEM_MARCA or not any(x in texto + legenda.lower() for x in ('fuse', 'r$', 'reais')), v
        voz, nome = VOZ_GRUPO if n in SEM_MARCA else VOZ_CAMPANHA if n >= 78 else VOZES[3] if n == 74 else VOZES[(i + 3) % 4]  # v74 era Raquel, voz proibida pelo dono; a roda segue a dos anteriores: 49 Lucas, 50 Raquel, 51 Ana Alice, 52 Davi…
        arq = RAIZ / 'roteiros' / f'{v}.json'
        anterior = json.loads(arq.read_text(encoding='utf-8')) if arq.exists() else {}
        roteiro = dict(voz=voz, nomeVoz=nome, modelo='eleven_v4', semente=500 + n * 7, ajustes=AJUSTES,
                       pronuncia={'Fuse': 'Fúzi', 'Aprova': 'Aprôva', 'FAU': 'Fáu'}, titulo=titulo, dia=dia, falas=falas)
        # mantém as sementes que o confere_nome achou, nas falas que não mudaram
        velhas = {f'{c}:{i + 1}': t for c, l in anterior.get('falas', {}).items() for i, t in enumerate(l)}
        novas = {f'{c}:{i + 1}': t for c, l in falas.items() for i, t in enumerate(l)}
        sementes = {k: x for k, x in anterior.get('sementes', {}).items() if velhas.get(k) == novas.get(k) and anterior.get('voz') == voz}
        if sementes:
            roteiro['sementes'] = sementes
        arq.write_text(json.dumps(roteiro, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        pasta = RAIZ / 'src' / v
        pasta.mkdir(exist_ok=True)
        (pasta / 'index.ts').write_text(
            f'// {v} · série "Saiu o concurso" · {dia} · "{titulo}" — gerado por scripts/saiu.py (visual em src/saiu/videos.tsx)\n'
            + ('' if n in SEM_MARCA else "import { CenaMarca } from '../comum';\n")
            + "import { montarLinha } from '../linhaDoTempo';\n"
            "import { VIDEOS } from '../saiu/videos';\n"
            "import { criarVideo } from '../Video';\n"
            "import narracao from './narracao.json';\n\n"
            f"export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {{}}, {'false' if n in SEM_MARCA else 'true'}, {SOBRA});\n\n"
            f"export const Video = criarVideo({{ linha, componentes: {{ ...VIDEOS.{v}.cenas{'' if n in SEM_MARCA else ', marca: CenaMarca'} }}, transicoes: VIDEOS.{v}.transicoes, trilha: 'audio/{v}/trilha.wav' }});\n",
            encoding='utf-8')
        if n <= 77:
            calendario.append(f'| {dia} | {v} | {titulo} |')
    calendario += ['', '## Legendas para o post', '']
    for n, dia, titulo, legenda in POSTS:
        calendario += [f'**{dia} · v{n} · {titulo}**', '', f'{legenda}', '', TAGS, '']
    calendario += ['## Campanha (postar quando quiser)', '']
    for n, _, titulo, _, legenda in EXTRAS:
        calendario += [f'**v{n} · {titulo}**', '', legenda, '', TAGS, '']
    calendario += ['Aviso em todo vídeo: o Fuse Aprova não tem vínculo com a FAU-Unicentro nem com a Prefeitura de Palmital.', '']
    SAIDA.mkdir(parents=True, exist_ok=True)
    (SAIDA / 'CALENDARIO.md').write_text('\n'.join(calendario), encoding='utf-8')
    print('roteiros e índices gravados:', len(VIDEOS))


def roda(*cmd: str) -> None:
    subprocess.run([sys.executable, *cmd], check=True, cwd=RAIZ)


def voz(v: str) -> None:
    (RAIZ / 'src' / v / 'momentos.json').unlink(missing_ok=True)
    narr = RAIZ / 'src' / v / 'narracao.json'
    if not narr.exists():
        roda('scripts/narracao.py', v)
    # regrava só as falas cujo texto mudou no roteiro depois da gravação
    falas = json.loads((RAIZ / 'roteiros' / f'{v}.json').read_text(encoding='utf-8'))['falas']
    gravadas = json.loads(narr.read_text(encoding='utf-8'))
    mudou = [f'{c}:{i + 1}' for c, l in falas.items() for i, t in enumerate(l) if t not in [g['texto'] for g in gravadas[c][i:i + 1]]]
    if mudou:
        roda('scripts/narracao.py', v, '--so', *mudou)
    roda('scripts/confere_nome.py', v)
    roda('scripts/trilha.py', v)
    sys.path.insert(0, str(RAIZ / 'scripts'))
    import um
    um.registra(v)


def final(v: str) -> None:
    n = int(v[1:])
    dia = {n2: d for n2, d, *_ in VIDEOS + EXTRAS} | {n2: d for n2, d, *_ in ANTERIORES}
    roda('scripts/render.py', v)
    SAIDA.mkdir(parents=True, exist_ok=True)
    destino = SAIDA / f'{dia_pasta(dia[n])}-{v}.mp4'
    shutil.copyfile(RAIZ / 'out' / f'{v}-final.mp4', destino)
    print('copiado:', destino)


if __name__ == '__main__':
    if len(sys.argv) == 1:
        gerar()
    else:
        acao, *vs = sys.argv[1:]
        for v in vs:
            {'voz': voz, 'final': final}[acao](v)
