# Roteiros · Saúde, pacotes "pontos que mais caem" (fábrica, VA-1301 em diante)

Itens da fila `docs/plano-conteudo/fila-videos.json` com área "Saúde" e tipo `novo-pacote`, na ordem de `n`. Formato: ver [PLANO.md](PLANO.md#2-formato-do-roteiro). Cada pacote é um vídeo "Pontos que mais caem", com abertura curta, um bloco de 15 a 30 s por tópico (tópicos do mesmo assunto viram um bloco só) e resumo; até 150 s. Cada `_tela:_` começa com o recurso visual da [FABRICA-VIDEOS.md](../plano-conteudo/FABRICA-VIDEOS.md#visual-igual-na-qualidade-diferente-no-jeito) entre colchetes. Família visual: acento verde-água, ícones de corpo, rede e unidade de saúde. ⚖️ = conferir a norma vigente antes de gravar. **Questões-alvo** são ids reais da produção lidos para escrever o roteiro; o vídeo ensina o conceito e não resolve nenhuma delas. A linha `<!-- fila n=… -->` liga o roteiro ao item da fila (lida pelo `atualiza_fila.py`).

---

## VA-1301 · Pontos que mais caem: dengue e arboviroses
`pontos-doencas-transmissiveis-1` · Doenças transmissíveis · 11 questões · fila nº 424
<!-- fila n=424 -->

1. **abertura**
   - "Dengue cai em toda prova da saúde. Vamos aos pontos que mais aparecem: o tipo de vírus, os sorotipos, os sinais de alarme, a forma grave e o remédio proibido."
   - _tela:_ [classificação em caixas] mosquito no centro e cinco caixas verde-água em volta.
2. **arbovirose**
   - "Dengue é causada por um vírus, não por bactéria. É uma arbovirose: vírus transmitido por artrópode, no caso a fêmea do Aedes aegypti."
   - "Zika, chikungunya e febre amarela urbana entram no mesmo grupo. A dengue é uma doença febril aguda."
   - _tela:_ [cartão de lei] "ARBOvirose = ARthropod BOrne" com o mosquito; ~bactéria~ riscada.
3. **sorotipos**
   - "O vírus tem quatro sorotipos: DEN-1, 2, 3 e 4. Pegar um deles protege para sempre só contra aquele tipo."
   - "Qualquer sorotipo pode causar forma grave, mas o risco aumenta na segunda ou terceira infecção."
   - _tela:_ [contador] quatro bolinhas numeradas; um escudo cobre só a primeira; a segunda pisca em vermelho.
4. **alarme**
   - "O Ministério da Saúde classifica em três: dengue sem sinais de alarme, com sinais de alarme e dengue grave. O nome 'dengue hemorrágica' é antigo."
   - "Os sinais de alarme costumam surgir quando a febre cai, entre o terceiro e o sétimo dia: dor na barriga forte e contínua, vômitos que não param, tontura ao levantar, sangramento de mucosa e sonolência ou irritação."
   - _tela:_ [linha do tempo] dias 1 a 7, faixa vermelha do 3º ao 7º, com os sinais caindo como cartões.
5. **grave**
   - "Dengue grave é uma de três coisas: choque por perda de plasma, sangramento grave ou dano grave em órgão."
   - "Choque aparece como pulso rápido e fraco, mãos e pés frios, enchimento capilar lento e pressão convergente, com a diferença entre máxima e mínima de 20 ou menos."
   - _tela:_ [classificação em caixas] três caixas: choque · sangramento grave · órgão; a primeira abre a lista de sinais.
6. **cuidados**
   - "Na suspeita, beber muito líquido desde o primeiro dia e procurar a unidade de saúde. Nada de esperar."
   - "E nunca usar ácido acetilsalicílico, o AAS, nem anti-inflamatórios: eles aumentam o risco de sangramento."
   - _tela:_ [tabela comparativa] ✓ água e soro · ✓ procurar a unidade · ✗ AAS e anti-inflamatório.
7. **pergunta**
   - "Pergunta-relâmpago: a febre baixou no quinto dia e veio dor forte na barriga. Melhorou ou piorou?"
   - _tela:_ [pergunta-relâmpago] termômetro descendo e um alerta piscando.

**Resumo:** "Dengue é vírus: arbovirose" · "Sinais de alarme quando a febre cai" · "Sem AAS e com muito líquido".

**Questões-alvo:** b62810ba-f51f-5825-8a28-1da48327d0a9 · c58e58f5-e1d0-575e-aeef-5509a1240031 · 79cc7333-d60d-508b-9cca-89e8f6ca857f · 36bfc8a2-4afc-595c-a58b-cd128bea3eb2 · fd482502-1ed5-5813-b9e0-78d547136793 · 0ff22cff-210b-5c36-be75-767305336411 · 4b4850b9-ef16-58c3-83cf-6c554113d9f6 · 1a0c1f0f-283b-5f1a-af49-7ff350e30010

> Fonte: Ministério da Saúde, *Dengue: diagnóstico e manejo clínico, adulto e criança*, 6ª ed., 2024 (bvsms.saude.gov.br). Algumas questões ainda usam "forma clássica" e "hemorrágica": o vídeo cita os nomes antigos só para o aluno reconhecer.

---

## VA-1302 · Pontos que mais caem: vacinas e rede de frio
`pontos-imunizacao-2` · Imunização · 8 questões · fila nº 425
<!-- fila n=425 -->

1. **abertura**
   - "Seis pontos de vacina que as provas adoram: o que é vacina, a rede de frio, o calendário da criança, o adolescente, a febre amarela e o papel do agente comunitário."
   - _tela:_ [classificação em caixas] caderneta de vacinação abrindo em seis abas.
2. **conceito**
   - "Vacina é o produto biológico que estimula o corpo a fabricar anticorpos. Imunização é o resultado: a pessoa ficou protegida."
   - _tela:_ [tabela comparativa] vacina = o produto (frasco) × imunização = a proteção (escudo).
3. **rede-frio**
   - "Vacina estraga fora da temperatura certa. A rede de frio é a logística que mantém a qualidade do imunobiológico do laboratório até o braço do paciente."
   - "Ela passa pelas instâncias nacional, estadual, regional, municipal e local, que é a sala de vacina."
   - _tela:_ [fluxograma] caixa térmica passando por cinco degraus: nacional → estadual → regional → municipal → local, com um termômetro de +2 °C a +8 °C. ⚖️
4. **crianca**
   - "No calendário da criança, a penta e a VIP vêm aos 2, 4 e 6 meses. A meningocócica C, aos 3 e 5 meses. A febre amarela, aos 9 meses. E aos 15 meses chegam reforços como DTP e VIP, mais hepatite A e varicela."
   - _tela:_ [linha do tempo] régua de 0 a 15 meses com as vacinas pingando em cada marco.
5. **febre-amarela**
   - "Febre amarela: uma dose aos 9 meses e um reforço aos 4 anos. Quem toma a primeira dose depois dos 5 anos fica com dose única, sem reforço a cada dez anos. Prova antiga ainda fala em dez anos."
   - _tela:_ [linha do tempo] 9 meses → 4 anos; o cartão "a cada 10 anos" aparece e é riscado. ⚖️
6. **adolescente**
   - "No adolescente, as estrelas são a HPV e a meningocócica ACWY, que protege contra quatro tipos de meningococo."
   - _tela:_ [cartão de lei] dois cartões: HPV · ACWY, com a faixa de idade ao lado. ⚖️
7. **acs**
   - "E o agente comunitário? Ele confere a caderneta na visita e encaminha para a sala de vacina quem está com dose atrasada ou faltou no dia marcado. Vacinar é da enfermagem; buscar é do agente."
   - _tela:_ [fluxograma] casa → caderneta com uma dose em vermelho → seta para a sala de vacina.

**Resumo:** "Vacina é o produto; imunização, o resultado" · "Rede de frio: do nacional ao local" · "Febre amarela: 9 meses e 4 anos".

**Questões-alvo:** e4b414ea-f2ff-5edb-8fed-bde82e6f7334 · 816241e8-8ecf-5e18-919d-5524a0301ca7 · 02ef2cb7-3c9c-5888-942a-4fdd4308a125 · 9d836fe6-858b-5159-89b8-730878ef82b4 · 9d7bd4d3-2b51-57a1-8461-396d05a270fe · a98c42e4-3799-5692-bf89-bd520e62e5be · 1d241e7e-a302-5c87-87b3-5c13bd0ed5d4

> Fonte: Calendário Nacional de Vacinação 2026, criança (gov.br/saude, PNI: febre amarela aos 9 meses e reforço aos 4 anos; VIP 2, 4, 6 e 15 meses; DTP aos 15 meses e 4 anos; hepatite A e varicela aos 15 meses); *Manual de Rede de Frio do PNI*, 5ª ed., 2017 (bvsms). ⚖️ Idades da HPV e da ACWY mudaram em 2024 e 2025: conferir no calendário do adolescente antes de gravar.

---

## VA-1303 · Pontos que mais caem: amamentação e sinais de perigo na criança
`pontos-saude-crianca-6` · Saúde da criança · 8 questões · fila nº 427
<!-- fila n=427 -->

1. **abertura**
   - "Saúde da criança em seis pontos: pega, benefícios do leite materno, sinais de perigo no bebê pequeno, derrame na pneumonia, anemia e violência."
   - _tela:_ [classificação em caixas] silhueta de bebê com seis ícones em volta.
2. **pega**
   - "Pega boa tem quatro sinais: boca bem aberta, lábio de baixo virado para fora, queixo encostado na mama e mais aréola aparecendo em cima da boca do que embaixo."
   - _tela:_ [tabela comparativa] desenho do bebê no peito com as quatro marcas ✓ acendendo uma a uma.
3. **beneficios**
   - "O leite materno tem tudo de que o bebê precisa e protege contra infecções. Mas o benefício vai além: ajuda a mãe, economiza para a família e reduz doença e gasto para a sociedade."
   - _tela:_ [pirâmide] círculos crescendo: bebê → mãe → família → sociedade.
4. **perigo**
   - "Bebê com menos de 2 meses piora muito rápido. Vai para a urgência se não consegue mamar, tem convulsão, respira muito rápido, tem febre ou fica frio demais, ou está molinho, sem reagir."
   - "O agente comunitário que vê um desses sinais encaminha na hora; não espera a próxima visita."
   - _tela:_ [classificação em caixas] cartões vermelhos com ícones: mamadeira riscada · raio · pulmão acelerado · termômetro · bebê dormindo demais. ⚖️
5. **derrame**
   - "Na pneumonia, pode juntar líquido entre o pulmão e a parede do tórax: é o derrame pleural parapneumônico. Ele é um exsudato, líquido rico em proteína, por ser inflamatório."
   - "No exame, o som fica abafado na percussão e o murmúrio do pulmão diminui."
   - _tela:_ [cartão de lei] pulmão com faixa azul embaixo e o rótulo *exsudato = rico em proteína*.
6. **anemia**
   - "A anemia mais comum na infância é a ferropriva, por falta de ferro. Por isso o Ministério da Saúde dá ferro de prevenção para crianças pequenas."
   - "Truque do nome: ferropriva, privada de ferro. Aplástica, a medula não produz. Falciforme, a hemácia em forma de foice."
   - _tela:_ [tabela comparativa] três nomes com a raiz destacada: *ferro*-priva · a-*plástica* · *falci*-forme.
7. **violencia**
   - "Na violência contra a criança, a negligência é a forma mais comum. Suspeita já obriga a notificar e a avisar o Conselho Tutelar."
   - "E a síndrome de Munchausen por procuração não é doença do corpo: é o cuidador que inventa ou provoca sintomas na criança."
   - _tela:_ [fluxograma] suspeita → ficha de notificação → Conselho Tutelar.

**Resumo:** "Pega: boca aberta, queixo na mama" · "Menor de 2 meses com sinal de perigo: urgência" · "Negligência é a violência mais comum".

**Questões-alvo:** 6a4f3f95-0716-5cce-8cf7-dba559e0f878 · 21ee9621-28f7-55c6-98c6-a1f556c12bd8 · 681aa1f6-75d4-5fae-8b43-3567db38d061 · a69670c6-1d2b-52d4-a68b-e7108b48196b · 4d39c588-84e7-5bc5-9c77-a3ff6350feb8 · 6cb31e7b-2de0-5424-8f84-4d5ad123da09 · 1fa810da-3b1e-5cdc-9f9d-db6b30dcac47

> Fonte: Caderno de Atenção Básica nº 23, *Saúde da criança: aleitamento materno e alimentação complementar*, 2015, e nº 33, *Crescimento e desenvolvimento*, 2012 (bvsms); AIDPI Criança, 2017 (sinais de perigo no menor de 2 meses); ECA, art. 13 e 245 (planalto.gov.br). ⚖️ Conferir a lista exata de sinais de perigo do AIDPI.

---

## VA-1304 · Pontos que mais caem: câncer, diabetes, gordura no sangue e síndrome metabólica
`pontos-doencas-cronicas-nao-transmissiveis-2` · Doenças crônicas não transmissíveis · 8 questões · fila nº 429
<!-- fila n=429 -->

1. **abertura**
   - "Doenças crônicas em cinco pontos: o que é câncer, a insulina, os nomes que confundem, a gordura no sangue e a síndrome metabólica."
   - _tela:_ [classificação em caixas] corpo em silhueta com cinco ícones: célula, pâncreas, pulmão, gota de gordura, fita métrica.
2. **cancer**
   - "Câncer é quando células de um órgão passam a se dividir sem controle e formam um tumor. Ele recebe o nome do lugar onde começou: se começou na próstata, é câncer de próstata, mesmo que se espalhe."
   - _tela:_ [fluxograma] uma célula vira duas, quatro, oito, até virar uma bola; rótulo "nome = órgão de origem".
3. **insulina**
   - "A insulina é um hormônio do pâncreas. Ela funciona como uma chave: abre a célula para a glicose do sangue entrar e virar energia. Sem a chave, o açúcar sobra no sangue. Isso é o diabetes."
   - _tela:_ [cartão de lei] chave com o rótulo *insulina* abrindo uma porta; glicose entrando e virando um raio de energia.
4. **nomes**
   - "Nome médico se lê por partes. Taqui é rápido: taquipneia é respiração rápida. Dis é difícil: dispneia é falta de ar. Dislipidemia é gordura alterada no sangue, colesterol ou triglicerídeo."
   - _tela:_ [tabela comparativa] prefixo · raiz · significado, com *taqui*, *dis* e *lipi* em destaque.
5. **dislipidemia**
   - "Gordura alta no sangue entope artéria e leva a infarto e AVC. O primeiro passo é sempre parar de fumar, mexer o corpo e comer menos gordura saturada."
   - "Para baixar o LDL, o colesterol ruim, o remédio de primeira escolha é a estatina. O fibrato fica para triglicerídeo muito alto."
   - _tela:_ [tabela comparativa] estatina → LDL · fibrato → triglicerídeo; uma artéria desentupindo ao fundo.
6. **metabolica**
   - "Síndrome metabólica é um pacote de fatores de risco que andam juntos, com base na barriga grande e na resistência à insulina."
   - "O diagnóstico pede três de cinco: cintura aumentada, triglicerídeo alto, HDL baixo, pressão alta e glicemia de jejum alta."
   - _tela:_ [contador] cinco caixas; três acendem e aparece "3 de 5 = síndrome metabólica". ⚖️
7. **pergunta**
   - "Pergunta-relâmpago: no HDL, o colesterol bom, o risco está no valor alto ou no baixo?"
   - _tela:_ [pergunta-relâmpago] seta para cima e seta para baixo piscando ao lado de "HDL".

**Resumo:** "Câncer: nome do órgão de origem" · "Insulina é a chave da glicose" · "Síndrome metabólica: 3 de 5 critérios".

**Questões-alvo:** 4f9d80b1-207d-509e-af90-ffbda3acaf05 · 3c77d97c-a5ba-5d3a-90cb-27571b50f30b · 0db5a152-be4b-5812-913c-39ec87b7fbe9 · d5091ff8-0246-5c2a-acc1-1f01cc744e6c · 85be9fa7-b1ee-50aa-a780-8c9a747cc2a7 · efa5dbd6-f3c1-5c6f-995e-31b7cfe10f06 · 0802ec53-0a00-52a7-9df3-4ad8487a02ba · 61fa7c35-c01a-50df-8424-0d6a6a6b84df

> Fonte: INCA, *ABC do câncer*, 2020 (inca.gov.br); Caderno de Atenção Básica nº 36, *Diabetes mellitus*, 2013 (bvsms); I Diretriz Brasileira de Diagnóstico e Tratamento da Síndrome Metabólica (SBC, 2005, critérios NCEP-ATP III); Diretriz Brasileira de Dislipidemias (SBC, 2017). ⚖️ Os valores de corte da síndrome metabólica variam entre NCEP e IDF: o vídeo cita os cinco critérios sem números.

---

## VA-1305 · Pontos que mais caem: o recém-nascido e a criança pequena
`pontos-saude-crianca-5` · Saúde da criança · 8 questões · fila nº 430
<!-- fila n=430 -->

1. **abertura**
   - "Seis pontos da saúde da criança: teste do pezinho, icterícia, infecção do recém-nascido, diarreia, impetigo e posição para mamar."
   - _tela:_ [classificação em caixas] pezinho, bebê amarelado, pulmão, gota, pele e mamada em seis caixas.
2. **pezinho**
   - "O teste do pezinho, da triagem neonatal do SUS, é colhido entre o terceiro e o quinto dia de vida. Ele procura fenilcetonúria, hipotireoidismo congênito, doença falciforme, fibrose cística, hiperplasia adrenal congênita e deficiência de biotinidase."
   - _tela:_ [cartão de lei] pé de bebê com gotinhas e as seis doenças entrando em lista. ⚖️
3. **ictericia**
   - "Icterícia é a pele e o olho amarelos por excesso de bilirrubina. A preocupação é a bilirrubina não conjugada, que pode passar para o cérebro e causar lesão: a icterícia nuclear, ou kernicterus."
   - _tela:_ [fluxograma] hemácia → bilirrubina → fígado; um desvio vermelho leva ao cérebro com o rótulo *kernicterus*.
4. **infeccao**
   - "Infecção no recém-nascido se divide pelo tempo. A precoce aparece nos primeiros dias e vem da mãe, no parto. A tardia aparece depois e costuma vir do ambiente, do berçário ou do hospital."
   - _tela:_ [linha do tempo] dias de vida: faixa "precoce: veio da mãe" e faixa "tardia: veio do ambiente". ⚖️
5. **diarreia**
   - "Diarreia é três ou mais evacuações amolecidas em 24 horas. Aguda dura até 14 dias; persistente, 14 dias ou mais. Disenteria é diarreia com sangue."
   - _tela:_ [linha do tempo] régua de dias com aguda e persistente; uma gota vermelha rotula "disenteria".
6. **impetigo**
   - "Impetigo é a infecção superficial da pele por estafilococo ou estreptococo, com crostas cor de mel ou bolhas. O diagnóstico é clínico, pelo olho do profissional, e o tratamento costuma ser com antibiótico na pele."
   - _tela:_ [cartão de lei] pele com crostas douradas e o rótulo *diagnóstico clínico*.
7. **posicao**
   - "Para mamar bem: bebê virado para a mãe, barriga com barriga, cabeça e corpo alinhados, bem apoiado e com o nariz na altura do mamilo."
   - _tela:_ [classificação em caixas] desenho da mamada com quatro ✓.

**Resumo:** "Pezinho: do 3º ao 5º dia" · "Bilirrubina no cérebro: kernicterus" · "Disenteria = diarreia com sangue".

**Questões-alvo:** 119813e5-2749-564a-9d8d-1755f243ed71 · 06234c59-a2ac-552d-aaab-1e9c1951f997 · a79906ec-8971-5e97-8b0e-857f57c246ae · 9c6e2e8a-5c1a-5f71-8b23-e7896df4b8dd · 701bd332-ba2f-5ae0-9c5c-c7849c8dbdd2 · 563aa61a-933d-58c0-bc4d-d067c9fdd9d9 · 640e3016-86d9-5926-bac3-865f6ea05d0b · 96e9d3fb-611b-5730-b9b8-dcaa54e6eb83

> Fonte: Programa Nacional de Triagem Neonatal, Portaria GM/MS 822/2001 e Lei 14.154/2021 (ampliação em etapas; planalto.gov.br); *Atenção à saúde do recém-nascido*, vol. 2, MS, 2014 (bvsms); manejo da diarreia, MS, cartaz 2023 (gov.br/saude). ⚖️ Conferir quantas doenças o teste do pezinho do SUS já cobre na etapa vigente da Lei 14.154 e o corte de dias da sepse precoce (48 h ou 72 h, conforme a fonte).

---

## VA-1306 · Pontos que mais caem: CME e biossegurança
`pontos-biosseguranca-central-material-esterilizacao-1` · Biossegurança e central de material e esterilização · 11 questões · fila nº 431
<!-- fila n=431 -->

1. **abertura**
   - "Biossegurança em cinco pontos: a CME, os aparelhos dela, o perfurocortante, o aerossol e as barreiras do dia a dia."
   - _tela:_ [classificação em caixas] cinco caixas verde-água com ícones de autoclave, caixa amarela, gotículas, luva e mão.
2. **cme**
   - "CME é a Central de Material e Esterilização. Ela recebe o material usado e devolve pronto para uso: limpo, desinfetado ou esterilizado."
   - "A ordem não muda: primeiro a limpeza. Sujeira e matéria orgânica protegem o micróbio e atrapalham a esterilização."
   - _tela:_ [fluxograma] expurgo → limpeza → preparo → esterilização → guarda, com a primeira etapa em destaque.
3. **aparelhos**
   - "A termodesinfectora lava, desinfeta com calor e seca. A autoclave esteriliza com vapor sob pressão. E o processo é conferido com indicadores químicos e biológicos."
   - _tela:_ [tabela comparativa] termodesinfectora: lava + desinfeta + seca · autoclave: esteriliza com vapor.
4. **perfuro**
   - "Agulha, lâmina e vidro quebrado vão na caixa rígida de perfurocortante, até a linha marcada, e ela é descartada fechada. Nunca se reaproveita."
   - "Acidente com perfurocortante se comunica sempre, mesmo se o corte for pequeno."
   - _tela:_ [cartão de lei] caixa amarela com a linha de limite; ~reutilizar~ riscado. ⚖️
5. **aerossol**
   - "Na odontologia, a caneta de alta rotação joga água e saliva no ar. O aerossol é a principal via de contágio no consultório, por isso máscara, óculos e sugador."
   - _tela:_ [contador] nuvem de gotículas saindo da caneta e chegando ao rosto; óculos e máscara bloqueiam.
6. **barreiras**
   - "A medida mais eficaz é lavar as mãos, com água e sabão ou álcool. Secar com papel-toalha descartável, nunca toalha de pano compartilhada."
   - "EPI é dado pelo empregador, de graça. Ele diminui o risco, mas não zera. E é usado conforme o risco da tarefa, não só quando alguém vê."
   - _tela:_ [classificação em caixas] mão · papel-toalha · EPI; o cartão "zera o risco" aparece e é riscado.

**Resumo:** "Limpar antes de esterilizar" · "Perfurocortante: caixa rígida, sem reuso" · "EPI reduz, não zera o risco".

**Questões-alvo:** 28c30881-33a7-5e71-bf1a-9d39b506d1cf · 003802bf-ac5d-568c-b83e-d8525a00a9db · 01738457-1aee-54fc-a808-37f0a248b566 · 960c0539-1843-57b3-8fa8-a41bfd0e7a26 · 761a4394-bf4f-5ef5-acab-c0dfa158bba8 · 870b8fde-57b5-58a9-b3ed-d6555e45884c · be29678d-159a-53af-8363-abbfd9194f3f · d22e6fe7-9d72-5a46-b18a-f5193f65a85e · 5fb25af5-4933-5865-8739-d366d339f6ca · cdbbcb95-5604-5cc8-85e7-e94ade682cec

> Fonte: Anvisa RDC 15/2012 (processamento de produtos para saúde) e RDC 222/2018 (resíduos, perfurocortante); NR 6 e NR 32 do Ministério do Trabalho (gov.br/trabalho-e-emprego); Anvisa, *Serviços odontológicos: prevenção e controle de riscos*, 2006. ⚖️ Conferir na RDC 222 a regra de preenchimento da caixa de perfurocortante.

---

## VA-1307 · Pontos que mais caem: receptor, reação adversa e antirretroviral
`pontos-farmacologia-5` · Farmacologia · 9 questões · fila nº 434
<!-- fila n=434 -->

1. **abertura**
   - "Farmacologia em cinco pontos: atividade intrínseca, o receptor alfa-2, o efeito anticolinérgico, as reações adversas e o coquetel do HIV."
   - _tela:_ [classificação em caixas] comprimido no centro com cinco cartões em volta.
2. **intrinseca**
   - "Afinidade é a força com que o remédio se liga ao receptor. Atividade intrínseca é a capacidade de, ligado, provocar a resposta. Agonista liga e ativa; antagonista liga e não ativa."
   - _tela:_ [tabela comparativa] chave entra na fechadura (afinidade) e gira (atividade intrínseca); a do antagonista entra e não gira.
3. **alfa2**
   - "O receptor alfa-2 fica antes da sinapse e funciona como freio. Quando um agonista alfa-2, como a clonidina, o estimula, o neurônio solta menos noradrenalina."
   - _tela:_ [fluxograma] neurônio com o freio alfa-2; as bolinhas de noradrenalina saindo diminuem.
4. **anticolinergico**
   - "Anticolinérgico bloqueia a acetilcolina, que comanda o descanso e a digestão. Por isso dá boca seca, intestino preso, retenção de urina e visão turva, e pesa mais no idoso."
   - _tela:_ [classificação em caixas] boca, intestino, bexiga e olho com um ícone de pausa.
5. **reacoes**
   - "Reação adversa é efeito indesejado na dose normal. A do tipo comum depende da dose e é previsível. A idiossincrática é imprevisível e depende da pessoa."
   - "Exemplos que caem: o AAS aumenta o risco de sangramento. E, no idoso internado, a saída é a farmacovigilância ativa: acompanhar, notificar e revisar a receita."
   - _tela:_ [tabela comparativa] previsível, pela dose × imprevisível, da pessoa; embaixo, uma ficha de notificação.
6. **arv**
   - "O HIV é tratado com combinação de remédios porque ela é mais potente e dificulta a resistência do vírus."
   - "Cada classe trava uma etapa: entrada na célula, transcriptase reversa, integrase ou protease."
   - _tela:_ [fluxograma] ciclo do HIV em quatro etapas, cada uma com um cadeado de uma classe.

**Resumo:** "Atividade intrínseca: ligar e ativar" · "Alfa-2 é freio da noradrenalina" · "Coquetel do HIV evita resistência".

**Questões-alvo:** 8c5368fc-9d4e-518d-b9a7-7b4c3950c803 · 7d9ca226-aec3-533d-a6b7-036d4465216e · 74544044-ba87-5fa7-81e7-8d1cab10e738 · 113cf78c-b517-5ad3-8fc0-8df209eadef8 · 9173511f-b243-596f-bd8f-2f2e5e36fb38 · 0f814385-e336-5461-b698-1d7793552581 · f72542ba-eb86-5be8-be01-767370946e2e · 00aa319a-11c5-5af8-b569-0aadb6bbac64

> Fonte: Rang & Dale, *Farmacologia*; Anvisa, farmacovigilância (gov.br/anvisa); MS, *PCDT para manejo da infecção pelo HIV em adultos*, 2024 (gov.br/aids).

---

## VA-1308 · Pontos que mais caem: medicina de família e o jeito de trabalhar na UBS
`pontos-atencao-basica-pnab-1` · Atenção Básica (PNAB) · 8 questões · fila nº 435
<!-- fila n=435 -->

1. **abertura**
   - "Atenção básica em cinco pontos: o médico de família, o território, o projeto terapêutico singular, a demanda espontânea e a reunião de equipe."
   - _tela:_ [classificação em caixas] desenho de UBS com cinco portas.
2. **mfc**
   - "A medicina de família e comunidade é a especialidade da atenção primária. Cuida de forma contínua, integral e abrangente da pessoa, da família e da comunidade, em todas as idades, nos dois sexos e em qualquer órgão."
   - "O médico de família se responsabiliza pelo cuidado ao longo do tempo, na saúde, na doença e na reabilitação."
   - _tela:_ [pirâmide] círculos concêntricos: pessoa → família → comunidade, com uma seta de tempo em volta.
3. **adscricao**
   - "Adscrição é vincular cada pessoa ou família a uma equipe da atenção primária, em geral pelo endereço. É a base do vínculo: a equipe sabe quem é a sua população."
   - _tela:_ [mapa animado] bairro dividido em microáreas; casas se ligam por linhas à UBS.
4. **pts**
   - "O projeto terapêutico singular é um plano de cuidado feito em equipe para casos complexos, para uma pessoa, uma família ou um grupo."
   - "Ele tem quatro movimentos: diagnóstico, definição de metas, divisão de responsabilidades e reavaliação."
   - _tela:_ [fluxograma] quatro setas em ciclo, cada uma com um dos movimentos.
5. **demanda**
   - "Demanda espontânea é todo atendimento não marcado: uma informação, um pedido de consulta, uma urgência. A UBS acolhe essa procura, não manda embora."
   - _tela:_ [tabela comparativa] agendado (agenda) × espontâneo (pessoa chegando na porta).
6. **reuniao**
   - "E a reunião de equipe é o horário fixo na agenda para a equipe monitorar e avaliar as metas que planejou junto. Não é tempo perdido: está no cronograma."
   - _tela:_ [linha do tempo] semana da UBS com um bloco fixo "reunião de equipe" destacado.

**Resumo:** "Adscrição: cada família tem sua equipe" · "PTS: diagnóstico, metas, responsabilidades, reavaliação" · "Demanda espontânea é acolhida".

**Questões-alvo:** e1b85d36-cfe1-5ffb-aa01-97fa3fd6ea96 · d09070eb-ee35-55db-9a34-293ecc8fdb4c · c0fbf38f-a678-5306-a213-db412a95343d · 7b02308a-8c71-5d8c-9307-d8339db87870 · 025f9ea6-fd9c-50e2-a2ff-3e4e0abd436b · c39e1f4a-941a-583c-b630-fcd43fbac53d · 40164d15-5b55-5964-9b7e-c968e672338f

> Fonte: PNAB, Portaria de Consolidação 2/2017, Anexo XXII (adscrição, demanda espontânea); MS, *Clínica ampliada e compartilhada*, 2009, e Caderno de Atenção Básica nº 39 (PTS); SBMFC, definição da especialidade (WONCA).

---

## VA-1309 · Pontos que mais caem: diagnóstico, normas e instrumentos de planejamento do SUS
`pontos-planejamento-saude-2` · Planejamento em saúde · 8 questões · fila nº 436
<!-- fila n=436 -->

1. **abertura**
   - "Planejamento em saúde em cinco pontos: diagnóstico da comunidade, tipos de diagnóstico, normas e manuais, regionalização e as ferramentas do SUS."
   - _tela:_ [classificação em caixas] prancheta com cinco abas.
2. **diagnostico-comunidade**
   - "O diagnóstico da comunidade tem ordem: primeiro coletar os dados, com cadastro das famílias, mapa e visitas. Depois analisar. Só então planejar as ações."
   - _tela:_ [fluxograma] coletar → analisar → planejar → agir, com a ficha de cadastro e o mapa de risco no primeiro passo.
3. **tipos**
   - "A palavra diagnóstico muda com o contexto. Clínico é da doença do paciente. Laboratorial e por imagem vêm de exames. Organizacional avalia a instituição: estrutura, processos, cultura e recursos."
   - _tela:_ [tabela comparativa] quatro linhas, cada uma com um ícone: estetoscópio, tubo, raio X, prédio.
4. **normas**
   - "Normas e manuais de procedimentos padronizam o trabalho, dão conformidade e mostram quem faz o quê. Mas não são estáticos: precisam ser revistos sempre que o processo muda."
   - _tela:_ [cartão de lei] manual com um carimbo "revisão periódica"; ~imutável~ riscado.
5. **regionalizacao**
   - "A Resolução CIT 23, de 2017, trata da regionalização, do Planejamento Regional Integrado, feito de baixo para cima, de forma ascendente, e da governança das redes de atenção."
   - _tela:_ [cartão de lei] "Resolução CIT 23/2017" com *ascendente* em destaque e setas subindo do município para o estado.
6. **digisus-pnps**
   - "O DigiSUS Gestor, Módulo Planejamento, é o sistema em que estados e municípios registram os instrumentos de planejamento, como plano de saúde e relatórios de gestão. Foi criado pela Portaria 750 de 2019."
   - "E a Política Nacional de Promoção da Saúde tem diretrizes como gestão democrática e participativa e o trabalho entre setores."
   - _tela:_ [cartão de lei] tela de sistema com "Plano · Programação · Relatórios" e um selo "Portaria 750/2019". ⚖️

**Resumo:** "Coletar antes de planejar" · "Diagnóstico organizacional: a instituição" · "CIT 23/2017: planejamento ascendente".

**Questões-alvo:** 03a8001f-9d9d-51f0-91f6-d9d595aa79ae · f9197002-63ca-51a6-bc44-840e795a87b0 · b812fd8a-0e66-594d-81fe-387c3e34d058 · 562ef3f8-3000-56a0-9721-0ec118d79333 · daf539f4-018f-5232-bfb3-c5b3f785da48 · 9f75215c-4b97-5e95-b43c-0ceff144e52d · f2ab580f-8bef-5c23-9a64-16bed72b31e0 · 5d8c4e0c-e76e-5d56-9d65-7670eb2d2d44

> Fonte: Resolução CIT 23/2017 (bvsms.saude.gov.br/bvs/saudelegis/cit/2017/res0023_18_08_2017.html); Portaria GM/MS 750/2019 (DigiSUS Gestor/Módulo Planejamento); PNPS, Portaria 2.446/2014, na Portaria de Consolidação 2/2017, Anexo I. ⚖️ Conferir a sigla do módulo (DGMP) e os instrumentos que ele recebe.

---

## VA-1310 · Pontos que mais caem: emergência, dentes, marcos e coração da criança
`pontos-saude-crianca-7` · Saúde da criança · 7 questões · fila nº 440
<!-- fila n=440 -->

1. **abertura**
   - "Seis pontos da criança: o corpo na emergência, os dentes, os marcos motores, a puberdade, o coração e a desnutrição."
   - _tela:_ [classificação em caixas] criança crescendo em quatro silhuetas, com seis ícones.
2. **emergencia**
   - "Criança não é um adulto pequeno. Ela tem mais sangue por quilo de peso, mas o volume total é pequeno, então perder pouco já pesa. A cabeça é grande em relação ao corpo e a via aérea é estreita."
   - _tela:_ [tabela comparativa] criança × adulto: cabeça, via aérea, sangue por quilo.
3. **dentes**
   - "Temos duas dentições: a de leite, com 20 dentes, que começa a nascer por volta dos 6 meses, e a permanente, com 32."
   - _tela:_ [contador] arcada pequena com 20 dentes, depois arcada grande com 32.
4. **marcos**
   - "Marcos motores do primeiro ano: sustenta a cabeça por volta dos 3 meses, senta com apoio perto dos 6, senta sem apoio por volta dos 9 e anda perto de 1 ano."
   - _tela:_ [linha do tempo] régua de 0 a 12 meses com quatro bonequinhos em posição. ⚖️
5. **puberdade**
   - "Na menina, o primeiro sinal da puberdade é a telarca, o broto do seio, entre 8 e 13 anos. Depois vêm os pelos, a pubarca, e por último a primeira menstruação, a menarca."
   - _tela:_ [linha do tempo] telarca → pubarca → menarca, com a faixa 8–13 anos.
6. **cardiopatia**
   - "Cardiopatia congênita é o defeito no coração que vem do nascimento. Entre as causas estão doença da mãe, como diabetes, rubéola e lúpus, remédios na gravidez, como lítio e isotretinoína, e fatores genéticos."
   - _tela:_ [classificação em caixas] coração no centro com três caixas: doença da mãe · remédio · genética.
7. **desnutricao**
   - "Na desnutrição grave há dois quadros clássicos. Marasmo: falta de calorias e proteína, a criança fica pele e osso. Kwashiorkor: falta principalmente proteína, com inchaço e barriga grande."
   - _tela:_ [tabela comparativa] marasmo: magreza extrema × kwashiorkor: inchaço.

**Resumo:** "Criança não é adulto pequeno" · "Leite 20, permanente 32" · "Telarca → pubarca → menarca".

**Questões-alvo:** c3391fd5-2246-5070-9822-a28cb64f0a88 · b8dd02f6-e68b-57b0-afb0-30d46111ff65 · bc05c827-a000-5d77-bd9f-a568e1620cc4 · e540a9a9-2501-58c6-850f-6a1814a13d59 · f28a536b-f6e8-5104-a2ec-b34bac7b317e · 42636578-792e-5f44-a6a1-0a4e637b6143 · cd3ce3e6-b0ec-5816-9491-cc38740ea668

> Fonte: *Caderneta da Criança*, MS, 2024 (marcos do desenvolvimento; gov.br/saude); Caderno de Atenção Básica nº 33, 2012; Manual MSD (cardiopatias congênitas, desnutrição). ⚖️ As idades dos marcos variam entre fontes: usar as da Caderneta da Criança vigente.
