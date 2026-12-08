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

---

## VA-1311 · Pontos que mais caem: documentos, prematuro, respiração e rins da criança
`pontos-saude-crianca-1` · Saúde da criança · 6 questões · fila nº 441
<!-- fila n=441 -->

1. **abertura**
   - "Seis pontos da criança: o primeiro documento, a idade corrigida, a respiração normal, a mão-pé-boca e duas doenças do rim."
   - _tela:_ [classificação em caixas] maternidade, calendário, pulmão, mão, rim e rim de novo em seis caixas.
2. **dnv**
   - "Quem nasce no hospital sai com a Declaração de Nascido Vivo, a DNV, emitida pelo próprio estabelecimento. Com ela, a família vai ao cartório fazer o registro civil e tirar a certidão de nascimento, de graça."
   - _tela:_ [fluxograma] maternidade → DNV → cartório → certidão.
3. **idade-corrigida**
   - "Prematuro é quem nasce antes de 37 semanas. Para avaliar o crescimento e o desenvolvimento, usa-se a idade corrigida: desconta da idade as semanas que faltaram para chegar a 40."
   - "Ela é usada nos primeiros anos, até a criança alcançar as outras."
   - _tela:_ [contador] "idade − (40 − semanas ao nascer)" com um exemplo: 6 meses, nasceu com 32 semanas → 4 meses. ⚖️
4. **respiracao**
   - "Criança respira mais rápido que adulto, e o normal cai com a idade. Respiração rápida é 60 ou mais no menor de 2 meses, 50 ou mais de 2 a 11 meses e 40 ou mais de 1 a 4 anos."
   - _tela:_ [tabela comparativa] três faixas de idade com o limite em respirações por minuto.
5. **mao-pe-boca**
   - "A doença mão-pé-boca é causada por vírus, os enterovírus, como o Coxsackie. Pega pelas fezes e pela saliva, e dá febre, aftas e bolinhas nas mãos e nos pés."
   - _tela:_ [cartão de lei] mão, pé e boca com bolinhas; rótulo *vírus*.
6. **rins**
   - "Síndrome hemolítico-urêmica tem uma tríade: anemia por quebra de hemácias, plaquetas baixas e lesão do rim. Na criança, costuma vir depois de diarreia com sangue por E. coli produtora de toxina."
   - "Já a síndrome nefrótica é perda grande de proteína na urina, albumina baixa no sangue e inchaço. Na criança, a causa mais comum é a lesão mínima, mais em meninos de 2 a 6 anos."
   - _tela:_ [tabela comparativa] hemolítico-urêmica: hemácia quebrada + plaqueta baixa + rim × nefrótica: proteína na urina + albumina baixa + inchaço.

**Resumo:** "DNV vem da maternidade; certidão, do cartório" · "Idade corrigida desconta o que faltou para 40 semanas" · "Nefrótica: proteína na urina e inchaço".

**Questões-alvo:** 8bbe3f1b-d443-5da6-a5b2-720b98cd2381 · 930224f9-30fe-581d-ab32-196d0f9b190d · 323d1a5b-5fe1-56f8-b186-aa23e15f2fb9 · b5e90e3c-98c2-5bc0-a4db-7b5022bcfb1a · 01c34f7a-e007-59ce-b919-f4bfcc2f93d2 · c3462ac5-c1e4-5d0c-9ede-7e0323df8bfb

> Fonte: Lei 12.662/2012 (DNV) e Lei 6.015/1973, art. 30 (gratuidade do registro; planalto.gov.br); MS, *Atenção à saúde do recém-nascido*, vol. 4, e *Caderneta da Criança*, 2024 (idade corrigida); AIDPI Criança, 2017 (respiração rápida). ⚖️ Até que idade se corrige: a Caderneta fala em até 2 anos; conferir.

---

## VA-1312 · Pontos que mais caem: hepatites, cirrose e fígado gorduroso
`pontos-clinica-medica-18` · Clínica médica · 11 questões · fila nº 442
<!-- fila n=442 -->

1. **abertura**
   - "Clínica médica em cinco pontos: diagnóstico diferencial e embolia, os tipos de hepatite, a sorologia da hepatite B, a cirrose e o fígado gorduroso."
   - _tela:_ [classificação em caixas] fígado no centro e cinco cartões.
2. **diferencial-embolia**
   - "Diagnóstico diferencial é ir descartando as doenças parecidas até sobrar a certa."
   - "E embolia é algo que viaja no sangue e entope um vaso. Pode ser coágulo, gordura, ar ou líquido amniótico."
   - _tela:_ [classificação em caixas] vaso entupido por quatro êmbolos diferentes: coágulo · gordura · bolha de ar · líquido amniótico.
3. **tipos-hepatite**
   - "Hepatite é inflamação do fígado. Pode ser viral, de A a E, alcoólica, por remédio, a medicamentosa, ou autoimune, quando o corpo ataca o próprio fígado."
   - "Na hepatite C, o tratamento hoje é por comprimidos, os antivirais de ação direta, por algumas semanas, e cura a maioria."
   - _tela:_ [tabela comparativa] causas da hepatite em quatro linhas, com ícone de vírus, copo, comprimido e escudo virado. ⚖️
4. **sorologia-b**
   - "Sorologia da hepatite B, letra por letra. HBsAg positivo: o vírus está lá. Anti-HBs: proteção, por vacina ou por cura. Anti-HBc: a pessoa já teve contato com o vírus. HBeAg: o vírus está se multiplicando."
   - "Vacinado tem só anti-HBs. Curado tem anti-HBc e anti-HBs. HBsAg por mais de seis meses é hepatite B crônica."
   - _tela:_ [tabela comparativa] marcadores nas linhas e três colunas: vacinado · curado · crônico, com ✓ acendendo.
5. **cirrose**
   - "Cirrose é o fígado trocando o tecido normal por cicatriz e nódulos, depois de anos de agressão. As causas mais comuns são álcool, hepatites B e C e gordura no fígado. Há também as raras: hemocromatose, doença de Wilson, alfa-1 antitripsina e colangite."
   - "Cirrose sem causa achada é a criptogênica. A gravidade se mede pelo Child-Pugh; a fila do transplante, pelo MELD."
   - _tela:_ [cartão de lei] fígado liso virando nodular; dois selos: Child-Pugh = gravidade · MELD = fila.
6. **esteatose**
   - "Esteatose é gordura no fígado. Álcool causa, mas não é a única causa: hoje a principal é a metabólica, de obesidade, diabetes e gordura alta no sangue."
   - "No começo não dá sintoma. O tratamento é perder peso aos poucos e fazer exercício, e o escore FIB-4 ajuda a ver quem precisa de exame de fibrose."
   - _tela:_ [fluxograma] fígado gordo → inflamação → fibrose → cirrose, com a seta voltando por "perder peso".

**Resumo:** "HBsAg: vírus presente · anti-HBs: protegido" · "Child-Pugh mede gravidade; MELD, a fila" · "Esteatose não é só álcool".

**Questões-alvo:** ab460d74-328f-5c40-97bb-33593c810d6a · 2df431b5-a184-503d-902f-95422f6a60ec · b07c10bd-4fca-5a79-b86c-c4c45ec4609a · 1dd59bf2-d382-58cd-bea5-cc2815402a9b · 7344c63b-1daf-5017-b5e7-c1e905ebc24a · 7ff277e2-6b73-5fcf-a885-067fc1abc49a · fc0382a2-0697-52cd-8b9b-ceadf25decc8 · 0ec9b394-34a4-54e9-a99c-4dbcdcc28703 · 218ab5de-e00f-565a-b337-b07f439aeac4 · 3b692614-0635-59fa-8609-f2a5ece65de1 · fcbc328e-dbe4-51a8-8e3e-59ca9b1922f6

> Fonte: MS, PCDT Hepatite B e coinfecções, 2023, e PCDT Hepatite C e coinfecções, 2019 (gov.br/aids); *Manual técnico para o diagnóstico das hepatites virais*, 2018 (bvsms). ⚖️ Esquema e duração do tratamento da hepatite C mudam por situação clínica: o vídeo não cita duração.

---

## VA-1313 · Pontos que mais caem: prevenção, alimentação, estilo de vida e mudança de hábito
`pontos-promocao-saude-1` · Promoção da saúde · 7 questões · fila nº 447
<!-- fila n=447 -->

1. **abertura**
   - "Promoção da saúde em cinco pontos: prevenir × curar, check-up, alimentação como direito, estilo de vida e os estágios da mudança."
   - _tela:_ [classificação em caixas] coração com cinco folhas em volta.
2. **preventiva**
   - "A medicina preventiva age antes da doença: vacina, exame periódico, educação em saúde. A curativa age depois, quando a doença já chegou."
   - "O check-up é a avaliação de rotina, com exames escolhidos pela idade, pelo sexo e pela história da pessoa e da família."
   - _tela:_ [tabela comparativa] antes da doença (escudo) × depois da doença (curativo).
3. **pnan**
   - "Pela Política Nacional de Alimentação e Nutrição, alimentação adequada é um direito humano. Ela respeita o lado biológico e o social, a cultura de cada um, é acessível, variada, segura e sustentável."
   - _tela:_ [cartão de lei] prato colorido cercado pelas palavras *biológico · social · cultural · acessível · sustentável*.
4. **estilo**
   - "Fatores modificáveis do estilo de vida são os que dá para mudar: fumo, álcool em excesso, sedentarismo, má alimentação, estresse. Idade e genética não mudam."
   - "Qualidade de vida é visão holística: a pessoa percebe seu bem-estar pela saúde, mas também pela família, pelo trabalho, pela cultura e pelo ambiente."
   - _tela:_ [tabela comparativa] modificáveis (cigarro, copo, sofá) × não modificáveis (idade, DNA).
5. **adolescente**
   - "Com adolescentes, o foco é a decisão consciente: a primeira relação acontece quando a pessoa se sente preparada, sem pressão de amigos. E a camisinha previne gravidez e também infecções sexualmente transmissíveis."
   - _tela:_ [classificação em caixas] três cartões: escolha própria · sem pressão · camisinha = gravidez + IST.
6. **transteorico**
   - "O modelo transteórico diz que a mudança de hábito tem cinco estágios, em ordem: pré-contemplação, quando nem pensa em mudar; contemplação, quando pensa; preparação, quando se organiza; ação, quando muda; e manutenção, quando sustenta."
   - _tela:_ [linha do tempo] escada de cinco degraus com os nomes subindo; uma seta de recaída volta para baixo.

**Resumo:** "Preventiva antes, curativa depois" · "Alimentação adequada é direito" · "Pré-contemplação → contemplação → preparação → ação → manutenção".

**Questões-alvo:** d0defdd1-8790-52b9-a57a-aeba17cd0d1e · 96a4fd11-a8eb-58e4-aa8f-a23dc86c947b · f4a472dc-b0f3-5ac9-ac92-c790b46aa633 · 31a7afdf-a490-548a-bdf8-3ce9059fd1eb · 78910fdf-f79c-5199-ac89-fbe0ac437acd · e282ca8b-cb5a-5f06-a94d-ae61ee9bcb8b · 1a4347f0-aa1d-5560-89d4-a0756a6d9ad6

> Fonte: PNAN, Portaria 2.715/2011 (bvsms); MS, *Guia alimentar para a população brasileira*, 2014; Prochaska e DiClemente, modelo transteórico; OMS (WHOQOL) para qualidade de vida.

---

## VA-1314 · Pontos que mais caem: queimado, hérnias, diverticulite, pancreatite e deiscência
`pontos-clinica-cirurgica-4` · Clínica cirúrgica · 8 questões · fila nº 448
<!-- fila n=448 -->

1. **abertura**
   - "Clínica cirúrgica em cinco pontos: a fórmula do queimado, as hérnias, a diverticulite, a pancreatite e a ferida que abre."
   - _tela:_ [classificação em caixas] abdome em silhueta com cinco marcadores.
2. **parkland**
   - "Para o grande queimado, a fórmula de Parkland: 4 mililitros vezes o peso vezes a porcentagem queimada, nas primeiras 24 horas. Metade nas primeiras 8 horas, contadas da queimadura, e a outra metade nas 16 seguintes."
   - "Atenção: só entram queimaduras de segundo e terceiro grau. Primeiro grau não conta."
   - _tela:_ [contador] "4 × peso × % SCQ" com um relógio dividido em 8 h e 16 h; o 1º grau some da soma.
3. **hernias**
   - "Hérnia é um órgão escapando por um ponto fraco da parede. A inguinal fica acima da dobra da virilha; a femoral, logo abaixo; a epigástrica, na linha do meio acima do umbigo."
   - "Encarcerada é a que não volta. Estrangulada é a que corta o sangue do intestino: aí é cirurgia de urgência."
   - _tela:_ [mapa animado] abdome com os pontos de cada hérnia; um laço vermelho aperta a alça "estrangulada".
4. **nyhus**
   - "A classificação de Nyhus organiza as hérnias da virilha: tipos I e II são indiretas, o III se divide em direta, indireta grande e femoral, e o IV é a hérnia que voltou depois de operada."
   - _tela:_ [tabela comparativa] I · II · IIIA · IIIB · IIIC · IV, cada linha com uma palavra-chave. ⚖️
5. **hinchey**
   - "Na diverticulite complicada, a escala de Hinchey sobe com a gravidade: I, abscesso perto do intestino; II, abscesso mais longe, na pelve ou atrás do peritônio; III, peritonite com pus; IV, peritonite com fezes."
   - _tela:_ [pirâmide] quatro degraus escurecendo de I a IV.
6. **atlanta**
   - "Pancreatite aguda pelos critérios de Atlanta: precisa de dois de três. Dor típica na barriga, amilase ou lipase acima de três vezes o normal, e imagem compatível."
   - _tela:_ [contador] três caixas; duas acendem e aparece "2 de 3".
7. **deiscencia**
   - "Deiscência é a ferida operatória que se abre, separando as bordas. Infecção, desnutrição, diabetes, fumo e força em cima do corte aumentam o risco."
   - _tela:_ [cartão de lei] incisão com pontos se soltando e as cinco causas ao lado.

**Resumo:** "Parkland: 4 × peso × % (2º e 3º grau)" · "Estrangulada é urgência" · "Atlanta: 2 de 3".

**Questões-alvo:** 602c426c-0a07-5c5b-8ba6-e96728e51064 · 41beb380-b4d8-5277-a68c-f5dbd25f8f91 · cbca70db-34eb-55f1-8139-efd001060226 · 3f547578-a2ee-5af7-b3e9-1b912d5e80a6 · 44715f5f-28d5-56ef-9f58-dd4153e03cd6 · f6637bc2-8d30-5832-8a7d-b859e9e45d4b · f29d6dbb-4897-5ed7-98b9-5b7389efd002 · 06a01237-1fac-5361-a5fb-64110994ff20

> Fonte: MS, *Cartilha para tratamento de emergência das queimaduras*, 2012 (bvsms); Atlanta revisada, 2012 (Banks et al., *Gut*); Hinchey, 1978; Nyhus, 1993; Sabiston, *Tratado de cirurgia*.

---

## VA-1315 · Pontos que mais caem: classes de remédio e nomes que confundem
`pontos-farmacologia-2` · Farmacologia · 6 questões · fila nº 449
<!-- fila n=449 -->

1. **abertura**
   - "Farmacologia em cinco pontos: diurético, remédio para parar de fumar, remédio de verme, os nomes 'anti' e a diferença entre efeito colateral e reação adversa. E um bônus sobre o Alzheimer."
   - _tela:_ [classificação em caixas] seis frascos coloridos numa prateleira.
2. **diuretico**
   - "Diurético faz o rim eliminar mais sal e água. Por isso serve para pressão alta, insuficiência cardíaca e inchaço."
   - _tela:_ [fluxograma] rim → mais urina → menos volume no vaso → pressão desce.
3. **tabagismo**
   - "Para parar de fumar, o SUS usa como primeira linha a reposição de nicotina, em adesivo, goma ou pastilha, e a bupropiona, um antidepressivo que reduz a vontade de fumar. Sempre junto com o apoio do grupo."
   - _tela:_ [tabela comparativa] adesivo e goma × comprimido de bupropiona, com uma roda de conversa embaixo. ⚖️
4. **vermes**
   - "Praziquantel é o remédio de escolha para os vermes chatos: a esquistossomose, outros trematódeos e cestódeos, como a tênia. Ivermectina, albendazol e mebendazol cobrem os vermes redondos."
   - _tela:_ [tabela comparativa] verme chato → praziquantel × verme redondo → albendazol e ivermectina.
5. **nomes**
   - "Nome de classe se lê pelo pedaço. Antimicótico e antifúngico são a mesma coisa: contra fungo. Anti-histamínico é contra alergia. Mucolítico quebra o muco e afina o catarro."
   - _tela:_ [tabela comparativa] *anti* + *mico* = contra fungo · *muco* + *lítico* = quebra muco.
6. **efeitos**
   - "Efeito colateral é qualquer efeito não pretendido na dose normal, que pode até ser bom. Reação adversa é o efeito nocivo e não intencional na dose normal."
   - _tela:_ [tabela comparativa] colateral: bom ou ruim × adversa: só ruim, com a dose normal marcada nas duas.
7. **alzheimer**
   - "No Alzheimer, rivastigmina, donepezila e galantamina bloqueiam a enzima que destrói a acetilcolina, para sobrar mais dela no cérebro. Ajustar a dose depende de por onde cada remédio sai do corpo: rim ou fígado."
   - _tela:_ [fluxograma] enzima bloqueada; bolinhas de acetilcolina se acumulam na sinapse.

**Resumo:** "Diurético: pressão, coração e inchaço" · "Praziquantel: esquistossomose e tênia" · "Adversa é sempre nociva".

**Questões-alvo:** 91f420fa-a1bc-5380-94f0-e61d7d57d110 · 6a9c12f2-9d8d-5f2d-bfa1-0db3f6f059fe · 58c563e7-2c8c-5147-b405-127765d8b244 · e8d14d79-f962-5662-a916-bcdf75f7f440 · b3244114-5e4a-50bb-908f-bf156c0782dc · d7bbf10c-897c-5c6a-ab25-45b2a96585d9

> Fonte: MS, PCDT do Tabagismo, 2020 (gov.br/saude); RENAME 2024; OMS, definições de farmacovigilância (Anvisa, gov.br/anvisa). ⚖️ Conferir se o PCDT vigente mantém a bupropiona como primeira linha junto da reposição de nicotina.

---

## VA-1316 · Pontos que mais caem: exercício para pressão alta, diabetes, obesidade e reabilitação
`pontos-atividade-fisica-saude-1` · Atividade física e saúde · 13 questões · fila nº 450
<!-- fila n=450 -->

1. **abertura**
   - "Exercício como remédio, em cinco pontos: obesidade, pressão alta, diabetes, reabilitação e os sistemas de energia."
   - _tela:_ [classificação em caixas] tênis no centro com cinco cartões.
2. **obesidade**
   - "Obesidade é desequilíbrio entre o que se come e o que se gasta, e tem várias causas: alimentação, sedentarismo, família, ambiente. Na criança, atravessa todas as classes sociais."
   - "O exercício aumenta o gasto, ajuda a queimar gordura e melhora a insulina e a pressão. Não é só lazer."
   - _tela:_ [contador] balança com entra × sai; o prato do gasto desce com o exercício.
3. **hipertensao**
   - "Pressão alta, no consultório, é 140 por 90 ou mais, medida em duas ocasiões."
   - "Para baixar a pressão, o exercício aeróbico é o principal: caminhar, pedalar, nadar, de três a cinco vezes por semana, em intensidade moderada. O de força entra como complemento."
   - _tela:_ [cartão de lei] "≥ 140 / 90" e um calendário com 3 a 5 dias marcados com tênis. ⚖️
4. **diabetes**
   - "No diabetes tipo 2, o exercício baixa a hemoglobina glicada e melhora a ação da insulina. Aeróbico, cerca de 150 minutos por semana. Musculação, duas a três vezes por semana, em dias não seguidos."
   - _tela:_ [linha do tempo] semana com aeróbico espalhado e força em dias alternados.
5. **reabilitacao**
   - "Na reabilitação, a regra é progressão. Primeiro controla a dor, depois ganha movimento e alongamento, e só então fortalece."
   - "No tornozelo torcido, o treino de equilíbrio vai de dois pés para um pé e de olhos abertos para olhos fechados. No ombro com impacto, fortalecimento progressivo dos rotadores, nada de imobilizar."
   - _tela:_ [fluxograma] dor → movimento → força; ao lado, boneco em dois pés → um pé → olhos fechados.
6. **energia**
   - "O músculo tem três sistemas de energia. O da creatina-fosfato, para esforços de segundos. O glicolítico, para um ou dois minutos intensos. E o aeróbico, que usa oxigênio, gordura e glicose, para atividade longa e moderada, como a caminhada."
   - _tela:_ [tabela comparativa] três linhas: segundos · até 2 min · longo, com um ícone de raio, chama e pulmão.

**Resumo:** "Hipertensão: 140/90 em duas medidas" · "Aeróbico é o principal contra a pressão" · "Força no diabetes: 2 a 3 vezes, dias alternados".

**Questões-alvo:** 3e9a473e-e3be-57a9-b0aa-92134f5856bf · 77a9928c-a689-5766-b4fc-f54e901e72b1 · 3358b40f-657e-586d-a157-d6930545c9ae · 835eed3f-92fa-5bcf-9f6a-ff7bbc48f374 · dce5fd95-dd3a-5959-b2f3-06f45c65f6b7 · 154b6397-8964-5912-89c9-685ebe82e8a4 · 2a1e7100-9005-5fe0-8afd-6b8fcb36d6af · 1cc6009b-4068-5ed1-9dda-5c9bee46e695 · 24659eee-075f-5f9a-9cdd-18466afd3cb7 · 2c25ac2a-c0ca-5698-99da-3fbb15079d74 · 61016b5b-12bd-5d40-b557-0ee7e47a9d83 · 8771f1b9-2893-59be-ae1e-987cc8484b27 · f1c1b751-34eb-5172-a73c-2f7c519e76d2

> Fonte: Diretriz Brasileira de Hipertensão Arterial 2025 (SBC/SBH/SBN); Diretriz da Sociedade Brasileira de Diabetes 2024 (exercício no DM2); MS, *Guia de atividade física para a população brasileira*, 2021 (bvsms). ⚖️ Conferir na Diretriz de 2025 a nova faixa de "pré-hipertensão" e a frequência recomendada do aeróbico.

---

## VA-1317 · Pontos que mais caem: diarreia, vermes, água e alimento contaminados
`pontos-doencas-transmissiveis-7` · Doenças transmissíveis · 12 questões · fila nº 451
<!-- fila n=451 -->

1. **abertura**
   - "Doenças do intestino e da água em cinco pontos: o que é diarreia aguda, quem causa, a lombriga, as doenças da água e as do alimento."
   - _tela:_ [classificação em caixas] copo d'água, prato, intestino, verme e bactéria.
2. **dda**
   - "Doença diarreica aguda é três ou mais evacuações em 24 horas, com fezes mais moles e mais vezes que o normal. Dura até 14 dias."
   - "Ela se espalha pela água e pelo alimento contaminados e por mãos sujas; moscas e baratas ajudam. Saneamento derruba os casos."
   - _tela:_ [contador] "3 ou mais em 24 h" e uma régua de 14 dias; moscas pousando num prato.
3. **agentes**
   - "Três grupos causam diarreia. Bactérias: Vibrio da cólera, Shigella, Salmonella, E. coli. Vírus: rotavírus, norovírus, adenovírus, astrovírus. Parasitas: Giardia e Entamoeba."
   - _tela:_ [classificação em caixas] três caixas: bactéria · vírus · parasita, com os nomes caindo em cada uma.
4. **ascaris**
   - "A lombriga, Ascaris lumbricoides, é um verme que se pega engolindo ovos da terra, da água ou da verdura mal lavada. Quase sempre não dá sintoma."
   - "Na passagem pelo pulmão pode causar a síndrome de Löffler, com tosse. Muitos vermes podem entupir o intestino. E ela não é doença de notificação compulsória."
   - _tela:_ [fluxograma] ovo → intestino → pulmão (tosse) → intestino de novo; um bolo de vermes trava a alça.
5. **agua**
   - "Nas doenças pela água, cuidado com o agente. Cólera: bactéria Vibrio cholerae. Febre tifoide: bactéria Salmonella Typhi. Leptospirose: bactéria Leptospira, pela urina do rato na enchente. Giardíase e amebíase: protozoários. Hepatite A: vírus."
   - _tela:_ [tabela comparativa] doença · agente · tipo; a linha "leptospirose = bactéria" ganha destaque.
6. **alimentos-cesp**
   - "Doenças transmitidas por alimento: salmonelose, botulismo, intoxicação por estafilococo e por Clostridium. Dengue e febre amarela não entram, são do mosquito."
   - "E um detalhe de laboratório: o grupo CESP reúne Citrobacter, Enterobacter, Serratia e Providencia, bactérias que resistem a vários antibióticos."
   - _tela:_ [cartão de lei] marmita com quatro etiquetas; ao lado, a sigla *C-E-S-P* letra por letra.

**Resumo:** "Diarreia aguda: 3 ou mais em 24 h" · "Leptospirose é bactéria" · "Lombriga: ovos engolidos".

**Questões-alvo:** e2534ba6-0e1f-5c8e-83f4-f23394ebc1f9 · f6e6f230-9425-5778-b940-a4f7dc425b61 · cbcd95e1-6967-5bb5-98c6-5074d998c64a · e7c0da76-5817-5886-a931-a401041a451a · 28134dff-6b10-5333-a727-0fafbeed1704 · 2d590e8e-8ef6-508f-83a3-d654b80d9323 · e3591e5c-72a4-58a5-a6c5-43f2fd698ba4 · 4b61b751-67ee-5f2b-aed7-dd186f06eeef · b3d90405-3c4c-51aa-aa0c-f0a2d15aeb0a · 30b62e18-0d5f-51cd-b5d2-a30af335b1bd · 0c8a98cb-25c3-51f0-9f86-90bff891db41 · 8b93bb37-50fa-5924-bf20-ae839738e59a

> Fonte: MS, *Guia de vigilância em saúde*, 6ª ed., 2023 (doenças diarreicas agudas, leptospirose, cólera, febre tifoide); MS, *Doenças infecciosas e parasitárias: guia de bolso*, 8ª ed., 2010 (ascaridíase); MS, *Manual integrado de vigilância das DTA*, 2010 (bvsms).

---

## VA-1318 · Pontos que mais caem: pulmões, coluna, bacia e movimentos
`pontos-anatomia-fisiologia-1` · Anatomia e fisiologia · 8 questões · fila nº 452
<!-- fila n=452 -->

1. **abertura**
   - "Anatomia em cinco pontos: os pulmões, os dermátomos, os movimentos, a coluna cervical e a bacia."
   - _tela:_ [classificação em caixas] esqueleto em silhueta com cinco regiões acesas.
2. **pulmoes**
   - "São dois pulmões, e o direito é maior: tem três lobos. O esquerdo tem dois, porque abre espaço para o coração. Entre eles fica o mediastino, acima do diafragma."
   - _tela:_ [mapa animado] tórax com pulmão direito em 3 partes, esquerdo em 2 e o coração encaixado.
3. **dermatomos**
   - "Cada nervo da coluna sai entre duas vértebras e cuida de uma faixa de pele, o dermátomo. Essa organização em segmentos se chama metameria, e ajuda a achar onde está a lesão pela região que dói ou perdeu sensibilidade."
   - _tela:_ [classificação em caixas] corpo listrado em faixas coloridas ligadas à coluna.
4. **movimentos**
   - "Flexão diminui o ângulo da articulação; extensão aumenta. Abdução afasta do meio do corpo; adução aproxima. Rotação gira no eixo longo do osso. Circundução combina todos."
   - "E no antebraço: pronação vira a palma para trás ou para baixo; supinação, para a frente ou para cima, como quem segura uma sopa."
   - _tela:_ [tabela comparativa] pares de movimento com bonecos; a palma girando com uma tigela de sopa.
5. **atlas-axis**
   - "No pescoço, a primeira vértebra é o atlas, um anel sem corpo que segura o crânio. A segunda é o áxis, com uma ponta chamada dente, ou processo odontoide, que encaixa no atlas e permite girar a cabeça, o movimento do 'não'."
   - _tela:_ [cartão de lei] C1 em anel, C2 com o dente encaixando; a cabeça gira dizendo "não".
6. **bacia**
   - "O osso do quadril, cada um dos lados, é a fusão de três: ílio, ísquio e púbis. A bacia, ou pelve, junta os dois ossos do quadril com o sacro e o cóccix, que ficam no final da coluna."
   - _tela:_ [tabela comparativa] quadril = ílio + ísquio + púbis × bacia = 2 quadris + sacro + cóccix.

**Resumo:** "Pulmão direito: 3 lobos" · "Áxis tem o dente e gira a cabeça" · "Quadril: ílio, ísquio e púbis".

**Questões-alvo:** b478d7cf-228c-5af3-98b5-639d140baba7 · 0faa01a4-1853-593a-a43f-bf2edd0d27d2 · 4a0678ee-08f6-5172-8474-03ffaff161c5 · 84d8d019-c126-5965-ba47-c51e5899aaf4 · e2815010-8aeb-5ef2-8e79-02aeccf4c48a · 192b9c5b-b058-5bbf-9cf0-96b2df740b05 · 70bde298-6e2f-5126-ab17-ae4097825dba · 81bd1c50-d220-5090-9b8e-892d35c875d0

> Fonte: Dangelo e Fattini, *Anatomia humana sistêmica e segmentar*; Moore, *Anatomia orientada para a clínica*.

---

## VA-1319 · Pontos que mais caem: ausculta, DPOC, alcalose, rins e WPW
`pontos-clinica-medica-4` · Clínica médica · 9 questões · fila nº 455
<!-- fila n=455 -->

1. **abertura**
   - "Clínica médica em cinco pontos: os ruídos do pulmão, a DPOC, a alcalose metabólica, nefrótica × nefrítica e a síndrome de Wolff-Parkinson-White. E um lembrete da síndrome metabólica."
   - _tela:_ [classificação em caixas] estetoscópio, pulmão, gota de sangue, rim e coração.
2. **ausculta**
   - "Ruídos do pulmão se dividem em contínuos e descontínuos. Contínuos: o sibilo, agudo, um chiado, e o ronco, grave. Descontínuos são os estertores, estalos curtos, finos ou grossos."
   - _tela:_ [tabela comparativa] contínuo: sibilo agudo · ronco grave × descontínuo: estertor fino · grosso, com uma onda sonora para cada.
3. **dpoc**
   - "DPOC é a limitação do ar que não volta ao normal, quase sempre por cigarro. O exame que confirma é a espirometria: VEF1 sobre CVF abaixo de 0,7 depois do broncodilatador. A obstrução não se reverte por completo."
   - "Lábios franzidos e músculos do pescoço trabalhando são sinais de doença avançada, não do começo."
   - _tela:_ [contador] espirômetro marcando "VEF1/CVF < 0,70 após broncodilatador".
4. **alcalose**
   - "Alcalose metabólica é pH alto com bicarbonato alto. Vômito e diurético causam, porque fazem perder ácido, cloro e potássio, e a falta de cloro e de potássio mantém o problema."
   - "O pulmão compensa respirando menos, e o gás carbônico sobe."
   - _tela:_ [fluxograma] vômito e diurético → perde H⁺, Cl⁻ e K⁺ → bicarbonato sobe → respira menos → CO₂ sobe.
5. **rins-metabolica**
   - "Nefrótica e nefrítica: na nefrótica, o rim perde muita proteína e a marca é o inchaço. Na nefrítica, a marca é sangue na urina e pressão alta."
   - "E na síndrome metabólica, entram cintura, triglicerídeo, HDL, pressão e glicose. Peso e LDL não são critério."
   - _tela:_ [tabela comparativa] nefrótica: proteína + edema × nefrítica: sangue + pressão; embaixo, os cinco critérios com ~peso~ e ~LDL~ riscados.
6. **wpw**
   - "Na síndrome de Wolff-Parkinson-White existe um caminho elétrico a mais entre átrio e ventrículo. No eletro, o PR fica curto e aparece a onda delta. Ele pode causar taquicardia."
   - _tela:_ [fluxograma] coração com o caminho normal e um atalho vermelho; traçado com a rampa da onda delta.

**Resumo:** "Sibilo agudo, ronco grave" · "DPOC: VEF1/CVF < 0,7 após broncodilatador" · "WPW: PR curto e onda delta".

**Questões-alvo:** 45557dfc-5a3d-5620-8cc6-93502747f73c · f2678e04-2dee-58dd-ae93-e8db4bf9dc95 · 0e8c747c-7324-5b2b-95ae-3c8be34d8f41 · 250d2089-9ea7-5dc4-9a3b-ee37979e493e · 5e19b926-b56c-56dd-9fa9-9e77b2530380 · e4782e3c-4178-574e-be3d-d31bea149a4d · cf0edf96-9ce1-57f4-a882-0142180dbb97 · 37ea1e40-5868-5fbb-bf4c-a6ca3946ed62 · d74436ff-2ddc-56df-a339-0f6a9a953c34

> Fonte: MS, PCDT da DPOC, 2021 (gov.br/conitec); GOLD 2024; Caderno de Atenção Básica nº 25, *Doenças respiratórias crônicas*, 2010 (bvsms); I Diretriz Brasileira de Síndrome Metabólica (SBC).

---

## VA-1320 · Pontos que mais caem: DIU, bolsa rota, mama, pílula e hiperêmese
`pontos-ginecologia-obstetricia-10` · Ginecologia e obstetrícia · 9 questões · fila nº 456
<!-- fila n=456 -->

1. **abertura**
   - "Ginecologia e obstetrícia em cinco pontos: quando não usar DIU, bolsa rota, o nódulo de mama, a pílula e o fígado, e a hiperêmese."
   - _tela:_ [classificação em caixas] útero, gota, mama, cartela de pílula e balde.
2. **diu**
   - "O DIU não pode ser colocado com gravidez, infecção pélvica ativa, sangramento sem explicação ou útero com malformação que deforma a cavidade. Ser jovem ou nunca ter tido filho não impede."
   - _tela:_ [classificação em caixas] cartões vermelhos ✗ para as contraindicações e um verde ✓ "idade e nuliparidade".
3. **bolsa-rota**
   - "Bolsa rota quer dizer que a bolsa de água, as membranas que envolvem o bebê, se rompeu, e o líquido está saindo."
   - _tela:_ [cartão de lei] útero com a bolsa e uma fissura; gota azul escorrendo.
4. **mama**
   - "Nódulo de mama que merece investigação: qualquer um depois dos 50, o que persiste por mais de um ciclo depois dos 30, o duro e fixo, a secreção com sangue de um só mamilo e a pele em casca de laranja ou retraída."
   - "Na jovem, o nódulo móvel e borrachudo costuma ser fibroadenoma, benigno. Mas o autoexame não substitui a mamografia, e um BI-RADS 5 pede biópsia."
   - _tela:_ [tabela comparativa] alerta (fixo, duro, retração) × provável benigno (móvel, borrachudo, jovem); embaixo, uma régua BI-RADS de 0 a 6 com o 5 em vermelho. ⚖️
5. **pilula-figado**
   - "A pílula combinada tem estrogênio. Ela é contraindicada em quem tem adenoma no fígado, porque o hormônio pode fazer o tumor crescer e sangrar."
   - _tela:_ [cartão de lei] fígado com um nódulo; a cartela de pílula combinada recebe um ✗.
6. **hiperemese**
   - "Hiperêmese gravídica não é o enjoo comum. É vômito que não para, com perda de peso e desidratação. Pode exigir internação e soro na veia."
   - _tela:_ [tabela comparativa] enjoo comum × hiperêmese: perda de peso, desidratação, internação.

**Resumo:** "DIU: idade não impede" · "Nódulo fixo e duro: investigar" · "Pílula combinada: não com adenoma hepático".

**Questões-alvo:** 817cffc4-b205-536c-972b-df9b1d6d1083 · c4ae03dd-ca80-5c65-8b61-278728555a46 · 3284162e-ee42-5ef0-bcc6-eefef49bf417 · 5e2e9a19-cf85-592c-93a6-daa6ccb7b010 · 854f5f5a-e8f2-58a1-973f-9089c4894eff · 94cc5f21-ccc1-5428-b327-6bac2af8f703 · 91699aca-bd75-5912-b810-1f6bc3ec12bf · 54119cf3-498c-5acb-8bc8-e0cb12082dc0 · e5edb154-993c-57e0-884e-75283466a853

> Fonte: OMS, *Critérios médicos de elegibilidade para uso de contraceptivos*, 5ª ed., 2015; INCA, *Diretrizes para a detecção precoce do câncer de mama*, 2015, e sinais de alerta (inca.gov.br); MS, *Gestação de alto risco*, 2022 (bvsms). ⚖️ A faixa do rastreamento por mamografia no SUS foi ampliada em 2025: conferir antes de gravar se for citada.

---

## VA-1321 · Pontos que mais caem: sangramento na gravidez, aborto e ectópica
`pontos-ginecologia-obstetricia-2` · Ginecologia e obstetrícia · 9 questões · fila nº 457
<!-- fila n=457 -->

1. **abertura**
   - "Obstetrícia em cinco pontos: anticoncepção na amamentação, ingurgitamento, descolamento × placenta prévia, aborto e gravidez ectópica."
   - _tela:_ [classificação em caixas] gestante em silhueta com cinco marcadores.
2. **contracepcao**
   - "Quem amamenta não deve usar pílula combinada nos primeiros meses: o estrogênio pode reduzir o leite e aumenta o risco de trombose logo depois do parto. Pílula só de progesterona, implante, DIU e camisinha podem."
   - _tela:_ [tabela comparativa] ✗ combinada · ✓ progesterona · ✓ implante · ✓ DIU · ✓ barreira. ⚖️
3. **ingurgitamento**
   - "Ingurgitamento é o peito cheio demais, duro e dolorido, quando o leite não é retirado direito. É uma complicação da amamentação, como a fissura e a mastite. Colostro e lóquios são normais."
   - _tela:_ [classificação em caixas] complicações (ingurgitamento, fissura, mastite) × normais (colostro, lóquios).
4. **placenta**
   - "Sangramento no fim da gravidez: dois quadros. Placenta prévia: a placenta está sobre o colo; o sangue é vermelho-vivo e sem dor. Não se faz toque vaginal."
   - "Descolamento prematuro: a placenta se solta antes da hora; dói muito, o útero fica duro, o sangue é escuro e o bebê sofre. Liga-se à pressão alta e pode dar distúrbio de coagulação."
   - _tela:_ [tabela comparativa] prévia: indolor, vermelho-vivo × descolamento: dor, útero duro, sangue escuro.
5. **aborto**
   - "Abortamento tem fases. Ameaça: sangra, mas o colo está fechado e o embrião vivo. Inevitável: o colo abriu. Depois, incompleto ou completo, conforme sobra ou não material no útero."
   - "Colo que abre sem dor no segundo trimestre faz pensar em insuficiência do colo."
   - _tela:_ [linha do tempo] ameaça → inevitável → incompleto/completo, com o colo desenhado fechado e depois aberto.
6. **ectopica**
   - "Gravidez ectópica é a que se implanta fora do útero, quase sempre na trompa. Diagnóstico: beta-hCG seriado e ultrassom transvaginal."
   - "Quanto mais tarde se descobre, maior o risco de romper e sangrar por dentro. Com a mulher estável e a trompa íntegra, há remédio, o metotrexato; rompida, é cirurgia."
   - _tela:_ [fluxograma] beta-hCG + ultrassom → estável e íntegra: metotrexato · rompida: cirurgia.

**Resumo:** "Amamentando: sem pílula combinada" · "Prévia não dói; descolamento dói" · "Ectópica: beta-hCG + ultrassom".

**Questões-alvo:** 31660866-7336-5a9b-8d51-1dc5a0ade1c9 · e79c2cc3-84c4-5449-beb8-57a9812d4a48 · 1e8e4fa6-474d-5f43-b848-85e3efb735cb · a54b72db-e419-5db3-9f2a-a162f951688d · 9ce172a9-3739-5849-a62a-08f033daa7bd · b5a1c2a1-31e7-596f-9a49-5aa104a9c9c2 · a44fe8e1-538a-5fa0-b5e9-877169c0ef03 · 1d34753e-65f3-51ec-9113-690bc0cc4ffc · c5e0ca43-9fe9-57c0-8352-5a9273c51b32

> Fonte: MS, *Gestação de alto risco*, 2022, e *Atenção humanizada ao abortamento*, 2011 (bvsms); OMS, critérios de elegibilidade de contraceptivos, 2015; Caderno de Atenção Básica nº 23 (ingurgitamento). ⚖️ Prazo exato da pílula combinada na lactação (OMS: evitar antes de 6 meses).

---

## VA-1322 · Pontos que mais caem: hemograma, próstata, cistite e artrites
`pontos-clinica-medica-23` · Clínica médica · 12 questões · fila nº 458
<!-- fila n=458 -->

1. **abertura**
   - "Clínica médica em cinco pontos: o hemograma da infecção, a próstata aumentada, a cistite, a artrite reumatoide e a artrite reativa."
   - _tela:_ [classificação em caixas] tubo de sangue, próstata, bexiga, mão e joelho.
2. **hemograma**
   - "No hemograma, infecção por bactéria costuma dar leucocitose com desvio à esquerda: muitos neutrófilos jovens, os bastões. Vírus costuma dar linfócitos altos, e na mononucleose aparecem linfócitos atípicos."
   - _tela:_ [tabela comparativa] bactéria: neutrófilos e bastões × vírus: linfócitos.
3. **hpb**
   - "Hiperplasia prostática benigna é a próstata aumentada sem câncer, cada vez mais comum com a idade. Ela aperta a uretra: jato fraco, esforço, sensação de não esvaziar, levantar à noite. Pode travar a urina de vez: retenção."
   - "O PSA sobe também na hiperplasia, não é exclusivo do câncer. O tratamento começa com remédio: alfabloqueador relaxa o colo da bexiga, e a finasterida diminui a próstata com o tempo."
   - _tela:_ [fluxograma] próstata crescendo e apertando o tubo; dois remédios com o efeito ao lado.
4. **cistite**
   - "Cistite não complicada na mulher jovem: ardor, vontade frequente, urgência e dor no pé da barriga, sem febre nem dor nas costas. O diagnóstico é clínico, e o tratamento curto pode começar sem esperar a cultura. Fosfomicina em dose única ou nitrofurantoína são opções."
   - _tela:_ [cartão de lei] bexiga com quatro sintomas e dois ✗ em "febre" e "dor lombar". ⚖️
5. **ar**
   - "Artrite reumatoide é autoimune, mais em mulheres. Pega as pequenas articulações das mãos e dos pés dos dois lados, poupa as pontas dos dedos e dá rigidez de manhã por mais de uma hora. Fator reumatoide e anti-CCP ajudam; PCR e VHS sobem."
   - "O remédio âncora é o metotrexato. HLA-B27 não é dela: é das espondiloartrites."
   - _tela:_ [mapa animado] duas mãos com as mesmas juntas acesas dos dois lados; o cartão HLA-B27 sai para outra caixa.
6. **reativa**
   - "Artrite reativa, a antiga síndrome de Reiter, aparece semanas depois de uma infecção genital ou intestinal: articulação inflamada, olho vermelho e uretrite. 'Não pode ver, não pode urinar, não pode andar.'"
   - _tela:_ [classificação em caixas] olho · uretra · joelho, acendendo juntos.

**Resumo:** "Bactéria: desvio à esquerda" · "PSA sobe também na hiperplasia" · "Reiter: olho, uretra e joelho".

**Questões-alvo:** 358096d2-4668-58ca-9eb1-c93d680fe802 · 8a4851c5-a61f-5ae9-ad01-0658ff97facb · 256e5595-fcdd-56ad-97bd-a568bcf281ac · 292196d8-f5b4-5db8-99e4-32c28ff4ba16 · 748028ce-a031-5484-b1e6-4600913e82fb · d4df1dc3-aee1-5d25-ba5f-056ae580ffb3 · c5af1817-5585-5643-b854-bf582a1f5554 · 27a99c3b-25b1-5a5f-8d26-1448c3d8329a · 4533b688-387e-5f60-a352-21c9215d9bb8 · 4b01aae7-fe9a-57c1-9077-ad3aac9bacc8 · 623ab43d-191a-5d52-ae2e-a049a7e4c576 · ecdc6a9d-2f82-511d-8dd0-51d104f973de

> Fonte: MS, PCDT da Artrite Reumatoide, 2021 (gov.br/conitec); SBU, diretriz de HPB; Febrasgo/SBI, infecção urinária não complicada. ⚖️ Conferir esquema de primeira linha da cistite na fonte nacional vigente.

---

## VA-1323 · Pontos que mais caem: cuidado em saúde mental, siglas e inimputabilidade
`pontos-saude-mental-3` · Saúde mental · 6 questões · fila nº 459
<!-- fila n=459 -->

1. **abertura**
   - "Saúde mental em cinco pontos: itinerário terapêutico, tecnologias leves, acolhimento na visita, esquizofrenia e as siglas. E o que é inimputabilidade."
   - _tela:_ [classificação em caixas] cabeça em silhueta com cinco balões.
2. **itinerario**
   - "Itinerário terapêutico é o caminho que a pessoa e a família percorrem buscando cuidado: a benzedeira, a farmácia, a UBS, o hospital. Conhecer esse caminho ajuda a equipe a montar um projeto de cuidado que não fique centrado só na doença."
   - _tela:_ [mapa animado] trilha pontilhada passando por vários lugares até a UBS.
3. **tecnologias**
   - "Merhy divide as tecnologias do cuidado em três. Duras: máquinas e equipamentos. Leve-duras: os saberes organizados, como a clínica. Leves: as relações, o vínculo, o acolhimento, a escuta. Em saúde mental, as leves são o centro."
   - _tela:_ [pirâmide] três camadas: dura (máquina) · leve-dura (livro) · leve (duas mãos), a última brilhando.
4. **acolhimento**
   - "Acolher na visita domiciliar é escutar sem julgar, respeitar o tempo da pessoa, guardar sigilo e criar vínculo. Não é dar conselho pronto nem decidir por ela."
   - _tela:_ [tabela comparativa] ✓ escutar · ✓ sigilo · ✓ vínculo × ✗ julgar · ✗ decidir pela pessoa.
5. **esquizofrenia-siglas**
   - "Esquizofrenia é transtorno com psicose: perde o contato com a realidade, ouve vozes, tem delírios, e também perde motivação e expressão das emoções."
   - "Siglas que caem: TEA é o transtorno do espectro autista, com dificuldade de comunicação e interação e comportamentos repetitivos. TDAH é desatenção e hiperatividade. TOD é o transtorno opositor desafiador."
   - _tela:_ [cartão de lei] três crachás: TEA · TDAH · TOD, cada um com a palavra-chave.
6. **inimputavel**
   - "Inimputável é quem, por doença mental, era totalmente incapaz de entender que o ato era errado ou de se controlar na hora do fato. Isso precisa ser comprovado por perícia. Ter um diagnóstico, sozinho, não basta."
   - _tela:_ [cartão de lei] "Código Penal, art. 26" com *entender* e *determinar-se* em destaque.

**Resumo:** "Tecnologia leve é relação e vínculo" · "TEA: comunicação e repetição" · "Inimputável: perícia prova a incapacidade".

**Questões-alvo:** 666aa214-a508-56e3-bd47-94e748fcaba8 · 62fb1997-eebc-596c-9359-2fdacf1ef797 · 65563462-df07-5b9d-b955-5598ecba9b52 · 2e0721e2-0be0-57b0-99c7-b79612d2e18e · 1315ae9c-7634-54c5-b58b-bf8b5a2eb57f · 6e8f294e-82be-50f7-b5e4-37e7167c77a8

> Fonte: Código Penal, art. 26 (planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm); Merhy, *Saúde: a cartografia do trabalho vivo*, 2002; Caderno de Atenção Básica nº 34, *Saúde mental*, 2013 (bvsms); DSM-5-TR.

---

## VA-1324 · Pontos que mais caem: pleura, ascite, sódio e gasometria
`pontos-clinica-medica-20` · Clínica médica · 7 questões · fila nº 468
<!-- fila n=468 -->

1. **abertura**
   - "Clínica médica em cinco pontos: o que se acumula na pleura, transudato × exsudato, o líquido da barriga, o sódio, a gasometria e a dor nas costas."
   - _tela:_ [classificação em caixas] pulmão, abdome, gota de sal, seringa de gasometria e coluna.
2. **pleura**
   - "A pleura tem duas camadas. O nome muda com o que entra entre elas: ar é pneumotórax, sangue é hemotórax, pus é empiema, linfa é quilotórax."
   - _tela:_ [tabela comparativa] pulmão com o espaço pleural enchendo de ar, sangue, pus e linfa, com o nome de cada um.
3. **transudato**
   - "Líquido pleural pode ser transudato ou exsudato. Pelos critérios de Light, é exsudato se a proteína ou o LDH do líquido estiverem altos em relação ao sangue."
   - "Transudato vem de pressão ou de proteína baixa: insuficiência cardíaca e cirrose. Exsudato vem de inflamação: pneumonia, tuberculose e câncer."
   - _tela:_ [tabela comparativa] transudato: coração e fígado × exsudato: infecção e tumor; os três critérios de Light em letras pequenas.
4. **ascite**
   - "No líquido da barriga, a ascite, usa-se o GASA: albumina do sangue menos a do líquido. Igual ou acima de 1,1, é hipertensão portal, como na cirrose. Abaixo de 1,1, o problema está no peritônio. E ADA alta faz pensar em tuberculose."
   - _tela:_ [contador] régua do GASA com a marca 1,1 dividindo "portal" e "peritônio".
5. **sodio-gaso**
   - "Hipernatremia é sódio alto no sangue; hiponatremia, sódio baixo."
   - "Na gasometria, o pH diz se é acidose ou alcalose. O gás carbônico mostra o lado respiratório; o bicarbonato, o lado metabólico. Na acidose metabólica, calcula-se o ânion gap."
   - _tela:_ [fluxograma] pH → acidose ou alcalose → CO₂ (respiratório) ou HCO₃⁻ (metabólico).
6. **coluna**
   - "E a dor nas costas: a maioria dos adultos vai ter pelo menos uma crise na vida, e a lombar é uma das maiores causas de afastamento do trabalho. O disco desgasta com a idade e pode herniar e apertar o nervo."
   - _tela:_ [mapa animado] coluna com um disco escapando e encostando no nervo.

**Resumo:** "Ar na pleura: pneumotórax" · "Transudato: coração e fígado" · "GASA ≥ 1,1: hipertensão portal".

**Questões-alvo:** da32c185-aa8b-599e-a10c-75bec17219a0 · af004820-af24-5f1e-8974-044d1c5e93fb · 9f11040c-fe91-59da-9b5d-a45901096d89 · ede0fdfc-4d36-5631-832c-8d03caa41a67 · 967faffc-605a-551f-a0ab-6148757884ee · 9ee19e8b-4159-5afe-bb60-310fd9cb8000 · 7a0d9245-c31b-5f3d-8d22-4a11672d5a7c

> Fonte: Light, 1972 (critérios do líquido pleural); Harrison, *Medicina interna*; Manual MSD (distúrbios do sódio e ácido-base).

---

## VA-1325 · Pontos que mais caem: complicações do diabetes, diagnóstico da pressão alta e tosse
`pontos-doencas-cronicas-nao-transmissiveis-3` · Doenças crônicas não transmissíveis · 6 questões · fila nº 469
<!-- fila n=469 -->

1. **abertura**
   - "Doenças crônicas em cinco pontos: complicações do diabetes, diagnóstico da pressão alta, a recomendação de atividade física, crônica × transmissível e a tosse."
   - _tela:_ [classificação em caixas] glicosímetro, manguito, tênis, vírus e pulmão.
2. **diabetes**
   - "As complicações pequenas do diabetes, as microvasculares, são três: olho, rim e nervo. Retinopatia, nefropatia e neuropatia. O rastreio é anual."
   - "A neuropatia típica dá queimação e dormência nos pés, pior à noite. E, quando aparece albumina na urina, os remédios da família do enalapril, os IECA, protegem o rim."
   - _tela:_ [classificação em caixas] olho · rim · pé, acendendo; um escudo IECA sobre o rim.
3. **hipertensao**
   - "Pressão alta no consultório é 140 por 90 ou mais, em duas ocasiões. Na medida em casa, a MRPA, o limite é mais baixo: média de 130 por 80 ou mais."
   - "Albumina na urina já é lesão de órgão-alvo, e muda o risco do paciente."
   - _tela:_ [tabela comparativa] consultório ≥ 140/90 × casa ≥ 130/80. ⚖️
4. **atividade**
   - "A OMS recomenda para adultos de 150 a 300 minutos por semana de atividade moderada, ou 75 a 150 de vigorosa, e fortalecimento muscular duas vezes por semana. Não é só aeróbico."
   - _tela:_ [contador] relógio enchendo até 150–300 min e dois halteres no calendário.
5. **cronica**
   - "Doença crônica é a que dura muito e progride devagar. Ela pode ser transmissível, como HIV, tuberculose e hanseníase, ou não, como diabetes. Algumas têm cura, outras só controle."
   - _tela:_ [tabela comparativa] crônica transmissível × crônica não transmissível, com exemplos.
6. **tosse**
   - "A tosse se classifica pelo tempo: aguda até 3 semanas, subaguda de 3 a 8, crônica acima de 8. E pelo tipo: seca ou com catarro."
   - _tela:_ [linha do tempo] régua de semanas com as marcas 3 e 8.

**Resumo:** "Micro do diabetes: olho, rim e nervo" · "Consultório 140/90; casa 130/80" · "Tosse crônica: mais de 8 semanas".

**Questões-alvo:** 7a4cf6ed-5c7f-5cf1-867a-b14d8e24d5fc · 2354f5f0-f71e-51c7-94fb-a7ef26052338 · eecb8591-f325-5fe7-8efe-8ae59921fb7b · f092791d-1647-506c-91a2-bf93abb0fb7f · 23aa493c-3d01-5f02-9979-10b2bea815cd · 09259487-86a3-5ef7-aefe-8f4052980592

> Fonte: Diretriz Brasileira de Hipertensão Arterial 2025; Diretriz da SBD 2024; OMS, *Diretrizes sobre atividade física e comportamento sedentário*, 2020; Diretrizes brasileiras para o manejo da tosse crônica (SBPT, 2006). ⚖️ Conferir o corte da MRPA na Diretriz de 2025.

---

## VA-1326 · Pontos que mais caem: bicho-geográfico, piolho, enchente e tétano neonatal
`pontos-doencas-transmissiveis-11` · Doenças transmissíveis · 5 questões · fila nº 470
<!-- fila n=470 -->

1. **abertura**
   - "Cinco pontos de doenças transmissíveis: o bicho-geográfico, o piolho, um marcador da hepatite B, as doenças da enchente e o tétano do recém-nascido."
   - _tela:_ [classificação em caixas] pé na areia, pente, tubo de sangue, casa alagada e umbigo.
2. **larva**
   - "Cão e gato com Ancylostoma soltam ovos nas fezes. Na areia úmida eles viram larvas que entram pela pele do pé. É a larva migrans cutânea, o bicho-geográfico, que desenha um caminho que coça."
   - _tela:_ [fluxograma] cachorro → areia → larva → pé com trilha sinuosa.
3. **pediculose**
   - "Pediculose é infestação por piolho. Sarna, a escabiose, é por ácaro. Não confunda."
   - _tela:_ [tabela comparativa] piolho = pediculose × ácaro = escabiose.
4. **anti-hbc**
   - "Na hepatite B, o anti-HBc total positivo quer dizer que a pessoa já teve contato com o vírus, antes ou agora. Para saber qual, olha-se o HBsAg: positivo, a infecção está presente."
   - _tela:_ [tabela comparativa] anti-HBc = contato · HBsAg = vírus presente.
5. **enchente**
   - "Enchente traz quatro riscos. Leptospirose: bactéria na urina do rato, entra por cortes e mucosas. Diarreia: água e comida com esgoto. Tétano: ferida suja. E a hepatite A, que é vírus, não bactéria, pela água contaminada."
   - _tela:_ [classificação em caixas] casa alagada com quatro cartões; "hepatite A = vírus" pisca.
6. **tetano-neonatal**
   - "Tétano neonatal atinge o bebê nos primeiros 28 dias. A bactéria, Clostridium tetani, vive na terra e no intestino de animais e entra pelo coto do umbigo mal cuidado. Não passa de pessoa para pessoa."
   - "A prevenção é vacinar a gestante e cuidar do umbigo com higiene."
   - _tela:_ [fluxograma] terra → instrumento sujo → coto umbilical; escudo "vacina da gestante" bloqueando.

**Resumo:** "Bicho-geográfico vem de cão e gato" · "Hepatite A é vírus" · "Tétano neonatal não é contagioso".

**Questões-alvo:** a26e17e1-c12c-535e-9598-049b9a1193c3 · 92fdfe95-4313-5c15-95b1-f220577ac37c · 1ab15dc7-792b-53dc-9622-4050f0074004 · 56e8e215-87bb-5b8a-aeaa-f08215d19dd1 · c1bdd1ec-7509-5c3d-bc45-ca78f1ff09d8

> Fonte: MS, *Guia de vigilância em saúde*, 6ª ed., 2023 (tétano neonatal, leptospirose, hepatites); MS, *Doenças infecciosas e parasitárias: guia de bolso*, 2010 (larva migrans, pediculose); MS, orientações para enchentes (gov.br/saude).

---

## VA-1327 · Pontos que mais caem: ética odontológica, tipos de estudo e contas de dose
`pontos-legislacao-profissional-odontologia-1` · Legislação profissional da odontologia · Cálculo de medicação · 10 questões · fila nº 471
<!-- fila n=471 -->

1. **abertura**
   - "Cinco pontos misturados que caem em saúde: sigilo e publicidade no código de ética odontológica, tipos de estudo, vazão de soro, ajuste de dose no rim e recrutamento."
   - _tela:_ [classificação em caixas] dente, lupa, gotejador, rim e crachá.
2. **sigilo**
   - "No Código de Ética Odontológica, o sigilo continua depois da morte do paciente. Mas o prontuário pode ser entregue nas hipóteses que a lei prevê, como para a família."
   - "Revelar não é quebra de sigilo quando há justa causa: avisar doença de notificação compulsória, falar ao responsável por paciente incapaz, atuar em perícia nos limites dela ou se defender."
   - _tela:_ [tabela comparativa] cadeado fechado (sigilo) com quatro chaves de exceção: notificação · responsável legal · perícia · defesa.
3. **publicidade**
   - "Na publicidade, é proibido prometer resultado, oferecer vantagem para atrair paciente e expor paciente identificável fora do que o código permite. Imagem de paciente só com autorização e dentro das regras do conselho."
   - _tela:_ [cartão de lei] celular com um post; carimbos ✗ "resultado garantido" e ✗ "brinde". ⚖️
4. **estudos**
   - "Tipos de estudo. Coorte acompanha expostos e não expostos e vê quem adoece; pode ser retrospectiva, com prontuários antigos. Caso-controle parte de quem já tem o desfecho e olha para trás. Ensaio clínico randomizado sorteia quem recebe o tratamento. Transversal é a foto de um momento: mede prevalência."
   - _tela:_ [linha do tempo] quatro setas: coorte → para a frente · caso-controle ← para trás · ensaio → com sorteio · transversal = um ponto só.
5. **vazao**
   - "Vazão em mililitros por hora é volume dividido pelo tempo. Seiscentos mililitros em seis horas: cem mililitros por hora."
   - "No rim fraco, o remédio que sai pela urina se acumula. Por isso a dose diminui ou o intervalo aumenta, conforme o clearance de creatinina."
   - _tela:_ [contador] "600 mL ÷ 6 h = 100 mL/h"; ao lado, um rim com a barra de clearance baixando.
6. **recrutamento**
   - "Recrutamento interno aproveita quem já está na casa: é mais rápido, barato e motiva. A desvantagem é trazer poucas ideias novas. O externo renova, mas custa mais e exige integrar o novato."
   - _tela:_ [tabela comparativa] interno × externo: custo, rapidez, ideias novas.

**Resumo:** "Sigilo continua após a morte" · "Coorte vai da exposição ao desfecho" · "Vazão = volume ÷ tempo".

**Questões-alvo:** b60529a7-9c06-5b78-a151-d3a0cdfa1b43 · 71b839af-8b24-5433-9560-e2295a45117f · f3da93bc-5ac4-5775-a267-9eaeb6711180 · 3dab4f3f-8be5-5da7-9ffb-fccd8a08ba0a · 4e6066c3-f64c-5f43-8d21-f3bf91924ff6 · 9b70a0b0-9f46-50bb-8e9c-ba3271c59903 · 69c661d6-7d9a-58ee-9d7a-ae5a33c0adb6 · 04266141-4b49-54d4-8287-84efdd9409ce · e7236af7-77af-5741-b401-556ffcfa1a90 · e854fbde-4b5e-5752-bb31-d6cf7487da2b

> Fonte: Código de Ética Odontológica, Resolução CFO 118/2012, arts. 14 e 44 (website.cfo.org.br), e Resolução CFO 196/2019 (imagens em publicidade); Rouquayrol, *Epidemiologia & saúde*; Chiavenato, *Gestão de pessoas*. ⚖️ Conferir o que a Resolução CFO 196/2019 passou a permitir em fotos de paciente.

---

## VA-1328 · Pontos que mais caem: febre reumática, tipos de febre e plaquetas baixas
`pontos-clinica-medica-7` · Clínica médica · 8 questões · fila nº 472
<!-- fila n=472 -->

1. **abertura**
   - "Clínica médica em cinco pontos: febre reumática e os critérios de Jones, os tipos de febre, a febre prolongada, a medula vazia e as plaquetas baixas."
   - _tela:_ [classificação em caixas] coração, termômetro, lupa, osso e gota de sangue.
2. **jones**
   - "Febre reumática vem semanas depois de uma dor de garganta por estreptococo. Os critérios de Jones maiores são cinco: cardite, poliartrite migratória, coreia, eritema marginado e nódulos sob a pele."
   - "Os menores: febre, dor articular, VHS ou PCR altos e PR alongado no eletro. Diagnóstico: prova do estreptococo mais dois maiores, ou um maior e dois menores. A coreia sozinha já basta."
   - _tela:_ [tabela comparativa] maiores × menores; a caixa "coreia" brilha com o selo "sozinha basta".
3. **profilaxia**
   - "A cardite é a forma mais grave, e a válvula mais atingida é a mitral. Depois do surto, a penicilina benzatina de tempos em tempos evita novos ataques."
   - _tela:_ [fluxograma] garganta → estreptococo → coração; escudo de penicilina bloqueando o retorno.
4. **febre**
   - "Febre é o termostato do cérebro, o hipotálamo, ajustado para cima. Hipertermia é o calor subir sem o termostato mudar, como na insolação."
   - "Febre intermitente vai e volta: volta ao normal pelo menos uma vez por dia. Remitente cai, mas não normaliza. Contínua fica alta o tempo todo."
   - _tela:_ [contador] três gráficos de temperatura lado a lado: intermitente · remitente · contínua.
5. **prolongada**
   - "Na febre prolongada, o hemograma dá pistas. Eosinófilos altos fazem pensar em verme, alergia ou alguns tumores."
   - _tela:_ [cartão de lei] hemograma com a linha "eosinófilos ↑" e três ícones ao lado.
6. **sangue**
   - "Pancitopenia é tudo baixo: hemácias, leucócitos e plaquetas. Sem células jovens anormais, os blastos, pensa-se em aplasia: a medula está quase vazia na biópsia."
   - "Já a púrpura trombocitopênica imune derruba só as plaquetas, muitas vezes depois de uma virose: manchinhas roxas, sangramento de nariz, e o resto do exame normal."
   - _tela:_ [tabela comparativa] aplasia: tudo baixo, medula vazia × PTI: só plaquetas baixas.

**Resumo:** "Coreia sozinha fecha febre reumática" · "Intermitente volta ao normal todo dia" · "PTI: só plaqueta baixa".

**Questões-alvo:** 7b7456f4-722e-558e-9622-4642b9be4ccf · e9a54982-000f-500d-9a01-a293b2d4496f · 791033d3-9d4e-5128-89e4-587c691a75eb · 58843d20-2987-5cdf-9096-07747ea60b79 · cbb3e1a3-760d-5b17-ab42-c7c0238264b3 · aefe4d0e-7703-50b2-ba79-5e836ba0c776 · f7faa2d4-7e55-5c3c-bf0b-609f5cb081ce · 09a20125-c7b6-5860-8a5d-d15507323984

> Fonte: Critérios de Jones revisados (AHA, 2015); Diretrizes brasileiras para o diagnóstico, tratamento e prevenção da febre reumática (SBC, 2009); Manual MSD (febre, aplasia, PTI).

---

## VA-1329 · Pontos que mais caem: barriga do bebê, raquitismo e bronquiolite
`pontos-saude-crianca-4` · Saúde da criança · 8 questões · fila nº 473
<!-- fila n=473 -->

1. **abertura**
   - "Saúde da criança em cinco pontos: gastrosquise, massa na barriga, hepatite na criança, raquitismo e bronquiolite."
   - _tela:_ [classificação em caixas] bebê com cinco ícones: umbigo, barriga, fígado, osso, pulmão.
2. **gastrosquise**
   - "Gastrosquise é um buraco na parede da barriga do feto, ao lado do umbigo, por onde o intestino sai e fica solto no líquido amniótico, sem membrana. Na onfalocele, o intestino sai pelo próprio umbigo, coberto por uma membrana."
   - _tela:_ [tabela comparativa] gastrosquise: ao lado, sem cobertura × onfalocele: no umbigo, com saco.
3. **massa**
   - "Massa na barriga é uma das formas mais comuns de um tumor sólido aparecer na criança, mas a maioria das massas é benigna. Entre as malignas, as mais lembradas são o neuroblastoma e o tumor de Wilms, do rim."
   - _tela:_ [classificação em caixas] barriga com uma massa; duas etiquetas: neuroblastoma · Wilms.
4. **hepatite**
   - "Na hepatite da criança, a prevenção é higiene: lavar mãos e alimentos. O fígado se regenera bem, mas quando a destruição é maciça ele falha: é a hepatite fulminante, que pode precisar de transplante."
   - _tela:_ [fluxograma] fígado sadio → inflamado → se recupera; um desvio vermelho para "fulminante".
5. **raquitismo**
   - "Raquitismo é o osso da criança que não se mineraliza direito na placa de crescimento, em geral por falta de vitamina D. No adulto, o mesmo problema se chama osteomalácia."
   - "No raio X, a ponta dos ossos longos fica alargada e irregular."
   - _tela:_ [cartão de lei] osso longo com a placa de crescimento em destaque; sol e vitamina D ao lado.
6. **bronquiolite**
   - "Bronquiolite é a infecção viral dos bronquíolos, as vias aéreas pequenas, em menores de 2 anos. O principal vírus é o sincicial respiratório, o VSR."
   - "Começa como resfriado, com coriza e febre baixa, e depois vem chiado e cansaço. Em prematuros e menores de 2 meses pode haver pausas na respiração. O tratamento é de suporte: oxigênio e hidratação."
   - _tela:_ [linha do tempo] dia 1 resfriado → dia 3 chiado → sinais de alerta; ícone do VSR no canto.

**Resumo:** "Gastrosquise: sem membrana, ao lado do umbigo" · "Raquitismo: falta de vitamina D" · "Bronquiolite: VSR, menor de 2 anos".

**Questões-alvo:** a00158d3-6907-53e7-be5c-970a624f486b · e982b06b-aa1e-55db-93f7-184697072ab2 · ce35439b-0eba-57a0-b0d3-bf9dfca841bb · fb0adfb2-f4e4-5840-929b-d195cc037f6a · e1bc2d59-5038-51b0-b039-a5c46352aa8a · 0a623f53-66e9-5b71-beba-e418351e7a0f · 79e44058-e2c1-5813-8560-2704772ceae8 · c4e193f6-ded5-5356-a359-340762c4108f

> Fonte: Sociedade Brasileira de Pediatria, diretrizes de bronquiolite viral aguda (2017) e de raquitismo; INCA, câncer infantojuvenil (inca.gov.br); Manual MSD (gastrosquise, onfalocele). ⚖️ A prevenção do VSR no SUS (nirsevimabe e vacina na gestante) mudou em 2025: só citar se conferido.

---

## VA-1330 · Pontos que mais caem: história da saúde pública até o SUS
`pontos-historia-saude-publica-brasil-1` · História da saúde pública no Brasil · 6 questões · fila nº 474
<!-- fila n=474 -->

1. **abertura**
   - "A história da saúde pública no Brasil em seis paradas: Império, República Velha, os modelos, a Previdência, a Reforma Sanitária e as normas do SUS."
   - _tela:_ [linha do tempo] régua de 1850 a 2006 com seis marcos.
2. **imperio**
   - "No Império, as epidemias puxavam as mudanças. Depois da grande epidemia de febre amarela, foi criada em 1850 a Junta Central de Higiene Pública."
   - _tela:_ [linha do tempo] marco 1850 com um navio no porto e um mosquito.
3. **republica**
   - "Na República Velha, a prioridade era sanear portos e cidades e combater febre amarela, varíola e peste com campanhas, à força se preciso. É o modelo campanhista, de Oswaldo Cruz."
   - "A Revolta da Vacina, em 1904, foi contra a vacinação obrigatória da varíola, não contra uma proibição."
   - _tela:_ [cartão de lei] "1904: vacina obrigatória" com uma multidão ao fundo; ~proibição~ riscada.
4. **inamps**
   - "Antes do SUS, a assistência médica ficava com o INAMPS, o Instituto Nacional de Assistência Médica da Previdência Social. Só era atendido quem tinha carteira assinada e contribuía. É o modelo previdenciário."
   - _tela:_ [tabela comparativa] INAMPS: só contribuintes × SUS: todos, com uma carteira de trabalho virando um cartão SUS.
5. **reforma**
   - "Quem empurrou a criação do SUS foi o Movimento da Reforma Sanitária, que levou suas ideias à 8ª Conferência Nacional de Saúde, em 1986. A Constituição de 1988 criou o SUS, e as Leis 8.080 e 8.142, de 1990, o organizaram."
   - _tela:_ [linha do tempo] 1986 → 1988 → 1990, com os três documentos.
6. **normas**
   - "Depois vieram as normas operacionais: as NOB dos anos 90, que passaram serviços para os municípios e financiaram a atenção básica, e a NOAS, de 2001, que tratou da regionalização. Em 2006 veio a primeira Política Nacional de Atenção Básica."
   - _tela:_ [linha do tempo] NOB 93 · NOB 96 · NOAS 2001 · PNAB 2006. ⚖️

**Resumo:** "Antes do SUS: INAMPS, só contribuintes" · "Reforma Sanitária → 8ª Conferência → 1988" · "Revolta da Vacina: contra a obrigatoriedade".

**Questões-alvo:** 7e99b187-affd-5c26-b9c7-20c28fe7d798 · 0ace4978-d839-5a37-83e6-3a52558f2b6d · e9f00458-986f-5755-8145-0dec18ab31a9 · 8f4d35c3-c8e9-5fa0-8636-cbb9cde96a25 · cd06274f-3daa-5be5-8837-a4cd1d9d5bb2 · d44108ab-0675-5082-8906-df5df30a9df0

> Fonte: Lei 8.080/1990 e Lei 8.142/1990 (planalto.gov.br); MS, *SUS: a saúde do Brasil*, 2011, e Fiocruz, linha do tempo da saúde pública (portal.fiocruz.br); NOAS-SUS 01/2001, Portaria 95/2001. ⚖️ Conferir qual NOB institucionalizou o PACS e o PSF (a NOB 96 criou o PAB; a questão cita a "NOB 01/98").

---

## VA-1331 · Pontos que mais caem: atenção domiciliar, cuidados paliativos e quimioterápicos
`pontos-atencao-domiciliar-1` · Atenção domiciliar · Cuidados paliativos · Segurança do trabalho · 7 questões · fila nº 476
<!-- fila n=476 -->

1. **abertura**
   - "Cinco pontos: as três modalidades de atenção domiciliar, o que são cuidados paliativos, a política nacional de paliativos, a manipulação de quimioterápico e o resíduo perigoso."
   - _tela:_ [classificação em caixas] casa, mão segurando outra, frasco roxo e lixeira com símbolo de perigo.
2. **ad**
   - "A atenção domiciliar tem três modalidades. AD1: paciente estável, com dificuldade de ir à unidade; quem cuida é a equipe da atenção básica, com visitas mais espaçadas."
   - "AD2: cuidado mais frequente, pelas equipes do Serviço de Atenção Domiciliar, para evitar a internação ou abreviar a alta. AD3: igual à AD2, mas com equipamento ou procedimento especial, como ventilação."
   - _tela:_ [pirâmide] três degraus: AD1 atenção básica · AD2 equipe do SAD · AD3 SAD + equipamento. ⚖️
3. **paliativos**
   - "Cuidados paliativos melhoram a qualidade de vida do paciente e da família quando a doença ameaça a vida. A equipe é multiprofissional e olha o físico, o psicológico, o social e o espiritual."
   - _tela:_ [classificação em caixas] pessoa no centro e quatro círculos em volta: corpo · mente · família · espiritual.
4. **pncp**
   - "A Política Nacional de Cuidados Paliativos, de 2024, diz: começar cedo, junto com o tratamento da doença; não acelerar nem adiar a morte; respeitar crenças e valores; e respeitar a diretiva antecipada de vontade, o que a pessoa deixou registrado que quer ou não quer."
   - _tela:_ [cartão de lei] "Portaria GM/MS 3.681/2024" com *diretiva antecipada de vontade* em destaque.
5. **quimio**
   - "Quimioterápico antineoplásico é perigoso para quem manipula. O preparo é em sala própria, com pressão negativa, dentro de cabine de segurança biológica, por pessoa treinada, com EPI completo. O resíduo tem descarte regulamentado."
   - _tela:_ [fluxograma] sala com seta de ar entrando · cabine · avental e luvas · lixeira de resíduo químico.
6. **residuo**
   - "Resíduo perigoso, pela norma NBR 10004, tem pelo menos uma destas: inflamabilidade, corrosividade, reatividade, toxicidade ou patogenicidade. Ser biodegradável não é característica de perigo."
   - _tela:_ [classificação em caixas] cinco losangos de perigo; um sexto, "biodegradável", sai da fila.

**Resumo:** "AD1 é da atenção básica" · "Paliativo começa cedo, junto com o tratamento" · "Quimio: cabine, pressão negativa, EPI".

**Questões-alvo:** c07c6c0e-bc3d-5067-9527-6fa82d7627dd · 8d3ae40e-1ee0-54bd-b844-abbf25c9574f · 192e9101-303a-534c-924c-d2332440bc9d · b0add6ee-3ef7-5eba-b9a2-0998d9caa5df · d22333a0-c39e-5e39-92c3-c24b4622b5a6 · 3f9a23eb-b719-5d68-8b6f-a39ef7873d39 · 7d7d9034-5af0-59e0-b0b4-244f6f0e8b02

> Fonte: Portaria 825/2016, hoje na Portaria de Consolidação 5/2017 (atenção domiciliar; substituiu a 2.029/2011 e a 963/2013); Portaria GM/MS 3.681/2024 (PNCP); Anvisa RDC 220/2004 (terapia antineoplásica) e RDC 222/2018; ABNT NBR 10004. ⚖️ Conferir se a regra de quem atende cada modalidade segue a mesma na portaria vigente.

---

## VA-1332 · Pontos que mais caem: HPV, sífilis, Chagas, toxoplasmose e transmissão vertical
`pontos-doencas-transmissiveis-3` · Doenças transmissíveis · 7 questões · fila nº 478
<!-- fila n=478 -->

1. **abertura**
   - "Cinco pontos de doenças transmissíveis: transmissão vertical e horizontal, HPV, neurossífilis, Chagas e toxoplasmose."
   - _tela:_ [classificação em caixas] mãe e bebê, verruga, cérebro, barbeiro e gato.
2. **vertical**
   - "Transmissão vertical é da mãe para o filho: na gravidez, no parto ou na amamentação. Horizontal é de pessoa para pessoa, pelo contato, pelo ar ou pelo sexo."
   - _tela:_ [tabela comparativa] seta para baixo, mãe → filho × seta para o lado, pessoa → pessoa.
3. **hpv**
   - "O HPV é a infecção sexualmente transmissível que causa verrugas genitais. Alguns tipos causam câncer do colo do útero. A vacina e o preventivo são as defesas."
   - _tela:_ [cartão de lei] vírus com duas setas: verruga · câncer de colo; escudo "vacina HPV".
4. **neurossifilis**
   - "A sífilis não tratada pode chegar ao sistema nervoso: é a neurossífilis. Ela pode ser assintomática, só vista no líquor, ou causar meningite, AVC, demência e a tabes dorsalis, que tira a sensibilidade e o equilíbrio."
   - _tela:_ [classificação em caixas] cérebro e medula com quatro rótulos acendendo.
5. **chagas**
   - "Na doença de Chagas, o barbeiro pica, suga o sangue e faz cocô perto da picada. O protozoário, Trypanosoma cruzi, entra pela ferida quando a pessoa coça. Também pode passar por alimento contaminado, como caldo de cana e açaí."
   - _tela:_ [fluxograma] barbeiro → picada → fezes → coceira → corrente sanguínea.
6. **toxoplasmose**
   - "Toxoplasmose: o protozoário vem das fezes do gato, da carne malpassada e da verdura mal lavada, e passa da mãe para o feto. Na gestante, previne-se com carne bem cozida, frutas lavadas e luva para mexer na terra."
   - "A forma congênita pode só aparecer anos depois, nos olhos."
   - _tela:_ [classificação em caixas] gato · bife · alface · gestante; um olho com uma mancha na retina aparece no fim.

**Resumo:** "Vertical: mãe para filho" · "Chagas: fezes do barbeiro na ferida" · "Toxo: gato, carne crua, verdura suja".

**Questões-alvo:** ac7fcc61-4ae5-5e17-90c0-c726db156f06 · d1e3bea2-a2cc-54b6-b512-5e1218bd7f5f · 09d7d0ef-6838-53c6-ae33-9f1c4f93d159 · 8ada1cb4-df20-5941-98c0-80fcbd66f319 · 173cb2ba-e274-5867-ade3-99e974b98213 · 15875f26-7994-5a4c-9f52-8abef3484596 · c6a4d493-f89b-50cf-beae-00962b095cb4

> Fonte: MS, PCDT para atenção integral às pessoas com IST, 2022 (gov.br/aids); MS, *Guia de vigilância em saúde*, 6ª ed., 2023 (doença de Chagas, toxoplasmose gestacional e congênita).

---

## VA-1333 · Pontos que mais caem: surtos de alimento, zoonoses, peçonhentos e epidemiologia
`pontos-vigilancia-saude-3` · Vigilância em saúde · 7 questões · fila nº 479
<!-- fila n=479 -->

1. **abertura**
   - "Vigilância em saúde em cinco pontos: o surto de alimento, zoonose, os grupos de zoonoses, animais peçonhentos e o que a epidemiologia estuda."
   - _tela:_ [classificação em caixas] marmita, cachorro, cobra, gráfico e lupa.
2. **dta**
   - "Num surto de doença transmitida por alimento, notifica-se já na suspeita, sem esperar o laboratório. Comensais são as pessoas que comeram a refeição. Os alimentos suspeitos são guardados e colhidos para análise, nunca jogados fora."
   - "Vigilância epidemiológica e sanitária trabalham juntas, e o objetivo é descobrir o que causou o surto para evitar o próximo."
   - _tela:_ [fluxograma] suspeita → notificação → lista de comensais → coleta do alimento → causa.
3. **zoonose**
   - "Zoonose é a doença que passa naturalmente de um animal vertebrado para o ser humano, por contato direto ou indireto. Pode ser vírus, bactéria, parasita ou fungo: raiva, leptospirose, leishmaniose."
   - "Para a vigilância, as zoonoses se dividem em três grupos: as dos programas nacionais do Ministério, as de importância regional ou local e as emergentes ou reemergentes."
   - _tela:_ [classificação em caixas] três caixas: programa nacional · regional/local · emergente. ⚖️
4. **transmissao**
   - "Contato direto é de pessoa para pessoa, sem intermediário. Indireto precisa de um meio: objeto, água, alimento ou vetor, como o mosquito e o carrapato, que dependem de clima quente e úmido."
   - _tela:_ [tabela comparativa] direto (aperto de mão) × indireto (mosquito, copo, comida).
5. **peconhentos**
   - "Animais peçonhentos de interesse para a saúde pública: serpentes, escorpiões, aranhas e lagartas. Entre as serpentes, as do gênero Bothrops, as jararacas, causam a maioria dos acidentes; há ainda cascavel, surucucu e coral."
   - _tela:_ [classificação em caixas] quatro silhuetas: cobra · escorpião · aranha · lagarta; as quatro cobras em fila embaixo.
6. **epidemiologia**
   - "A clínica estuda a doença na pessoa. A epidemiologia estuda grupos: como os problemas de saúde se distribuem, quanto aparecem e o que os causa. E não só infecção: também doença crônica, acidente e violência."
   - "Doença crônica dura muito e progride devagar, e pode ou não ser transmissível."
   - _tela:_ [tabela comparativa] clínica: uma pessoa × epidemiologia: um mapa com pontos.

**Resumo:** "Surto de alimento: notifica na suspeita" · "Zoonose: do animal para o humano" · "Jararaca: mais acidentes".

**Questões-alvo:** 9a629933-e386-5610-81b5-31e55a4a8c02 · 5e272b69-0794-53cf-8c7c-3c1175a02a8d · cd4f4835-76a5-5e0d-8274-8da399d40696 · 50bbfd4e-e95b-5868-9261-a843f91f0b1b · efa08e78-7f95-5468-88e3-a6296ba3589d · e392076e-30d4-596e-8adc-5d2e0eef789c · d87d74f1-b089-5cfb-8ba5-2ed32b82cf8d

> Fonte: MS, *Manual integrado de vigilância, prevenção e controle de DTA*, 2010; MS, *Manual de vigilância, prevenção e controle de zoonoses*, 2016; MS, *Guia de vigilância em saúde*, 6ª ed., 2023 (acidentes por animais peçonhentos) (bvsms). ⚖️ Conferir os nomes exatos dos três grupos de zoonoses no manual de 2016.

---

## VA-1334 · Pontos que mais caem: princípios do SUS, direitos do usuário e redes de atenção
`pontos-sus-principios-diretrizes-1` · SUS: princípios e diretrizes · 7 questões · fila nº 480
<!-- fila n=480 -->

1. **abertura**
   - "SUS em quatro pontos: integralidade e hierarquização, saúde pública × saúde coletiva, os direitos do usuário e as redes de atenção."
   - _tela:_ [classificação em caixas] cartão SUS no centro e quatro abas.
2. **hierarquizacao**
   - "A unidade de saúde da família é a porta de entrada e precisa estar ligada a uma rede de serviços de referência. Isso junta dois princípios: integralidade, que é cuidar de tudo o que a pessoa precisa, e hierarquização, que organiza os níveis do mais simples ao mais complexo."
   - _tela:_ [pirâmide] UBS na base, especialidades no meio, hospital no topo, com setas de ida e volta.
3. **coletiva**
   - "Saúde pública olha os problemas de saúde da população em números: mortes, doenças, riscos. Saúde coletiva, um campo nascido no Brasil, amplia o olhar para as condições sociais que produzem a saúde e a doença."
   - _tela:_ [tabela comparativa] saúde pública (gráfico de casos) × saúde coletiva (casa, trabalho, renda).
4. **direitos**
   - "A Carta dos Direitos dos Usuários, hoje na Portaria de Consolidação 1, garante: acesso ordenado aos serviços, tratamento adequado, atendimento humanizado e sem discriminação, e respeito a valores e cultura."
   - "Isso inclui receber ou recusar assistência religiosa, psicológica e social, e ter sigilo das informações, mesmo depois da morte. A carta também traz deveres do usuário."
   - _tela:_ [cartão de lei] carta com seis carimbos de direito; um sétimo, "deveres", entra no final.
5. **ras**
   - "As Redes de Atenção à Saúde servem para dar atenção integral, de qualidade e resolutiva, conforme as necessidades da população."
   - "A estrutura tem cinco peças: a atenção primária, que é o centro de comunicação da rede; os pontos de atenção secundária e terciária; os sistemas de apoio; os sistemas logísticos; e o sistema de governança."
   - _tela:_ [fluxograma] APS no centro, ligada por linhas aos outros quatro componentes.

**Resumo:** "Porta de entrada + rede = integralidade e hierarquização" · "Sigilo vale mesmo após a morte" · "APS é o centro de comunicação da rede".

**Questões-alvo:** abf74104-7dc5-5eb8-aaf8-377f98ed91eb · 55670234-81fb-5755-9cb2-fd4bdbe66b31 · 8cdfa960-78fe-51e6-a749-f2b31e9dc608 · 1ef0ca53-d139-5f4f-9707-cc273f3a79b5 · 0a5dd578-fc42-59db-95f5-1720a84732be · 8ffe7352-1e84-5721-9683-f10866434135 · 3e048296-3027-5b98-b24f-673a26f632fd

> Fonte: Lei 8.080/1990, art. 7º (planalto.gov.br); Portaria 1.820/2009, na Portaria de Consolidação 1/2017, arts. 2º a 9º; Portaria 4.279/2010, na Portaria de Consolidação 3/2017, Anexo I (RAS).

---

## VA-1335 · Pontos que mais caem: da campanha colonial à saúde da família
`pontos-historia-saude-publica-brasil-2` · História da saúde pública no Brasil · 5 questões · fila nº 481
<!-- fila n=481 -->

1. **abertura**
   - "Mais cinco paradas da história da saúde no Brasil: a primeira campanha, a vigilância epidemiológica, a medicina preventiva, a Reforma Sanitária e o agente comunitário."
   - _tela:_ [linha do tempo] régua de 1691 a 1994 com cinco marcos.
2. **colonial**
   - "O controle de vetor começou ainda na Colônia: a primeira campanha sanitária registrada foi contra a febre amarela, em Recife, em 1691."
   - _tela:_ [linha do tempo] marco 1691 com um mosquito sobre um mapa antigo.
3. **vigilancia**
   - "A vigilância epidemiológica entrou oficialmente no Brasil durante a campanha de erradicação da varíola, nos anos 1960 e 70. Em 1975, uma lei criou o Sistema Nacional de Vigilância Epidemiológica."
   - _tela:_ [cartão de lei] "Lei 6.259/1975" com uma seringa da varíola ao fundo.
4. **preventiva**
   - "A medicina preventiva surgiu nos Estados Unidos; depois veio a medicina comunitária. No Brasil, nos anos 70, nasceu a saúde coletiva, que estuda como a sociedade produz a doença e como os serviços se organizam."
   - _tela:_ [linha do tempo] três etapas: preventiva (EUA) → comunitária → saúde coletiva (Brasil).
5. **reforma**
   - "A Reforma Sanitária nasceu nos anos 70, na luta contra a ditadura. Profissionais de saúde juntaram a discussão sobre saúde com a política, porque a maior parte da população não tinha direito à assistência."
   - _tela:_ [cartão de lei] faixas de manifestação: "saúde é direito" e "democracia".
6. **acs**
   - "O agente comunitário entrou no programa nacional em 1991, o PNACS, que virou PACS. Em 1994 veio o Programa Saúde da Família, mais tarde chamado de Estratégia Saúde da Família."
   - _tela:_ [linha do tempo] 1991 PNACS → PACS → 1994 PSF → ESF. ⚖️

**Resumo:** "Primeira campanha: febre amarela, 1691" · "Vigilância nasceu com a varíola" · "ACS em 1991, Saúde da Família em 1994".

**Questões-alvo:** 318756bd-240a-5123-9ef9-f630fc06077b · a1d627e2-042a-5b6d-bc56-0fdfa09cc6ef · ba7b07ff-b6b4-5adb-b867-930329ee9d4d · 5eb1e3eb-0aeb-5696-8c4f-a2f33ab8b728 · 74a4c3f4-e335-552a-849e-204c6bf7bbbd

> Fonte: MS, *Guia de vigilância epidemiológica*, introdução histórica (bvsms); Lei 6.259/1975 (planalto.gov.br); MS, *Guia prático do agente comunitário de saúde*, 2009; Arouca, *O dilema preventivista*. ⚖️ Conferir os anos de PACS (1991 ou 1992) na fonte usada pela banca.

---

## VA-1336 · Pontos que mais caem: o que passa pelo ar, DIP, mão-pé-boca e prevenção do HIV
`pontos-doencas-transmissiveis-8` · Doenças transmissíveis · 6 questões · fila nº 482
<!-- fila n=482 -->

1. **abertura**
   - "Cinco pontos: doença pelo ar × pelo sangue, infecção cruzada, DIP, mão-pé-boca e prevenção do HIV. E dois prefixos."
   - _tela:_ [classificação em caixas] nuvem de gotículas, gota de sangue, útero, mão e preservativo.
2. **ar-sangue**
   - "No consultório, gotículas e aerossóis espalham as doenças do ar: gripe, tuberculose, sarampo, rubéola, meningite e mononucleose. A hepatite B é diferente: passa pelo sangue, por exemplo num corte com instrumento contaminado."
   - "Infecção cruzada é passar o micróbio entre paciente e equipe, pelo contato com a pessoa ou com objetos."
   - _tela:_ [tabela comparativa] pelo ar (nuvem) × pelo sangue (agulha), com a hepatite B na segunda coluna.
3. **dip**
   - "DIP é a doença inflamatória pélvica: micróbios sobem pela vagina até o útero, as trompas e os ovários. Gonorreia e clamídia não tratadas são as causas mais comuns."
   - _tela:_ [fluxograma] vagina → colo → útero → trompas → ovários, com setas vermelhas subindo.
4. **maopeboca**
   - "Mão-pé-boca é causada por vírus, o Coxsackie, um enterovírus. Não é bactéria. É muito contagiosa, pelas fezes e pela saliva, e atinge mais crianças pequenas."
   - _tela:_ [cartão de lei] *Coxsackie = vírus*; ~bactéria~ riscado.
5. **endo-exo**
   - "Prefixos que caem: infecção endógena vem de dentro, de micróbios do próprio corpo. Exógena vem de fora."
   - _tela:_ [tabela comparativa] *endo* = dentro (seta para dentro) × *exo* = fora (seta para fora).
6. **hiv**
   - "Prevenir o HIV é combinar estratégias: camisinha em toda relação, não dividir seringa, testar, tratar quem vive com HIV, que com carga viral indetectável não transmite pelo sexo, e usar PrEP e PEP quando indicado."
   - _tela:_ [classificação em caixas] mandala com cinco fatias: camisinha · teste · tratamento · PrEP · PEP.

**Resumo:** "Hepatite B é pelo sangue, não pelo ar" · "DIP: gonorreia e clamídia que sobem" · "Mão-pé-boca é vírus".

**Questões-alvo:** 23566969-9683-594d-ba2f-c97bd30950e7 · 2c1c84b6-3d2a-598b-a58a-935fb50fb1f5 · eb481bdf-9948-585c-8820-4ad3e034a10f · 3aafedb1-0359-5fb0-8211-d969ac0400ae · 8b7d5eed-4783-5956-899d-bf257c306d11 · d3e533fe-c22e-57f3-8dc0-a19aca29c435

> Fonte: Anvisa, *Serviços odontológicos: prevenção e controle de riscos*, 2006; MS, PCDT IST, 2022, e prevenção combinada do HIV (gov.br/aids); MS, nota sobre doença mão-pé-boca (gov.br/saude).

---

## VA-1337 · Pontos que mais caem: pulmão, ossos e pele no trabalho
`pontos-saude-trabalhador-1` · Saúde do trabalhador · 6 questões · fila nº 483
<!-- fila n=483 -->

1. **abertura**
   - "Saúde do trabalhador em cinco pontos: pneumoconioses, LER/DORT e como prevenir, olfato, micoses e candidíase de trabalho."
   - _tela:_ [classificação em caixas] capacete no centro com pulmão, braço, nariz e mão em volta.
2. **pneumoconiose**
   - "Pneumoconiose é o nome do grupo de doenças do pulmão causadas por inalar poeira no trabalho. Silicose, da sílica; asbestose, do amianto; e a do carvão."
   - _tela:_ [classificação em caixas] pulmão com partículas; três rótulos: sílica · amianto · carvão.
3. **dort**
   - "LER/DORT são lesões por uso excessivo dos músculos e tendões sem tempo de recuperação: dor, formigamento, peso, quase sempre nos braços, que aparecem aos poucos."
   - "Prevenir é mexer no trabalho: adequar o posto, alternar tarefas, fazer pausas, rever metas e o jeito de gerenciar. Aliviar dor e relaxar músculo já é tratamento, não prevenção."
   - _tela:_ [tabela comparativa] prevenção (posto, pausas, metas) × tratamento (alívio da dor, alongamento).
4. **olfato**
   - "O olfato pode ser lesado no trabalho por solventes, como benzeno e tolueno, por metais como o cádmio, por poeira de cimento e por radiação ionizante."
   - _tela:_ [classificação em caixas] nariz com quatro fontes de exposição em volta.
5. **micoses**
   - "Micose de pele por dermatófito, a tinha, ataca o que tem queratina: pele, unha e pelo. Pode ser doença do trabalho em quem lida com animais, terra ou umidade. E a candidíase, pelo fungo Candida, pega quem trabalha com as mãos molhadas."
   - _tela:_ [tabela comparativa] dermatófito: pele, unha e pelo × Candida: mãos úmidas, com ícones de luva e balde.

**Resumo:** "Pneumoconiose: poeira inalada" · "Prevenir DORT é mudar o trabalho" · "Mão sempre úmida: candidíase".

**Questões-alvo:** 0aca5c91-b152-5d0b-be1e-3fb725418b7f · 73b448bf-3e28-561e-ad39-9f9092f9c36c · 96e9fe2d-5121-5287-8307-0edbc5c335fd · d114c681-ae42-5d1d-8f8a-dee1f4a49443 · 38521707-482a-5b5b-82ee-b1113fcd4e03 · ec757dd5-3024-5fa9-af22-c8edceb22dab

> Fonte: MS, *Doenças relacionadas ao trabalho: manual de procedimentos para os serviços de saúde*, 2001 (bvsms); Lista de Doenças Relacionadas ao Trabalho, Portaria GM/MS 1.999/2023; MS, *Dor relacionada ao trabalho: LER/DORT*, 2012.

---

## VA-1338 · Pontos que mais caem: síncope, trauma e queimadura
`pontos-urgencia-emergencia-1` · Urgência e emergência · 8 questões · fila nº 484
<!-- fila n=484 -->

1. **abertura**
   - "Urgência em cinco pontos: síncope, Glasgow, a ordem do ABCDE, trauma abdominal e queimadura."
   - _tela:_ [classificação em caixas] ambulância no centro e cinco cartões.
2. **sincope**
   - "Síncope é a perda rápida e passageira da consciência por falta de sangue no cérebro inteiro: hipoperfusão cerebral difusa. A pessoa cai e volta sozinha. E a Escala de Coma de Glasgow mede o nível de consciência."
   - _tela:_ [fluxograma] coração → pouco sangue → cérebro apaga → acorda; ao lado, o cartão "Glasgow = consciência".
3. **abcde**
   - "No trauma, a ordem é ABCDE: primeiro a via aérea, depois respiração, circulação, neurológico e exposição. Glasgow de 8 ou menos indica proteger a via aérea com intubação, antes de qualquer exame."
   - _tela:_ [linha do tempo] letras A-B-C-D-E acendendo em ordem; um "≤ 8" ao lado do A.
4. **abdome**
   - "No trauma abdominal fechado com o paciente instável, com pressão baixa e pulso alto, não se leva para a tomografia. Usam-se exames à beira do leito, como o FAST, repõe-se volume e, se preciso, opera-se. Tomografia é para o paciente estável."
   - "E trauma forte no peito contra o volante, mesmo com tomografia normal, pede monitor e enzimas do coração: pode haver contusão cardíaca."
   - _tela:_ [tabela comparativa] instável: FAST e cirurgia × estável: tomografia.
5. **queimadura**
   - "Na queimadura, a reposição nas primeiras 24 horas é calculada por mililitros vezes peso vezes porcentagem queimada, contando só segundo e terceiro grau. A fórmula clássica de Parkland usa 4. O ATLS passou a usar números menores, 2 no adulto e 3 na criança, ajustando pela urina."
   - "Metade nas primeiras 8 horas desde a queimadura, a outra metade nas 16 seguintes. Criança pequena ainda precisa de soro com glicose para manter o açúcar."
   - _tela:_ [contador] "mL × kg × % SCQ"; relógio 8 h + 16 h; cartões 4 (Parkland) · 2 adulto · 3 criança (ATLS). ⚖️

**Resumo:** "Síncope: falta de sangue no cérebro" · "Glasgow ≤ 8: via aérea primeiro" · "Instável não vai à tomografia".

**Questões-alvo:** 2e5b4ae4-919c-59b8-a923-aafde05b1779 · ba2587b1-4479-538c-9c4b-b24ebbd4a661 · 4363a5b2-518c-5b78-a03b-8cfddedca516 · a7ed07d3-1c34-5531-8095-d63b477e0927 · cf3fe5d2-4ba2-5ace-b8ba-dd72d7717c4e · 8f713c63-c93f-5621-9ef4-a893ec3f598e · 6a62f849-d2a7-59f9-8cdc-74fdb3657fdf · 66ac1ff2-0a7d-5be2-ab9c-1b2dfdfeb2f2

> Fonte: ATLS, 10ª ed. (2018) e 11ª ed. (2025); MS, *Cartilha para tratamento de emergência das queimaduras*, 2012 (bvsms); protocolos do SAMU 192 (gov.br/saude). ⚖️ Conferir na 11ª edição do ATLS os números da reposição na criança, que a questão cita.

---

## VA-1339 · Pontos que mais caem: Alma-Ata, acolhimento, NASF, Hiperdia e responsabilização
`pontos-atencao-basica-pnab-2` · Atenção Básica (PNAB) · 7 questões · fila nº 485
<!-- fila n=485 -->

1. **abertura**
   - "Atenção básica em seis pontos: Alma-Ata, a estrutura da UBS, acolhimento com equidade, responsabilização sanitária, o NASF e o Hiperdia."
   - _tela:_ [classificação em caixas] UBS com seis janelas acendendo.
2. **alma-ata**
   - "Em 1978, a conferência de Alma-Ata definiu a atenção primária como cuidados essenciais, acessíveis a todos, perto de onde as pessoas vivem, com participação da comunidade. E ela vai além da consulta: inclui saneamento, alimentação e educação. O lema era 'Saúde para todos no ano 2000'."
   - _tela:_ [cartão de lei] "Alma-Ata, 1978" com *essenciais · acessíveis · participação* em destaque.
3. **ubs**
   - "A infraestrutura da UBS é parte do cuidado: ambiente adequado à população do território, acessível, com espaço para acolher, atender e fazer atividades coletivas, pensado para o acesso universal e a humanização."
   - _tela:_ [mapa animado] planta baixa simples de UBS com recepção, consultórios e sala de grupo.
4. **acolhimento**
   - "Acolhimento é escutar e avaliar risco e vulnerabilidade em todo encontro, e é tarefa de toda a equipe. Com equidade: quanto mais vulnerável a população, menos pessoas por equipe, para dar conta do cuidado."
   - _tela:_ [contador] duas equipes: território vulnerável com menos bonequinhos, território menos vulnerável com mais.
5. **responsabilizacao**
   - "Responsabilização sanitária é a equipe responder pela saúde de toda a população do seu território, incluindo quem não procura a unidade, olhando ambiente, água, solo, cultura e condição social."
   - _tela:_ [mapa animado] território inteiro sob um guarda-chuva da equipe, com casas, rio e terreno.
6. **nasf-hiperdia**
   - "O NASF apoiava as equipes com profissionais como assistente social, farmacêutico, psicólogo, veterinário, educador físico e arte-educador. Hoje esse apoio se chama eMulti."
   - "E o Hiperdia é o programa de cadastro e acompanhamento de quem tem hipertensão e diabetes: hiper de hipertensão, dia de diabetes."
   - _tela:_ [cartão de lei] "HIPER + DIA" com um manguito e um glicosímetro; ao lado, a roda de profissionais do apoio. ⚖️

**Resumo:** "Alma-Ata: cuidados essenciais e acessíveis" · "Mais vulnerável, menos pessoas por equipe" · "Hiperdia: hipertensão e diabetes".

**Questões-alvo:** 7b0134a7-143c-58b6-8ee8-9c05c169fb56 · 94e8805a-e990-5919-89d0-2c56e56c8d1e · d585c188-9621-55b1-85f7-733140e43c13 · b2a64264-9991-538f-bae5-0ea054a35b4b · b3d4630a-defb-52f4-9877-e28a9ad0e6c1 · ebb9b70e-ceba-5896-aa77-b76a7f5d0023 · f8515143-28a9-598a-9d29-a2ae276cc82d

> Fonte: Declaração de Alma-Ata, 1978 (bvsms); PNAB, Portaria de Consolidação 2/2017, Anexo XXII; Portaria GM/MS 635/2023 (eMulti); Portaria 371/2002 (Hiperdia). ⚖️ Conferir a lista de profissionais da eMulti, que substituiu o NASF.

---

## VA-1340 · Pontos que mais caem: DIP, corrimentos e prevenção do câncer de colo
`pontos-ginecologia-obstetricia-6` · Ginecologia e obstetrícia · 10 questões · fila nº 495
<!-- fila n=495 -->

1. **abertura**
   - "Ginecologia em cinco pontos: DIP e seus critérios, vaginose, candidíase, câncer de colo e o rastreamento."
   - _tela:_ [classificação em caixas] útero no centro com cinco cartões.
2. **dip**
   - "Doença inflamatória pélvica é a infecção que sobe da vagina para útero, trompas e ovários, em geral por gonorreia e clamídia. Os sintomas costumam começar durante ou logo depois da menstruação."
   - "Diagnóstico: três critérios maiores, que são dor no pé da barriga, dor nos anexos e dor ao mexer o colo, mais um menor, como febre ou secreção no colo. Ou um critério elaborado, como abscesso visto na imagem. A paciente com DIU trata sem precisar tirar o dispositivo."
   - _tela:_ [tabela comparativa] três maiores + um menor = DIP; um atalho "critério elaborado" ao lado. ⚖️
3. **vaginose**
   - "Vaginose bacteriana se diagnostica pelos critérios de Amsel, três de quatro: corrimento fino e homogêneo, pH acima de 4,5, teste das aminas positivo, o cheiro de peixe, e células-guia no exame a fresco. Cultura não entra."
   - _tela:_ [contador] quatro caixas; três acendem; uma placa de cultura sai riscada.
4. **candidiase**
   - "Candidíase vulvovaginal: coceira forte, vermelhidão e corrimento branco em grumos, como leite coalhado. A Candida albicans causa a grande maioria. A maioria dos casos não é complicada e responde bem ao tratamento."
   - _tela:_ [cartão de lei] fungo com o rótulo *Candida albicans* e um copo de leite coalhado.
5. **cancer-colo**
   - "O câncer do colo do útero é causado principalmente pelo HPV persistente. Cigarro e imunidade baixa, como no HIV, aumentam o risco. Sangrar depois da relação é sinal de alerta."
   - _tela:_ [classificação em caixas] HPV no centro com setas de reforço: cigarro · HIV.
6. **rastreamento**
   - "O rastreamento é de 25 a 64 anos. No modelo antigo, o preventivo: dois anuais e, se normais, a cada três anos. O SUS está trocando pelo teste de DNA-HPV, a cada cinco anos se negativo; HPV 16 ou 18 positivo leva direto à colposcopia."
   - "Na citologia com lesão de baixo grau, a partir dos 25 anos, repete-se o exame em seis meses."
   - _tela:_ [linha do tempo] 25 → 64 anos com dois trilhos: preventivo (1-1-3-3) × DNA-HPV (5-5-5). ⚖️

**Resumo:** "DIP: 3 maiores + 1 menor" · "Amsel: 3 de 4" · "DNA-HPV: de 5 em 5 anos".

**Questões-alvo:** 02061205-6d19-5270-b2fd-a93121fe8e45 · 10e28c57-35e9-5230-a344-f2369cfa7d65 · ea2fe5c3-0817-5a96-8503-8744467db27c · 115a5169-e9de-56e2-92e4-270273d30de3 · d36e9d24-49b5-5616-929b-0ac40d8f45e7 · e4a55f2f-905b-5ca8-b1df-251931dc05fb · d27ffecc-97ce-59f6-8f57-7df29edca065 · 05476e7c-7a54-5e62-a8e1-db5cde5abaf4 · 578fc5ae-028c-5872-9ee9-96d544103e7b · d5ce04ac-ab7a-5e0c-8fb4-775782ca7f53

> Fonte: MS, PCDT IST, 2022 (DIP, vaginose, candidíase; gov.br/aids); INCA, *Diretrizes brasileiras para o rastreamento do câncer do colo do útero*, 2016; Diretrizes de rastreamento com DNA-HPV, Conitec Relatório 977/2025 e implantação no SUS a partir de agosto de 2025 (gov.br/conitec; agenciagov.ebc.com.br). ⚖️ As duas regras convivem nas provas: o vídeo apresenta as duas como antiga e nova; conferir o algoritmo do HPV positivo não 16/18.

---

## VA-1341 · Pontos que mais caem: redução de fratura, vesícula, realimentação e manobras
`pontos-clinica-cirurgica-6` · Clínica cirúrgica · 6 questões · fila nº 496
<!-- fila n=496 -->

1. **abertura**
   - "Clínica cirúrgica em cinco pontos: redução cruenta e incruenta, a vesícula que se palpa sem dor, síndrome de realimentação, doença diverticular e manobras com nome próprio."
   - _tela:_ [classificação em caixas] osso, vesícula, prato, intestino e mão.
2. **reducao**
   - "Redução é colocar o osso quebrado no lugar. Cruenta é aberta, com corte para expor a fratura. Incruenta é fechada, sem corte, pela manipulação de fora."
   - _tela:_ [tabela comparativa] cruenta: bisturi e incisão × incruenta: mãos de fora alinhando o osso.
3. **courvoisier**
   - "Vesícula palpável e indolor, com icterícia, é o sinal de Courvoisier-Terrier. Faz pensar em tumor perto da ampola, como o da cabeça do pâncreas, que entope a via biliar devagar."
   - _tela:_ [fluxograma] tumor na cabeça do pâncreas → bile parada → vesícula grande e sem dor.
4. **realimentacao**
   - "Síndrome de realimentação acontece quando alguém muito desnutrido volta a comer rápido demais. Fósforo, potássio e magnésio despencam, e falta tiamina, a vitamina B1, o que pode causar a encefalopatia de Wernicke. A prevenção é começar devagar e repor tiamina."
   - _tela:_ [contador] três barras caindo: fósforo · potássio · magnésio; cartão "B1 = tiamina".
5. **diverticular**
   - "A doença diverticular aumenta com a idade. A forma hipertônica, no sigmoide, se liga mais à inflamação, a diverticulite; a forma hipotônica, mais espalhada, se liga mais ao sangramento. Hinchey III, peritonite com pus, é cirurgia, não só antibiótico."
   - _tela:_ [tabela comparativa] hipertônica: inflamação × hipotônica: sangramento.
6. **manobras**
   - "Manobras com nome: Landivar tapa o anel inguinal interno e manda fazer força, para separar hérnia direta de indireta. Taxe é empurrar a hérnia de volta. Pringle aperta o pedículo do fígado para parar sangramento. Epley trata a vertigem posicional. Leopold palpa o bebê na barriga da mãe."
   - _tela:_ [tabela comparativa] cinco nomes com um ícone cada: virilha · hérnia voltando · fígado · ouvido · gestante.

**Resumo:** "Cruenta: aberta" · "Vesícula palpável e indolor: tumor periampular" · "Realimentação: fósforo cai, repor B1".

**Questões-alvo:** 7183de3d-07c8-5381-826e-e50bbf4c2fff · 2032ccf6-eaa1-5e2c-82a4-f79809165d00 · 009e2d8d-bf2b-5d10-9ed8-1342ef2b0209 · 85740b89-a6b2-52a0-9136-ac102ed83458 · dbfc96dc-31b0-5650-8826-69d3a3d78657 · a0ba917d-0940-5362-9453-f322ce5ffce3

> Fonte: Sabiston, *Tratado de cirurgia*; ASPEN, consenso sobre síndrome de realimentação, 2020; diretriz BRASPEN de terapia nutricional.

---

## VA-1342 · Pontos que mais caem: HIV, antibiótico, pneumonia e sífilis latente
`pontos-doencas-transmissiveis-9` · Doenças transmissíveis · 6 questões · fila nº 497
<!-- fila n=497 -->

1. **abertura**
   - "Cinco pontos: tratamento do HIV, o código B24, vírus de encefalite que viajam, pneumonia no idoso diabético, uso racional de antibiótico e sífilis latente."
   - _tela:_ [classificação em caixas] comprimido, código, avião, pulmão e tubo de sangue.
2. **tarv**
   - "Toda pessoa vivendo com HIV tem indicação de terapia antirretroviral, a TARV, independente do estágio da doença e do número de CD4. Tratar cedo protege a pessoa e corta a transmissão."
   - "Na CID-10, a doença pelo HIV vai de B20 a B24; o B24 é a doença pelo HIV não especificada."
   - _tela:_ [cartão de lei] "TARV para todos" e um cartão de código "B20 … B24".
3. **encefalite**
   - "Vários vírus de encefalite que eram de poucas regiões estão se espalhando com as viagens, como o da encefalite japonesa, o do Nilo Ocidental e o chikungunya."
   - _tela:_ [mapa animado] globo com rotas de avião espalhando pontos.
4. **pneumonia**
   - "Na pneumonia comunitária, o pneumococo é o principal agente. Em idoso com diabetes, entram também o Staphylococcus aureus e as bactérias gram-negativas."
   - _tela:_ [classificação em caixas] pulmão com três etiquetas: pneumococo · S. aureus · gram-negativos.
5. **antibiotico**
   - "Uso racional de antibiótico: colher culturas antes da primeira dose, começar amplo quando grave e, em 48 a 72 horas, com o resultado, estreitar o espectro: é o descalonamento."
   - "E se o rim piora, a dose de muitos antibióticos precisa ser ajustada, não mantida."
   - _tela:_ [fluxograma] cultura → antibiótico amplo → 48–72 h → antibiótico dirigido; rim com seta de ajuste.
6. **sifilis**
   - "Na sífilis, o teste treponêmico fica positivo para sempre; o não treponêmico, como o VDRL, mostra atividade e serve para acompanhar a cura."
   - "Sífilis recente, primária, secundária ou latente com menos de um ano: penicilina benzatina 2,4 milhões em dose única. Latente tardia ou de tempo desconhecido: três doses semanais, 7,2 milhões no total."
   - _tela:_ [tabela comparativa] recente: 1 dose × tardia ou desconhecida: 3 doses semanais.

**Resumo:** "TARV para todos" · "Culturas antes, descalonar depois" · "Sífilis tardia: 3 doses de benzatina".

**Questões-alvo:** 3413a5e5-bcd7-57c6-86a4-12917a604f68 · ca5f8837-da60-548b-9657-25a04dce9a66 · db7d1319-b3e6-5066-8984-957b71ac3335 · cb61f2c4-0647-56df-aa90-a38045159ae7 · e09e9af3-4439-5418-843b-02b9f846d5e9 · 000c705d-b7b8-5bf1-83ca-1cdde66d8137

> Fonte: MS, PCDT para manejo da infecção pelo HIV em adultos, 2024, e PCDT IST, 2022 (sífilis; gov.br/aids); CID-10 (DATASUS); Diretrizes brasileiras de pneumonia adquirida na comunidade (SBPT, 2018); Anvisa, uso racional de antimicrobianos.

---

## VA-1343 · Pontos que mais caem: diabetes, pressão e doenças respiratórias na visita do ACS
`pontos-doencas-cronicas-nao-transmissiveis-1` · Doenças crônicas não transmissíveis · 9 questões · fila nº 498
<!-- fila n=498 -->

1. **abertura**
   - "Doenças crônicas em cinco pontos: fatores de risco, tipos de diabetes, o ACS diante do diabetes, pressão alta e as doenças respiratórias crônicas."
   - _tela:_ [classificação em caixas] agente comunitário com prancheta e cinco cartões.
2. **fatores**
   - "Os fatores de risco das doenças crônicas que mais caem: fumo, álcool em excesso, sedentarismo, alimentação não saudável e excesso de peso. Comer bem e se mexer são fatores de proteção."
   - _tela:_ [tabela comparativa] risco (cigarro, copo, sofá, balança) × proteção (prato colorido, tênis).
3. **tipos-dm**
   - "Os tipos de diabetes mais cobrados são três: tipo 1, quando o pâncreas não produz insulina; tipo 2, quando o corpo resiste à insulina; e gestacional, que aparece na gravidez."
   - _tela:_ [classificação em caixas] três caixas: tipo 1 · tipo 2 · gestacional.
4. **acs-diabetes**
   - "Na visita, o agente reforça o tratamento sem interromper insulina, orienta alimentação, atividade e cuidado com os pés e com os insumos, e reconhece sinais de piora: muita sede, muita urina, sonolência e confusão. Aí, encaminha rápido."
   - "E orienta a pessoa com diabetes a andar com identificação do tipo de diabetes e do remédio que usa, porque a crise pode acontecer na rua."
   - _tela:_ [fluxograma] visita → sinais de alerta → UBS; um cartão de identificação no bolso.
5. **has**
   - "Hipertensão arterial sistêmica é a pressão do sangue nas artérias alta de forma contínua. Costuma não dar sintoma, por isso é chamada de silenciosa."
   - _tela:_ [cartão de lei] artéria com setas de pressão nas paredes e um manguito.
6. **respiratorias**
   - "Doenças respiratórias crônicas atingem as vias aéreas de cima e de baixo. As mais comuns: asma, rinite alérgica e DPOC. Os casos leves e moderados são cuidados na atenção primária."
   - "E não confunda: a tuberculose é causada por bactéria, o bacilo de Koch, não por vírus."
   - _tela:_ [classificação em caixas] nariz · brônquio · pulmão com os nomes; um cartão "TB = bactéria" pisca.

**Resumo:** "Comer bem e se mexer protegem" · "Diabetes: tipo 1, tipo 2 e gestacional" · "Asma, rinite e DPOC leves: atenção primária".

**Questões-alvo:** 4e375bef-c142-5db4-8748-b9846652da0e · 74de941c-2bde-58c8-baaa-eaf08496626a · 83055627-8283-5fd4-8609-3a1ba6daeec7 · 0c0541df-1d93-5345-8073-0c09c56ec785 · ad59f97b-a237-5f98-a9ce-7094f5898cb5 · 33278d43-d947-5283-a405-6d324a85505f · e8ced62c-762c-55f2-a235-96cb49a1f321 · 109a8727-fadf-531b-b76e-7e1d95ebd93c · 86518d64-cd5b-56e3-8acd-783759b59824

> Fonte: MS, *Plano de ações estratégicas para o enfrentamento das DCNT 2021–2030* (gov.br/saude); Cadernos de Atenção Básica nº 25 (doenças respiratórias crônicas), 36 (diabetes) e 37 (hipertensão) (bvsms); *Guia prático do ACS*, 2009.

---

## VA-1344 · Pontos que mais caem: psoríase, urticária, tumores e unhas
`pontos-dermatologia-1` · Dermatologia · 7 questões · fila nº 500
<!-- fila n=500 -->

1. **abertura**
   - "Dermatologia em cinco pontos: psoríase, ceratoacantoma, urticária, dermatomiosite e as unhas. E o antisséptico das provas."
   - _tela:_ [classificação em caixas] pele em corte com cinco etiquetas.
2. **psoriase**
   - "Psoríase é inflamação crônica da pele, ligada à imunidade e à genética, e não pega. A forma mais comum são placas vermelhas com escamas prateadas em cotovelos, joelhos e couro cabeludo."
   - "Não é só pele: associa-se a artrite, obesidade e doença do coração. Estresse e infecção pioram. E o fenômeno de Koebner é surgir lesão onde a pele se machucou."
   - _tela:_ [cartão de lei] placa escamosa no cotovelo; um arranhão vira lesão nova, com o rótulo *Koebner*.
3. **ceratoacantoma**
   - "Ceratoacantoma é um nódulo que cresce rápido, em semanas, com uma cratera de queratina no meio, em pele com muito sol. Pode até regredir sozinho, mas parece demais com o carcinoma espinocelular, então a conduta é retirar."
   - _tela:_ [linha do tempo] nódulo crescendo em semanas com a cratera central; selo "retirar e examinar".
4. **urticaria**
   - "Urticária são placas vermelhas que coçam, por liberação de histamina. Aguda dura menos de 6 semanas; crônica, 6 semanas ou mais."
   - _tela:_ [linha do tempo] régua de semanas com a marca 6 separando aguda e crônica.
5. **dermatomiosite**
   - "Dermatomiosite junta fraqueza muscular com sinais na pele: pálpebras arroxeadas, o heliótropo; caroços nos nós dos dedos, as pápulas de Gottron; e manchas com pele fina e cor irregular, a poiquilodermia, no peito e nas costas."
   - _tela:_ [classificação em caixas] rosto, mão e tronco com cada sinal desenhado.
6. **unhas-antisseptico**
   - "Unhas: onicólise é a unha descolando do leito, muitas vezes por trauma. Coiloníquia é a unha em colher, ligada à falta de ferro; em criança pequena pode ser normal e não pede tratamento."
   - "E o permanganato de potássio é usado como antisséptico em banhos e compressas."
   - _tela:_ [tabela comparativa] onicólise: unha soltando × coiloníquia: unha em colher; um frasco roxo ao lado.

**Resumo:** "Psoríase não é contagiosa" · "Urticária crônica: 6 semanas ou mais" · "Unha em colher: pense em ferro".

**Questões-alvo:** 8d2e70fc-0835-5a71-882c-12efaa71f1f5 · 525a8b2a-3da8-5616-964d-67610996fd7d · 447fd10f-1773-5a17-929c-26b745ad60f9 · 528cf9eb-980a-5850-9c87-06a72ef75e74 · 53e6d2a2-17a2-5dc3-a2b0-ec5f48f77390 · 2532f451-eb13-5391-984e-3b20034ee043 · f3d353d3-770d-519a-b1b0-a3cd177d4475

> Fonte: MS, PCDT da Psoríase, 2021 (gov.br/conitec); Sociedade Brasileira de Dermatologia (sbd.org.br); Azulay, *Dermatologia*.

---

## VA-1345 · Pontos que mais caem: choque, engasgo e trauma dental
`pontos-urgencia-emergencia-2` · Urgência e emergência · 7 questões · fila nº 501
<!-- fila n=501 -->

1. **abertura**
   - "Urgência em quatro pontos: tipos de choque, engasgo, síndrome compartimental e trauma nos dentes."
   - _tela:_ [classificação em caixas] coração, garganta, perna e dente.
2. **choque**
   - "Choque é o sangue não chegando aos tecidos. Hipovolêmico: perdeu volume, como na hemorragia. Distributivo: os vasos se abrem demais, como na sepse e na anafilaxia. Cardiogênico: o coração falha como bomba. Obstrutivo: algo trava o caminho, como tamponamento ou embolia."
   - _tela:_ [classificação em caixas] quatro caixas com um ícone: gota · vaso aberto · coração fraco · tampa.
3. **engasgo**
   - "O sinal universal do engasgo são as mãos no pescoço. No adulto consciente, a manobra de Heimlich: atrás da pessoa, punho fechado na barriga, acima do umbigo e abaixo do osso do peito, e compressões para dentro e para cima."
   - _tela:_ [fluxograma] mãos no pescoço → socorrista por trás → punho na barriga → seta para cima.
4. **compartimental**
   - "Síndrome compartimental é a pressão que sobe dentro de um compartimento do músculo, por sangramento ou inchaço, e esmaga vasos e nervos. Dói muito, mais do que o esperado. É urgência."
   - _tela:_ [cartão de lei] perna em corte com o compartimento inchando e o vaso apertado.
5. **trauma-dental**
   - "Trauma no dente, do mais leve ao mais grave. Concussão: dói ao bater, mas não mexe nem sai do lugar. Subluxação: mexe, sem sair do lugar. Intrusão: entrou no osso. Extrusão: saiu parcialmente. Avulsão: saiu inteiro."
   - "Dente permanente que caiu deve ser reimplantado o quanto antes, de preferência em minutos, ou guardado em leite. Dente de leite que caiu não se reimplanta."
   - _tela:_ [pirâmide] degraus de concussão a avulsão; um copo de leite e um ✗ sobre "reimplantar dente de leite".

**Resumo:** "Sepse e anafilaxia: choque distributivo" · "Engasgo: mãos no pescoço" · "Dente de leite não se reimplanta".

**Questões-alvo:** 0f9939e8-91c0-5018-a65c-9ffe77421cb9 · e1bc8beb-740e-59cb-a047-c7a4a03a8f14 · 159ae7f3-094d-53f7-9a2d-bbdbd666ca38 · 49af4492-7f73-574f-b648-92334b6f4d26 · 1f84eb09-63a8-506f-91f4-51fa357e924f · 8a769a21-4afd-522b-a783-a07e7aee7084 · ad899c68-1233-5d49-9710-210062e2a88b

> Fonte: MS, protocolos do SAMU 192, suporte básico de vida (gov.br/saude); International Association of Dental Traumatology, diretrizes 2020; ATLS, 10ª ed.

---

## VA-1346 · Pontos que mais caem: tolerância, vitaminas, remédio no recém-nascido e anafilaxia
`pontos-farmacologia-10` · Farmacologia · 8 questões · fila nº 502
<!-- fila n=502 -->

1. **abertura**
   - "Farmacologia em cinco pontos: tolerância e abstinência, remédio que rouba vitamina, o recém-nascido, a anafilaxia e a pomada de dentição."
   - _tela:_ [classificação em caixas] comprimido, vitamina, bebê, alergia e gengiva.
2. **tolerancia**
   - "Tolerância é precisar de doses cada vez maiores para ter o mesmo efeito. Abstinência é o corpo reagir quando o remédio para ou cai: suor, agitação, coração acelerado, diarreia. Os dois mostram dependência física, comum com opioides."
   - _tela:_ [contador] seringa com dose subindo para o mesmo alívio; depois um gráfico com sintomas quando a dose cai.
3. **vitamina**
   - "Alguns remédios esgotam vitaminas. A isoniazida, da tuberculose, gasta a vitamina B6, a piridoxina, e pode dar formigamento nos pés. Por isso a B6 é dada junto."
   - _tela:_ [fluxograma] isoniazida → B6 cai → nervo formigando; escudo "piridoxina".
4. **neonato**
   - "No recém-nascido, e mais no prematuro, rim e fígado ainda são imaturos. O remédio sai mais devagar, então o intervalo entre as doses aumenta."
   - "Com a gentamicina é assim: mantém-se a dose por quilo, espaça-se o intervalo e acompanha-se o nível no sangue."
   - _tela:_ [linha do tempo] doses de adulto bem próximas × doses do recém-nascido mais espaçadas, com um tubo de dosagem sérica. ⚖️
5. **anafilaxia**
   - "Anafilaxia é a alergia grave mediada por IgE, em quem já foi sensibilizado, por exemplo por remédio, alimento ou picada. Fecha a garganta, derruba a pressão, e o tratamento é adrenalina."
   - _tela:_ [cartão de lei] anticorpo IgE em forma de Y liberando histamina; caneta de adrenalina.
6. **denticao**
   - "Pomada anestésica para a gengiva do bebê na fase dos dentes é perigosa. A benzocaína pode causar metemoglobinemia: o sangue não leva oxigênio direito e a criança fica arroxeada."
   - _tela:_ [cartão de lei] bisnaga com ✗ e um bebê com lábios azulados; mordedor gelado como alternativa.

**Resumo:** "Tolerância: mais dose para o mesmo efeito" · "Isoniazida gasta B6" · "Neonato: intervalo maior".

**Questões-alvo:** 9f90d95f-99a0-5ab2-87cc-f8bc81d72b94 · 3dda3324-b3d9-5b91-877b-92660e33af61 · 4ee38ca6-b28f-5e38-bfc3-0ede0efb0bea · 2c44d375-6bf6-582b-a449-90f6adb61a11 · e89a7c31-5584-52a5-b9b5-9fbed4366be7 · 1fb12cad-cc52-50a9-bb51-8fca5a627d84 · a087cac5-8305-5db8-918d-985851e91bf3 · adf143f9-3217-5327-87ef-a7d3f5af8884

> Fonte: MS, *Manual de recomendações para o controle da tuberculose*, 2019 (piridoxina com isoniazida); Anvisa/FDA, alerta sobre benzocaína em bebês (2018); *Neofax* e SBP para aminoglicosídeos no neonato. ⚖️ Intervalo exato da gentamicina varia com idade gestacional e dias de vida.

---

## VA-1347 · Pontos que mais caem: tecido, ferro, oxigênio e insulina
`pontos-anatomia-fisiologia-6` · Anatomia e fisiologia · 7 questões · fila nº 503
<!-- fila n=503 -->

1. **abertura**
   - "Anatomia e fisiologia básicas em quatro pontos: o tecido que mais se renova, o ferro e o sangue, a hematose e o hormônio que baixa o açúcar."
   - _tela:_ [classificação em caixas] célula, gota de sangue, pulmão e pâncreas.
2. **epitelio**
   - "O tecido epitelial de revestimento, como a pele e o forro do intestino, tem células bem juntinhas e se renova o tempo todo. Já neurônio e músculo esquelético quase não se dividem."
   - _tela:_ [tabela comparativa] epitélio: renova muito (seta circular) × neurônio e músculo: renovam pouco.
3. **ferro**
   - "O ferro é peça da hemoglobina, a proteína das hemácias que carrega o oxigênio. Por isso ele atua na produção das células vermelhas do sangue e na oxigenação dos tecidos. Falta de ferro dá anemia."
   - _tela:_ [fluxograma] ferro → hemoglobina → hemácia → oxigênio chegando ao tecido.
4. **hematose**
   - "Hematose é a troca de gases: o oxigênio entra no sangue e o gás carbônico sai. Ela acontece nos alvéolos do pulmão, as bolsinhas na ponta dos brônquios. O oxigênio, em condições normais, é um gás."
   - _tela:_ [cartão de lei] alvéolo com setas: O₂ entrando no capilar, CO₂ saindo.
5. **insulina**
   - "O hormônio que baixa a glicose no sangue é a insulina, do pâncreas. O glucagon, também do pâncreas, faz o contrário: sobe a glicose."
   - _tela:_ [tabela comparativa] insulina ↓ glicose × glucagon ↑ glicose, como uma gangorra.

**Resumo:** "Epitélio se renova muito" · "Ferro faz hemoglobina" · "Hematose nos alvéolos".

**Questões-alvo:** 32d62fda-14d0-52ce-9209-9018fc4da2ad · da5e7433-524f-5a56-886d-15f28ddbd37d · c5bd46e3-c6c2-55e1-8dd7-c68c319ebc74 · 4d2f3c21-5242-5a4b-b4c1-6849023d7a44 · 2d51c61a-3e16-5497-b545-8412db08ba11 · eedbbd7d-eb68-5e03-8634-2577b09fd041 · d9849b44-2684-56ed-8a38-0abda7eb71f7

> Fonte: Junqueira e Carneiro, *Histologia básica*; Guyton e Hall, *Tratado de fisiologia médica*.

---

## VA-1348 · Pontos que mais caem: classes de remédio e formas farmacêuticas
`pontos-farmacologia-3` · Farmacologia · 8 questões · fila nº 504
<!-- fila n=504 -->

1. **abertura**
   - "Farmacologia em cinco pontos: o sufixo do anti-hipertensivo, a fluoxetina, o clavulanato, os remédios do dia a dia e as formas farmacêuticas."
   - _tela:_ [classificação em caixas] cartela, cápsula, frasco de xarope, pomada e supositório.
2. **pril-sartana**
   - "Pelo nome dá para saber a classe. Terminou em 'pril', como enalapril e captopril: inibidor da enzima conversora, o IECA. Terminou em 'sartana', como losartana: bloqueia o receptor da angiotensina."
   - _tela:_ [tabela comparativa] -PRIL = IECA × -SARTANA = bloqueador do receptor.
3. **fluoxetina-clavulanato**
   - "Fluoxetina é um ISRS: inibidor seletivo da recaptação de serotonina. Deixa mais serotonina na sinapse."
   - "E na amoxicilina com clavulanato, o clavulanato quase não mata bactéria: ele bloqueia a betalactamase, a enzima que a bactéria usa para destruir a amoxicilina."
   - _tela:_ [fluxograma] bactéria lança a enzima tesoura; o clavulanato prende a tesoura e a amoxicilina passa.
4. **dia-a-dia**
   - "Remédios comuns: a sinvastatina baixa o colesterol inibindo a enzima HMG-CoA redutase. O omeprazol não neutraliza o ácido: ele bloqueia a bomba que produz o ácido no estômago. A dipirona é analgésico e antitérmico, não antibiótico."
   - _tela:_ [classificação em caixas] quatro frascos com a função: colesterol · bomba de ácido · dor e febre · pressão.
5. **formas**
   - "Formas farmacêuticas: xarope é líquido, tomado pela boca, medido com o copo dosador ou seringa, nunca com colher de casa. Depois de aberto, a validade costuma ficar menor."
   - "Suspensão se agita antes de usar. Comprimido sublingual se dissolve embaixo da língua, sem engolir. Supositório é para o reto. E o revestimento do comprimido protege o princípio ativo da umidade e da luz."
   - _tela:_ [tabela comparativa] cinco formas com o ícone de uso: copo dosador · frasco sendo agitado · língua · supositório · comprimido com escudo. ⚖️

**Resumo:** "-pril: IECA; -sartana: bloqueia receptor" · "Clavulanato protege a amoxicilina" · "Suspensão: agitar antes".

**Questões-alvo:** b5bd3731-edf3-5f11-b436-4966f5e78890 · 2986e904-adfa-5564-bfcd-8dda14889ddc · ec3ff439-e625-5e4b-a4b9-59ebdac45943 · 66f50179-06b6-5732-88bb-54041ed3a64e · 1a02d4b7-b4df-51ac-8d53-39e3899a4472 · 8e5ca318-8af8-586c-b9e1-c87074055d6f · 3c06b98e-00e1-5609-a502-943d0c8c82c8 · ddf7dad3-647b-5930-8eb1-fd28507291cb

> Fonte: Anvisa, *Vocabulário controlado de formas farmacêuticas*, 2011; RENAME 2024; Formulário Terapêutico Nacional (bvsms). ⚖️ A validade depois de aberto depende do fabricante: falar "costuma ficar menor", sem prazo fixo.

---

## VA-1349 · Pontos que mais caem: glândula, cálcio, ossos, costelas e Alzheimer
`pontos-anatomia-fisiologia-8` · Anatomia e fisiologia · 5 questões · fila nº 512
<!-- fila n=512 -->

1. **abertura**
   - "Cinco pontos de anatomia: o que é a tireoide, cálcio e vitamina D, os acidentes dos ossos, as costelas e o cérebro no Alzheimer."
   - _tela:_ [classificação em caixas] pescoço, leite, osso, caixa torácica e cérebro.
2. **tireoide**
   - "A tireoide é uma glândula: um órgão que produz e libera hormônios. Não confunda com enzima, proteína ou vitamina."
   - _tela:_ [cartão de lei] borboleta no pescoço com o rótulo *glândula* e gotas de hormônio saindo.
3. **calcio**
   - "Para o osso ficar duro, ele precisa de cálcio na alimentação. E para o intestino absorver o cálcio, o corpo precisa de vitamina D."
   - _tela:_ [fluxograma] leite → intestino (porta aberta pela vitamina D) → osso.
4. **acidentes**
   - "Acidentes ósseos são os relevos do osso. Saliências que articulam: cabeça, tróclea e côndilo. Saliências que não articulam: tubérculo, tuberosidade, trocanter. E há depressões e buracos, os forames, por onde passam vasos e nervos."
   - _tela:_ [mapa animado] fêmur com cabeça, trocanter e côndilos marcados.
5. **costelas**
   - "São 12 pares de costelas. Da 1ª à 7ª, verdadeiras: ligam-se direto ao esterno. Da 8ª à 10ª, falsas: ligam-se à cartilagem da costela de cima, por isso vertebrocondrais. 11ª e 12ª, flutuantes: não chegam à frente."
   - _tela:_ [classificação em caixas] caixa torácica com três cores: 1–7 · 8–10 · 11–12.
6. **alzheimer**
   - "No cérebro com Alzheimer aparecem duas marcas: placas de beta-amiloide fora das células, as placas neuríticas, e emaranhados de proteína tau dentro dos neurônios."
   - _tela:_ [tabela comparativa] fora da célula: placa beta-amiloide × dentro: emaranhado de tau.

**Resumo:** "Tireoide é glândula" · "8ª a 10ª: costelas vertebrocondrais" · "Alzheimer: beta-amiloide fora, tau dentro".

**Questões-alvo:** 9ed0b7d8-ac72-5d1b-9e71-cbd3e6fcb18e · 3fd953ea-2677-5e1d-b3bb-2ca6254c7dec · a9b8cb68-20f2-535f-b186-a793c181a3ee · 4e4cb472-b1c4-5a19-a933-0de0c95164ad · a900c7b2-5c38-5376-9395-5898f25a1330

> Fonte: Dangelo e Fattini, *Anatomia humana sistêmica e segmentar*; Guyton e Hall; MS, PCDT da doença de Alzheimer, 2017.

---

## VA-1350 · Pontos que mais caem: fator Rh, sífilis, mudanças da gravidez e parto
`pontos-ginecologia-obstetricia-1` · Ginecologia e obstetrícia · 9 questões · fila nº 514
<!-- fila n=514 -->

1. **abertura**
   - "Obstetrícia em cinco pontos: doença hemolítica pelo fator Rh, sífilis na gestação, mudanças normais do corpo, fases do trabalho de parto e mecanismo do parto."
   - _tela:_ [classificação em caixas] gestante com cinco marcadores.
2. **rh**
   - "Mãe Rh negativo com bebê Rh positivo pode fabricar anticorpos que destroem as hemácias do bebê: é a doença hemolítica perinatal. O Coombs indireto procura esses anticorpos no sangue da mãe; a partir de 1 para 16 investiga-se anemia no feto, pelo Doppler da artéria cerebral média."
   - "Na gestante não sensibilizada, a imunoglobulina anti-D previne. A incompatibilidade ABO costuma ser mais leve que a Rh. E o feto com anemia grave pode receber transfusão ainda no útero."
   - _tela:_ [fluxograma] mãe Rh− → Coombs indireto → negativo: anti-D · ≥ 1:16: Doppler. ⚖️
3. **sifilis**
   - "Sífilis na gestação: testa-se na primeira consulta, no terceiro trimestre e no parto. O tratamento é penicilina benzatina, o único que trata também o bebê. Depois da dose pode vir a reação de Jarisch-Herxheimer: febre e mal-estar passageiros."
   - _tela:_ [linha do tempo] gestação com três testes marcados; frasco de benzatina protegendo mãe e bebê.
4. **fisiologia**
   - "Na gravidez é normal: o volume de sangue e o débito do coração aumentam, o pulso sobe e a resistência dos vasos cai, por isso a pressão baixa no meio da gestação. A respiração fica mais profunda, com mais ar a cada respiração."
   - "A progesterona relaxa o esôfago, e vem a azia. E deitar de barriga para cima pode dar tontura, porque o útero aperta a veia cava."
   - _tela:_ [tabela comparativa] sobe: volume, débito, pulso, ventilação × cai: resistência, pressão.
5. **fases**
   - "O trabalho de parto tem a fase latente, com contrações irregulares e colo abrindo devagar, e a fase ativa, com contrações regulares e dilatação progressiva. A amniotomia, romper a bolsa, pode melhorar as contrações."
   - _tela:_ [linha do tempo] colo de 0 a 10 cm com a faixa latente e a faixa ativa. ⚖️
6. **mecanismo**
   - "O mecanismo do parto, na apresentação de cabeça: insinuação, descida, rotação interna, desprendimento da cabeça, rotação externa e saída dos ombros. Na primípara, a cabeça costuma se insinuar antes do trabalho de parto; na multípara, durante."
   - _tela:_ [fluxograma] bebê descendo pela pelve em seis quadros.

**Resumo:** "Rh negativo: Coombs e anti-D" · "Sífilis: benzatina trata mãe e bebê" · "Gravidez: débito sobe, resistência cai".

**Questões-alvo:** 1a74d816-77f1-5ed9-ae7a-e1757cfd9cbb · 368008d1-98ff-5d00-88b5-fa5064c07ccd · c854f31e-394c-56ae-aea8-a04963e85d8b · 53ff5691-adcc-54da-b0e6-836cfa94a303 · 47a258f4-b4dd-5bac-a33a-bd4fd87d7546 · 127fbd23-38d7-5d63-90d5-f2ede296896b · b0d26b6d-cafd-595b-90fa-b6c535cf8072 · ea9b7ef5-37e0-55f9-9112-ce250c16ed8e · 783a6425-4d4e-5131-86d0-8e63b77bce14

> Fonte: MS, *Gestação de alto risco*, 2022, e *Diretrizes nacionais de assistência ao parto normal*, 2017 (bvsms); PCDT IST, 2022 (sífilis na gestação). ⚖️ Conferir o corte de dilatação da fase ativa adotado na diretriz vigente e o título de Coombs que dispara a investigação.

---

## VA-1351 · Pontos que mais caem: tipos de infarto, insuficiência cardíaca, volvo e vermes com ciclo no pulmão
`pontos-clinica-medica-3` · Clínica médica · 7 questões · fila nº 574
<!-- fila n=574 -->

1. **abertura**
   - "Clínica médica em quatro pontos: os cinco tipos de infarto, a insuficiência cardíaca descompensada, o volvo de sigmoide e os vermes que passam pelo pulmão."
   - _tela:_ [classificação em caixas] coração, pulmão com água, intestino torcido e verme.
2. **infarto**
   - "A definição universal separa o infarto em cinco tipos. Tipo 1: placa de gordura que rompe e forma coágulo na coronária. Tipo 2: falta de oxigênio por desequilíbrio entre oferta e demanda, como na anemia ou na arritmia. Tipo 3: morte súbita antes de dosar marcador. Tipo 4: ligado ao cateterismo com stent. Tipo 5: ligado à cirurgia de ponte."
   - _tela:_ [tabela comparativa] tipos 1 a 5 com um ícone cada: placa rompida · balança · relógio parado · stent · ponte.
3. **ic**
   - "Na insuficiência cardíaca descompensada, falta de ar deitado, inchaço e estertores no pulmão indicam congestão. Paciente quente e úmido, bem perfundido e congesto, recebe diurético na veia, a furosemida."
   - "O betabloqueador que ele já usava, em geral, é mantido; só se suspende em choque ou baixo débito. Remédios como sacubitril-valsartana são pilares do tratamento de longo prazo."
   - _tela:_ [tabela comparativa] quadro 2×2: quente/frio × seco/úmido, com "quente e úmido → diurético" aceso. ⚖️
4. **volvo**
   - "Idoso com barriga muito distendida, dias sem evacuar e, no raio X, uma alça enorme em forma de grão de café: é o volvo de sigmoide, o intestino torcido em volta de si mesmo."
   - _tela:_ [cartão de lei] raio X estilizado com a alça em grão de café.
5. **loss**
   - "Alguns vermes passam pelo pulmão antes de chegar ao intestino: é o ciclo de Loss. Fazem isso Ascaris, os ancilostomídeos e o Strongyloides. O Trichuris não faz."
   - "Na passagem pelo pulmão pode surgir a síndrome de Löffler: tosse seca, chiado, febre baixa, infiltrado que muda de lugar no raio X e eosinófilos altos."
   - _tela:_ [fluxograma] pele ou boca → sangue → pulmão → garganta → intestino; o Trichuris pega um atalho direto.
6. **parasitoses**
   - "Na criança com verme e cansaço, a palidez pode ser anemia por falta de ferro, típica do ancilóstomo. Albendazol em dose única trata lombriga e ancilóstomo. A prevenção é saneamento, água tratada, lavar as mãos e os alimentos e andar calçado."
   - _tela:_ [classificação em caixas] torneira · sabão · sapato · alimento lavado.

**Resumo:** "Infarto tipo 1: placa rompida" · "Quente e úmido: diurético" · "Ciclo de Loss: Ascaris, ancilóstomo e Strongyloides".

**Questões-alvo:** 16cf7915-09d0-5a0d-9115-52e577446d95 · bfab88e1-0262-5a02-8be8-6c2e8463be31 · b2108384-61db-5310-9d03-03d3b5817804 · eb5aada9-8b98-5f65-9ca5-16b874aea4f8 · 6f9471fd-8445-5825-8596-0869e0261d5c · 07acf972-9787-5a8e-ae87-d1152ac83397 · 601c4014-8d2e-5ce8-8540-f48b0e86ead5

> Fonte: Quarta definição universal de infarto do miocárdio (ESC/ACC/AHA/WHF, 2018); Diretriz brasileira de insuficiência cardíaca crônica e aguda (SBC, 2018, atualização 2021); MS, *Doenças infecciosas e parasitárias: guia de bolso*, 2010. ⚖️ Conferir na diretriz vigente quando suspender o betabloqueador na descompensação.

---

## VA-1352 · Pontos que mais caem: Parkinson, alergia a remédio, picadas e dispepsia
`pontos-clinica-medica-5` · Clínica médica · 7 questões · fila nº 575
<!-- fila n=575 -->

1. **abertura**
   - "Clínica médica em quatro pontos: os sinais do parkinsonismo, a alergia a remédios, as picadas de insetos e a dispepsia."
   - _tela:_ [classificação em caixas] mão tremendo, comprimido, abelha e estômago.
2. **parkinsonismo**
   - "O parkinsonismo tem quatro sinais cardinais: tremor em repouso, lentidão dos movimentos, a bradicinesia, rigidez e instabilidade da postura."
   - _tela:_ [classificação em caixas] quatro cartões com bonequinho: mão tremendo parada · passos lentos · braço duro · desequilíbrio.
3. **alergia**
   - "Alergia a remédio vai do leve ao grave. Comuns: manchas na pele, urticária e febre. A mais grave é a anafilaxia. Há também a erupção fixa, que volta sempre no mesmo lugar."
   - "O primeiro passo é suspender o remédio. Depois, conforme o caso: anti-histamínico para coceira, anti-inflamatório para dor nas juntas, corticoide para reação grave e adrenalina para anafilaxia."
   - _tela:_ [pirâmide] degraus do leve ao grave, cada um com o remédio de suporte.
4. **picadas**
   - "Picada de abelha ou vespa dá queimação, dor, vermelhidão e inchaço local, que pode durar uma semana. Alergia de verdade dá urticária, inchaço nos lábios, chiado e pressão baixa."
   - "A formiga-de-fogo dói na hora e, em um dia, forma uma bolinha de pus que não é infecção."
   - _tela:_ [tabela comparativa] reação local × reação alérgica; uma formiga e uma pústula estéril ao lado.
5. **dispepsia**
   - "Dispepsia é dor ou queimação no alto da barriga, ou estufamento depois de comer. Se há sinal de alarme, como perda de peso, dificuldade de engolir, vômitos ou sangramento, faz-se endoscopia."
   - "Sem alarme, testa e trata o H. pylori. Se a dor continua depois de erradicar a bactéria, é dispepsia funcional. Pelos critérios de Roma IV, ela tem dois tipos: dor epigástrica, tratada primeiro com inibidor de bomba de prótons, e desconforto depois de comer. Nos casos que não melhoram, entra antidepressivo tricíclico em dose baixa."
   - _tela:_ [fluxograma] dispepsia → alarme? sim: endoscopia · não: testar H. pylori → persiste: funcional → IBP → tricíclico.

**Resumo:** "Parkinsonismo: tremor de repouso, lentidão, rigidez, instabilidade" · "Anafilaxia: adrenalina" · "Dispepsia com alarme: endoscopia".

**Questões-alvo:** 900d3d4f-e095-55ba-beec-a2293467462e · 8bcfa8de-6782-54a7-b4bc-188f6431501e · be53cd41-d591-5975-a4ef-cf0401dec44c · 997dacd5-64bf-53be-ae1b-e7f87735780f · 0593ceac-a2a4-5a3a-b3c5-6207d83332a2 · adfd4054-3d80-5452-bfb8-bfdaa436e935 · 3818337f-6455-50f1-a0e7-f63cd3158424

> Fonte: Critérios de Roma IV (2016); IV Consenso Brasileiro sobre H. pylori (FBG, 2018); Manual MSD (alergia a fármacos, picadas de himenópteros); MS, PCDT da doença de Parkinson, 2017.

---

## VA-1353 · Pontos que mais caem: demência, taquicardia, diarreia e embolia
`pontos-clinica-medica-8` · Clínica médica · 7 questões · fila nº 576
<!-- fila n=576 -->

1. **abertura**
   - "Clínica médica em cinco pontos: estágio da demência, taquicardia supraventricular, diarreia crônica e aguda, alergia a anti-inflamatório e embolia pulmonar."
   - _tela:_ [classificação em caixas] cérebro, coração acelerado, intestino, comprimido e pulmão.
2. **demencia**
   - "O estágio de uma demência se mede pelo que a pessoa ainda consegue fazer no dia a dia: comer, vestir-se, tomar banho, cuidar do dinheiro. É a avaliação funcional, com escalas. Exame de imagem não diz o estágio."
   - _tela:_ [contador] escada de atividades do dia a dia com degraus se apagando.
3. **tpsv**
   - "Taquicardia supraventricular paroxística: coração rápido e regular que começa e para de repente. Primeiro, manobras vagais, como a de Valsalva. Se não resolver, adenosina na veia, 6 miligramas e, se preciso, 12. O tratamento definitivo é a ablação."
   - _tela:_ [fluxograma] manobra vagal → adenosina 6 → 12 → ablação.
4. **diarreia**
   - "Diarreia crônica com gordura nas fezes e perda de peso na criança: pense em doença celíaca. Pede-se o anticorpo antitransglutaminase IgA junto com a IgA total; a biópsia do duodeno mostra as vilosidades achatadas."
   - "Remédio também causa diarreia: o orlistate, para emagrecer, impede a absorção de gordura."
   - "Na diarreia aguda com desidratação, o primeiro é hidratar: soro oral nos casos leves e moderados, veia nos graves. Exame de fezes só com sinal de alarme, e remédio que trava o intestino não se usa se houver sangue."
   - _tela:_ [tabela comparativa] crônica: celíaca e orlistate × aguda: hidratar primeiro.
5. **aine**
   - "Urticária e inchaço nos lábios logo depois de um anti-inflamatório é reação de hipersensibilidade. O paciente deve evitar os anti-inflamatórios que inibem a COX-1, e o paracetamol em dose baixa ou um inibidor seletivo da COX-2 costumam ser tolerados."
   - _tela:_ [cartão de lei] comprimido com ✗ e duas alternativas com ✓. ⚖️
6. **tep**
   - "Embolia pulmonar: falta de ar súbita, dor ao respirar, às vezes desmaio. O dímero-D serve para quem tem probabilidade baixa ou intermediária; a angiotomografia confirma."
   - "O suporte de oxigênio e de pressão é essencial, mas soro em excesso piora o coração direito. A anticoagulação dura pelo menos três meses."
   - _tela:_ [fluxograma] suspeita → probabilidade → dímero-D ou angio-TC → anticoagular; um alerta "soro com cautela".

**Resumo:** "Estágio da demência: avaliação funcional" · "TPSV: vagal, adenosina, ablação" · "Celíaca: antitransglutaminase IgA".

**Questões-alvo:** 568a8eec-f528-5a11-9d9b-8326eb909b43 · bd8c7db9-fd78-5e7e-9f48-ce892474ef72 · 3d264b2c-96fd-57fc-997e-319a7a9fff9a · 2004f1ab-0315-5f45-84f4-cd8dfd23c362 · ff94a6fb-b3e3-5416-8d90-6af792379487 · 1b3f221b-ed86-5d56-b15e-e67b9c3a6005 · 1b9cd768-1dfc-5570-95de-4c6537a7ff10

> Fonte: MS, PCDT da doença celíaca, 2015; Diretriz brasileira de arritmias (SBC, 2016); MS, manejo da diarreia (cartaz 2023); Diretriz de tromboembolismo venoso (SBPT); ASBAI, hipersensibilidade a AINE. ⚖️ Conferir a recomendação de AINE alternativo na fonte nacional.

---

## VA-1354 · Pontos que mais caem: Parkinson, Alzheimer, sangue e audição no idoso
`pontos-geriatria-1` · Geriatria · 7 questões · fila nº 577
<!-- fila n=577 -->

1. **abertura**
   - "Geriatria em cinco pontos: Parkinson, Alzheimer, mieloma, linfoma de Hodgkin e perda auditiva."
   - _tela:_ [classificação em caixas] idoso em silhueta com cinco ícones.
2. **parkinson**
   - "Parkinson é a segunda doença degenerativa do cérebro mais comum, depois do Alzheimer. Falta dopamina na área que ajuda a coordenar o movimento."
   - "Além do tremor em repouso: rigidez em roda denteada, movimentos lentos, rosto sem expressão, letra pequena, passos curtos e desequilíbrio."
   - _tela:_ [classificação em caixas] braço com engrenagem · rosto parado · letra encolhendo · passos curtos.
3. **alzheimer**
   - "Alzheimer é a perda progressiva da função mental, com beta-amiloide e emaranhados no cérebro. Começa pela memória recente; depois vêm dificuldade de linguagem, de se orientar e de controlar o comportamento. Os testes neuropsicológicos ajudam no diagnóstico."
   - _tela:_ [linha do tempo] memória recente → linguagem → orientação → comportamento.
4. **mieloma**
   - "Mieloma múltiplo é câncer dos plasmócitos da medula. Os sinais lembram a sigla CRAB: cálcio alto, rim afetado, anemia e lesão nos ossos. Ainda não tem cura, e o tratamento busca aliviar e atrasar a doença."
   - _tela:_ [cartão de lei] *C-R-A-B* com um ícone em cada letra.
5. **hodgkin**
   - "Linfoma de Hodgkin: ínguas indolores no pescoço, axila ou virilha, que podem doer depois de beber álcool. E os sintomas B: febre, suor à noite e perda de peso. Coceira e cansaço também aparecem."
   - _tela:_ [classificação em caixas] corpo com linfonodos acesos e três cartões "B".
6. **audicao**
   - "Perda auditiva condutiva: algo impede o som de chegar ao ouvido interno, no canal, no tímpano ou no ouvido médio. Neurossensorial: o problema está no ouvido interno ou no nervo, como a do envelhecimento."
   - "Causas menos comuns: remédios que lesam o ouvido, doenças autoimunes e congênitas, traumas e tumores."
   - _tela:_ [tabela comparativa] orelha em corte: condutiva (externa e média) × neurossensorial (cóclea e nervo).

**Resumo:** "Parkinson: falta de dopamina" · "Mieloma: CRAB" · "Condutiva: o som não chega; neurossensorial: o ouvido interno falha".

**Questões-alvo:** f90a3fbb-bc20-5f42-96b8-95294f4f8d27 · 56b15538-acbf-5aee-b3a0-2ed002187134 · a40d5c34-a714-51ed-9260-09ac4cc75175 · 0aab1501-5969-5db0-a56e-eade72bb4765 · cf8a7a31-f868-5d47-a075-db9024502207 · 686115e5-f128-5c2b-9538-d7bc154ffd95 · bcae6407-174e-5587-a47d-c30c93357ef5

> Fonte: MS, PCDT da doença de Parkinson, 2017, e da doença de Alzheimer, 2017 (gov.br/conitec); INCA, mieloma múltiplo e linfoma de Hodgkin (inca.gov.br); Manual MSD (perda auditiva).

---

## VA-1355 · Pontos que mais caem: infecção urinária na gestante, alto risco e polidrâmnio
`pontos-ginecologia-obstetricia-3` · Ginecologia e obstetrícia · 7 questões · fila nº 578
<!-- fila n=578 -->

1. **abertura**
   - "Cinco pontos: infecção urinária, antibiótico na gestação, coração e gravidez, alto risco, osteoporose e polidrâmnio."
   - _tela:_ [classificação em caixas] bexiga, comprimido, coração, gestante, osso e bolsa d'água.
2. **itu**
   - "Quase toda infecção urinária é a bactéria subindo pela uretra até a bexiga, e a campeã é a E. coli. Cistite é a infecção da bexiga, comum na mulher."
   - "Bacteriúria assintomática é bactéria na urina sem sintoma. Na gestante, ela deve ser tratada."
   - _tela:_ [fluxograma] períneo → uretra → bexiga → rim, com setas subindo.
3. **antibiotico**
   - "Antibióticos de primeira escolha na gestante: cefalexina, amoxicilina, ampicilina e nitrofurantoína, esta evitada perto do parto. Fora da lista: quinolonas, como o ciprofloxacino, aminoglicosídeos e cloranfenicol."
   - _tela:_ [tabela comparativa] ✓ cefalexina · amoxicilina · ampicilina · nitrofurantoína × ✗ ciprofloxacino · gentamicina · cloranfenicol. ⚖️
4. **coracao**
   - "Algumas doenças do coração tornam a gravidez de risco proibitivo, como a insuficiência cardíaca grave, classe funcional III ou IV, e a hipertensão pulmonar. Outras, como a tetralogia de Fallot corrigida, permitem gestar com acompanhamento."
   - _tela:_ [pirâmide] degraus de risco com "IC classe III–IV" no topo vermelho.
5. **alto-risco**
   - "Gestação de alto risco é aquela com risco para a mãe ou o bebê: doença crônica, mais de um feto, complicação em gravidez anterior, ou problema surgido na própria gestação."
   - _tela:_ [classificação em caixas] quatro caixas: doença crônica · gêmeos · gestação anterior · complicação atual.
6. **osteoporose-polidramnio**
   - "Fatores de risco para osteoporose e fratura: sedentarismo, pouco cálcio e vitamina D, fumo, corticoide, diabetes e tudo que leva a queda, como visão ruim e demência."
   - "E polidrâmnio é líquido amniótico demais. Acontece quando o bebê não engole bem o líquido, como na anencefalia e na atresia de esôfago, e também no diabetes. Já a malformação urinária faz o contrário: pouco líquido, o oligoidrâmnio."
   - _tela:_ [tabela comparativa] polidrâmnio: bebê não engole, diabetes × oligoidrâmnio: rim e via urinária.

**Resumo:** "Gestante: cefalexina sim, quinolona não" · "IC classe III–IV contraindica gestação" · "Rim malformado: pouco líquido".

**Questões-alvo:** 24a59cff-02aa-54ac-8f40-3235ec4759cb · 5a988d2d-fba6-5755-bcc3-c04533edc480 · a9496960-29a0-59b0-8955-67fa5bebc8bd · 086d67d0-3d17-5b79-82ed-9d6f113aaaea · 1cbd0416-d34a-59be-ae55-5a0e794f725a · 15c3cd0a-28a4-5feb-bfa4-41af0d9cff47 · 3d0c3fa2-94c9-5d6a-ad2b-c2d0cf911574

> Fonte: MS, *Gestação de alto risco*, 2022 (bvsms); Posicionamento da SBC sobre cardiopatia e gravidez (2020; classificação mWHO); MS, PCDT da osteoporose, 2023. ⚖️ Conferir a lista de antibióticos e o momento de evitar a nitrofurantoína no manual vigente.

---

## VA-1356 · Pontos que mais caem: burnout, riscos ocupacionais, CIF e ergonomia
`pontos-saude-trabalhador-2` · Saúde do trabalhador · 5 questões · fila nº 580
<!-- fila n=580 -->

1. **abertura**
   - "Saúde do trabalhador em cinco pontos: burnout, os tipos de risco, toxicologia, a CIF e as áreas da ergonomia."
   - _tela:_ [classificação em caixas] pessoa com bateria vazia, placas de risco, frasco, roda da CIF e cadeira.
2. **burnout**
   - "Burnout é o esgotamento ligado ao trabalho, por estresse crônico e carga excessiva. Três marcas: exaustão, distanciamento ou cinismo com o trabalho e sensação de não render."
   - _tela:_ [contador] bateria descarregando com três cartões: exaustão · cinismo · baixa realização.
3. **riscos**
   - "Os riscos ocupacionais têm cinco grupos. Físicos: ruído, calor, frio, vibração, radiação e pressão. Químicos: gases, poeiras e líquidos. Biológicos: vírus, bactérias e parasitas. Ergonômicos: postura, repetição, ritmo. E de acidentes: máquina sem proteção, arranjo ruim, desordem."
   - _tela:_ [classificação em caixas] cinco caixas coloridas como num mapa de risco: verde, vermelho, marrom, amarelo e azul.
4. **toxicologia-cif**
   - "Toxicologia é a ciência que estuda os efeitos nocivos das substâncias químicas no corpo, para prevenir, diagnosticar e tratar intoxicações."
   - "E para classificar o que o trabalhador consegue ou não fazer na reabilitação usa-se a CIF, a Classificação Internacional de Funcionalidade, Incapacidade e Saúde."
   - _tela:_ [cartão de lei] frasco com caveira · roda da CIF com corpo, atividade e participação.
5. **ergonomia**
   - "A Associação Internacional de Ergonomia divide a área em três. Física: corpo, medidas, postura, manuseio de cargas e repetição. Cognitiva: a mente no trabalho, carga mental, decisão e atenção. Organizacional: o sistema, as regras, o trabalho em equipe e a cultura da empresa."
   - _tela:_ [tabela comparativa] física (músculo) · cognitiva (cérebro) · organizacional (organograma).

**Resumo:** "Burnout: trabalho em excesso" · "Ruído, calor e vibração: riscos físicos" · "Ergonomia: física, cognitiva e organizacional".

**Questões-alvo:** 3e049d53-d250-5fc6-a49c-9f1a72c8b05f · 9a3fbeec-717e-5233-a8f9-775cf62c5061 · c15257f4-6403-5f8a-8fdc-17a5b8617562 · a1d62880-ee41-5b05-9e98-a7c3c37e3948 · f09cbc41-ddcd-5de0-82c2-ad435ac2b279

> Fonte: OMS, CID-11, QD85 (burnout como fenômeno ocupacional); NR 9 e NR 17 (gov.br/trabalho-e-emprego); OMS, CIF, 2001; IEA, definição de ergonomia (iea.cc).

---

## VA-1357 · Pontos que mais caem: NOB, NOAS, municipalização e intersetorialidade
`pontos-sus-principios-diretrizes-2` · SUS: princípios e diretrizes · 5 questões · fila nº 581
<!-- fila n=581 -->

1. **abertura**
   - "SUS em cinco pontos: municipalização, NOB 96, NOAS e o plano de regionalização, intersetorialidade e o programa Brasil Saudável."
   - _tela:_ [linha do tempo] 1996 → 2001 → 2024 com três documentos.
2. **municipalizacao**
   - "Municipalização é passar a gestão dos serviços de saúde da União e do estado para o município. Cumpre a Constituição e a Lei 8.080, e foi conduzida pelas normas operacionais e depois pelo Pacto de Gestão."
   - _tela:_ [fluxograma] União → estado → município, com uma chave sendo entregue.
3. **nob96**
   - "A NOB 96 redefiniu os papéis de cada esfera de governo, os fluxos de financiamento, o acompanhamento e a avaliação, e os vínculos dos serviços com os usuários, valorizando família e comunidade. Ela criou o Piso da Atenção Básica."
   - _tela:_ [cartão de lei] "NOB-SUS 01/96, Portaria 2.203" com *papéis · financiamento · avaliação · vínculo*.
4. **noas**
   - "A NOAS trouxe o Plano Diretor de Regionalização: o cidadão deve ter, perto de casa, um conjunto mínimo de ações da atenção básica, como pré-natal, saúde da criança, controle de hipertensão, diabetes, tuberculose e hanseníase, e saúde bucal."
   - _tela:_ [mapa animado] região com um raio em volta da casa e os serviços mínimos acendendo.
5. **intersetorialidade**
   - "Intersetorialidade é a relação entre os setores responsáveis pelas condições de vida: saúde, educação, saneamento, assistência, habitação. Sozinha, a saúde não resolve os determinantes da doença."
   - _tela:_ [classificação em caixas] engrenagens se encaixando: saúde · escola · saneamento · assistência.
6. **brasil-saudavel**
   - "E o Decreto 11.908, de 2024, criou o Programa Brasil Saudável, que junta vários ministérios para eliminar doenças ligadas à pobreza, como tuberculose, hanseníase e doença de Chagas."
   - _tela:_ [cartão de lei] "Decreto 11.908/2024 · Brasil Saudável" com os nomes das doenças. ⚖️

**Resumo:** "Municipalização: gestão para o município" · "NOAS: plano diretor de regionalização" · "Intersetorialidade: setores juntos".

**Questões-alvo:** f30014a8-8cec-51c5-9cd1-c73158cacb48 · da4ebce4-9697-5c40-96bf-dd13d42fd9cf · db308969-926b-5097-93a6-8a248b4a845f · b5bf5408-48e2-5910-aadb-2f79648f5fc1 · 1a18b44b-3824-5e15-b49c-2299f73f78c8

> Fonte: NOB-SUS 01/96, Portaria 2.203/1996; NOAS-SUS 01/2002, Portaria 373/2002; Decreto 11.908/2024 (planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d11908.htm). ⚖️ Conferir a lista de doenças-alvo do Brasil Saudável.

---

## VA-1358 · Pontos que mais caem: lavadoras, autoclave e validação da esterilização
`pontos-biosseguranca-central-material-esterilizacao-5` · Biossegurança e central de material e esterilização · 8 questões · fila nº 590
<!-- fila n=590 -->

1. **abertura**
   - "CME e laboratório em quatro pontos: o EPC que protege da inalação, as duas lavadoras, a água e o ar na autoclave e a validação do processo."
   - _tela:_ [classificação em caixas] capela, lavadora, autoclave e prancheta de validação.
2. **epc**
   - "Equipamento de proteção coletiva protege todo mundo no ambiente. Para solvente que evapora, o EPC que evita respirar o vapor é a capela de exaustão, que puxa o ar e renova o ambiente. Chuveiro e lava-olhos são para emergência, depois do acidente."
   - _tela:_ [tabela comparativa] previne inalação: capela × emergência: chuveiro e lava-olhos.
3. **lavadoras**
   - "Duas máquinas de limpeza. A lavadora ultrassônica usa ondas sonoras que formam e estouram microbolhas, a cavitação, e limpa onde a escova não chega. A termodesinfectora lava, desinfeta com calor e seca, de forma automática e rastreável."
   - _tela:_ [tabela comparativa] ultrassônica: microbolhas estourando × termodesinfectora: lava + calor + seca.
4. **autoclave**
   - "Na autoclave, usa-se água destilada: a água da torneira deixa minerais que mancham o instrumental e prejudicam o processo."
   - "E o ar precisa sair todo da câmara. Se sobra ar, o vapor não chega a todos os pontos e a pressão fica irregular: frascos deformam e perdem líquido."
   - _tela:_ [fluxograma] câmara com bolsões de ar → vapor não penetra; depois câmara sem ar → vapor em tudo.
5. **validacao**
   - "Validar a esterilização é provar que o processo funciona sempre. Se uma amostra falha, não se aprova repetindo o ciclo nem se compensa com conservante: revisam-se os parâmetros críticos, como temperatura, tempo e pressão, e testa-se de novo."
   - _tela:_ [cartão de lei] termômetro, relógio e manômetro com um carimbo "revisar parâmetros".

**Resumo:** "Capela de exaustão: EPC contra inalação" · "Ultrassônica: cavitação" · "Autoclave: água destilada e sem ar".

**Questões-alvo:** 9a44e1b9-11da-5726-bc75-b9a6c5fc00d8 · 59968db5-5ec2-55ee-add4-315db8d2ce39 · 282b865d-1964-54d8-92ef-f9e516257d01 · 65db4c3b-419f-5ecf-8c04-5d14daa3b169 · 9a9ae911-6127-57f9-a181-4217f2a81ec2 · c7d9e877-bec2-53c3-8cef-e74a34cc7530 · 76f71e1c-9753-506b-afc4-4cb3f7fa8292 · cff5e4a3-70d9-58c6-bec6-8ae05d97936c

> Fonte: Anvisa RDC 15/2012 (CME); NR 32; SOBECC, *Diretrizes de práticas em enfermagem cirúrgica e processamento de produtos para a saúde*.

---

## VA-1359 · Pontos que mais caem: Cartão SUS, sistemas de informação, RIPSA e APAC
`pontos-sistemas-informacao-sus-1` · Sistemas de informação e e-SUS · 9 questões · fila nº 591
<!-- fila n=591 -->

1. **abertura**
   - "Sistemas de informação em cinco pontos: o Cartão Nacional de Saúde, as siglas dos sistemas, a RIPSA, os relatórios do SIAB e a APAC."
   - _tela:_ [classificação em caixas] cartão SUS, banco de dados, rede, planilha e formulário.
2. **cartao**
   - "O Sistema Cartão Nacional de Saúde, regulamentado pela Portaria 940 de 2011, dá a cada usuário um número único, válido no país inteiro."
   - "Objetivos: identificar e cadastrar o usuário, ligá-lo ao registro eletrônico de saúde, permitir que ele acesse os próprios dados e garantir a segurança da base."
   - _tela:_ [cartão de lei] "Portaria 940/2011" com um cartão e um número único; quatro ✓ de objetivo.
3. **siglas**
   - "Siglas dos sistemas: SIM, mortalidade, alimentado pela declaração de óbito. SINASC, nascidos vivos, pela DNV. SINAN, agravos de notificação. SIAB, atenção básica, hoje substituído pelo SISAB e pelo e-SUS. DPOC não é sistema: é doença."
   - _tela:_ [tabela comparativa] sigla · o que registra · documento de origem.
4. **ripsa**
   - "A RIPSA é a Rede Interagencial de Informações para a Saúde, criada em 1996. Junta instituições para oferecer dados, indicadores e análises que apoiam a gestão do SUS."
   - _tela:_ [mapa animado] vários nós de instituições ligados numa rede, com o rótulo *Interagencial*.
5. **siab**
   - "Nos relatórios A do SIAB, o número diz o nível de agregação, do menor para o maior: A1 é a microárea, A2 a área, A3 o segmento e A4 o município."
   - _tela:_ [pirâmide] quatro degraus: microárea → área → segmento → município, com A1 a A4.
6. **apac**
   - "APAC é a Autorização de Procedimentos Ambulatoriais, usada nos de alta complexidade ou alto custo. Ela identifica o paciente e garante a autorização prévia e o registro do procedimento. Para internação, o documento é a AIH."
   - _tela:_ [tabela comparativa] APAC: ambulatorial de alto custo × AIH: internação.

**Resumo:** "Cartão SUS: número único nacional" · "SIM óbito, SINASC nascimento, SINAN notificação" · "A1 microárea … A4 município".

**Questões-alvo:** 857686f3-7d7b-599c-a3a7-dde2b1401fc7 · 2fea9762-1caf-5dae-933a-300ee3a79562 · d77ea44f-7adb-573b-9f06-993d80dc3f41 · ec1be52a-4c37-56e6-85bf-7e2dffa35e2c · 698a424b-e8af-5b6f-9cff-e390712de2dd · 61f331a5-205f-5b28-9d11-bf8df86689a8 · 9b47b678-192a-530d-a8a3-e5516936a683 · 049b9230-e8c8-5c01-954f-fff29b2996e6 · 241a15af-ab93-567f-aa6f-9eb8e5dd3fce

> Fonte: Portaria GM/MS 940/2011 (bvsms.saude.gov.br/bvs/saudelegis/gm/2011/prt0940_28_04_2011.html); RIPSA, *Indicadores básicos para a saúde no Brasil*, 2008; MS, *SIAB: manual do sistema*, 2003; Manual técnico do SIA/SUS (APAC).

---

## VA-1360 · Pontos que mais caem: uso racional, farmacovigilância e balcão da farmácia
`pontos-assistencia-farmaceutica-sus-4` · Assistência farmacêutica no SUS · 8 questões · fila nº 592
<!-- fila n=592 -->

1. **abertura**
   - "Assistência farmacêutica em cinco pontos: estudo de utilização, farmacovigilância, descalonamento, o estoque e os limites do atendente."
   - _tela:_ [classificação em caixas] gráfico de consumo, ficha de notificação, frasco, prateleira e balcão.
2. **eum**
   - "Estudo de utilização de medicamentos olha como um remédio está sendo prescrito, dispensado e usado na população: quanto e se do jeito certo. Serve para promover o uso racional, como quando o consumo de antibiótico dispara."
   - _tela:_ [contador] gráfico de dispensação de antibiótico subindo com uma lupa em cima.
3. **farmacovigilancia**
   - "Farmacovigilância detecta, avalia, entende e previne eventos adversos de medicamentos. A notificação se faz já na suspeita, sem esperar provar a causa, e é de todos os profissionais, não só da indústria."
   - "Eventos raros aparecem depois que o remédio está no mercado, na fase IV. A subnotificação atrapalha. E, nas bases de notificação, a razão de chances de notificação, o ROR, mede desproporção para achar sinais."
   - _tela:_ [linha do tempo] fases I, II, III e IV; a IV acende com o rótulo "eventos raros".
4. **descalonamento**
   - "Se a cultura mostra que a bactéria é sensível a um antibiótico mais simples, troca-se o de amplo espectro por ele: é o descalonamento. Menos resistência, menos custo, mesma eficácia."
   - _tela:_ [fluxograma] meropeném → cultura → ceftriaxona, com um escudo de resistência menor.
5. **estoque**
   - "No estoque vale o PVPS: primeiro que vence, primeiro que sai. O de validade mais curta vai para a frente da prateleira."
   - _tela:_ [cartão de lei] prateleira com caixas se reorganizando pela data.
6. **balcao**
   - "Antibiótico só se vende com receita, que fica retida. E o atendente não indica remédio: orienta procurar o farmacêutico ou o médico. Na farmacologia, lembre: na veia a biodisponibilidade é total, e farmacocinética é o que o corpo faz com o remédio."
   - _tela:_ [tabela comparativa] atendente ✓ orientar · ✓ exigir receita × ✗ indicar remédio · ✗ vender antibiótico sem receita.

**Resumo:** "Notifica-se na suspeita" · "Descalonar: do amplo para o dirigido" · "PVPS: primeiro que vence, primeiro que sai".

**Questões-alvo:** 5041da84-1b97-5740-ba87-62b9a1ebb61e · 8e3d3e2b-22b7-55ce-aeeb-7fe999184a59 · 69f87ce7-e7d8-52e9-94e6-4a3bb49fbebe · 6d9599db-a73f-5176-8318-c82a20cd44aa · 709f8fc7-4497-5223-b186-f63f0952d66d · 8392b77b-15db-526a-aeeb-bb19a64e85d7 · 0688c047-f46b-5e74-9fa9-8f27c83a2de9 · 87dabc42-530d-54d0-afe3-84b98b6c7d1f

> Fonte: Anvisa RDC 20/2011 (antimicrobianos com receita retida) e RDC 406/2020 (farmacovigilância); Anvisa RDC 44/2009 (boas práticas farmacêuticas); OMS, *The importance of pharmacovigilance*, 2002.

---

## VA-1361 · Pontos que mais caem: classificação dos alimentos, proteína e compostos das hortaliças
`pontos-alimentacao-nutricao-4` · Alimentação e nutrição · 6 questões · fila nº 593
<!-- fila n=593 -->

1. **abertura**
   - "Alimentação em cinco pontos: obesidade infantil, a classificação dos alimentos, onde está a proteína, o que muda a composição e os compostos das hortaliças."
   - _tela:_ [classificação em caixas] prato com cinco fatias.
2. **obesidade**
   - "Obesidade na criança é acúmulo de gordura com várias causas juntas: hábitos alimentares, genética, sedentarismo, família e ambiente. E não é só estética: traz pressão alta, diabetes e sofrimento emocional."
   - _tela:_ [classificação em caixas] criança no centro com cinco setas de causa e três de consequência.
3. **nova**
   - "O Guia Alimentar classifica os alimentos pelo processamento. In natura: folhas, frutas, ovos e leite, como vêm da natureza. Processados: atum em lata, queijo, pão. Ultraprocessados: refrigerante, biscoito recheado, salsicha."
   - _tela:_ [tabela comparativa] três colunas com os alimentos caindo na certa; a dica "base da alimentação = in natura".
4. **proteina**
   - "Proteína está em carne, ovo, leite e feijão. Mel, café, melancia e alface quase não têm."
   - _tela:_ [contador] barras de proteína: carne alta; mel, café, melancia e alface perto do zero.
5. **composicao**
   - "A composição de um alimento muda com o solo, o clima, a variedade e o cultivo: o mineral de uma verdura depende da terra onde cresceu. E o preparo também muda: a vitamina C se perde com o calor."
   - _tela:_ [fluxograma] solo → planta → prato; um termômetro fazendo a vitamina C cair.
6. **brassicas**
   - "Brássicas são a família do repolho: brócolis, couve, couve-flor, repolho, agrião, rabanete, rúcula, nabo e mostarda. Têm compostos que ajudam o corpo a eliminar substâncias que causam câncer."
   - "E os carotenoides dão cor e protegem as células: o betacaroteno da cenoura vira vitamina A, e o licopeno dá o vermelho do tomate."
   - _tela:_ [classificação em caixas] família do repolho reunida; ao lado, cenoura e tomate com os nomes dos pigmentos.

**Resumo:** "In natura: como vem da natureza" · "Carne tem proteína; mel quase nada" · "Brássicas: a família do repolho".

**Questões-alvo:** d88f7aec-d2d3-543b-84b8-885fab3164f6 · 71b18d8b-dc7b-5c30-b78c-c785e9594fb6 · 820092d4-4de5-577f-8f9c-7a8952f8c9a5 · bd40638c-1c6c-5789-b9ae-6cf1c3932f74 · bc25e6de-5ff3-5c44-93f4-f200198d8db6 · e3c1f92c-2bad-51d4-a8b8-44602de2bd9a

> Fonte: MS, *Guia alimentar para a população brasileira*, 2ª ed., 2014 (classificação NOVA); Tabela Brasileira de Composição de Alimentos (TACO/Unicamp); Caderno de Atenção Básica nº 38, *Obesidade*, 2014.

---

## VA-1362 · Pontos que mais caem: janela imunológica, prevenção respiratória e de IST, esquistossomose
`pontos-doencas-transmissiveis-6` · Doenças transmissíveis · 6 questões · fila nº 594
<!-- fila n=594 -->

1. **abertura**
   - "Cinco pontos: janela imunológica, toxoplasmose, infecção endógena, prevenção de doenças respiratórias e de IST, e esquistossomose."
   - _tela:_ [classificação em caixas] relógio, gato, célula, máscara e caramujo.
2. **janela**
   - "Janela imunológica é o tempo que o corpo leva para fabricar anticorpos depois da infecção. Nesse período, o exame que procura anticorpo pode dar negativo mesmo com a pessoa infectada."
   - _tela:_ [linha do tempo] dia da infecção → janela em cinza → anticorpos aparecendo.
3. **toxo-endogena**
   - "A toxoplasmose é uma das zoonoses mais comuns do mundo: pega-se por alimento malcozido, água contaminada e fezes de gato. Na maioria não dá sintoma, mas na gestante pode atingir o bebê."
   - "Infecção endógena é a que vem de dentro, de micróbios do próprio corpo; exógena, de fora."
   - _tela:_ [tabela comparativa] endógena (seta para dentro do corpo) × exógena (seta de fora).
4. **respiratorias**
   - "Para prevenir doenças respiratórias: etiqueta respiratória, cobrindo tosse e espirro com o braço, lavar as mãos, manter a casa ventilada, vacinar e usar EPI quando indicado."
   - _tela:_ [classificação em caixas] cotovelo cobrindo a tosse · mãos · janela aberta · vacina.
5. **ist**
   - "Para as IST: camisinha em todas as relações, vacinas de HPV e hepatite B, de preferência antes do início da vida sexual, testagem e preventivo mesmo sem sintoma, e menos parceiros diminui o risco. HIV não é a única IST: sífilis, gonorreia e hepatites também."
   - _tela:_ [classificação em caixas] camisinha · seringa de vacina · teste rápido · calendário.
6. **esquistossomose**
   - "Esquistossomose mansônica é causada pelo verme Schistosoma mansoni. O caramujo solta larvas, as cercárias, na água doce, e elas entram pela pele."
   - "Logo depois, pode haver coceira na pele, a dermatite cercariana. Semanas depois, a fase aguda pode dar febre, a febre de Katayama. Anos depois, a forma crônica pode aumentar fígado e baço e encher a barriga d'água."
   - _tela:_ [linha do tempo] horas: coceira → semanas: febre → anos: barriga d'água; caramujo e lagoa no começo.

**Resumo:** "Janela: anticorpo ainda não apareceu" · "Vacinas de HPV e hepatite B antes da vida sexual" · "Esquistossomose: caramujo e água doce".

**Questões-alvo:** 3a9dbf84-af55-5247-aa34-a44465096693 · 2a493fdf-6376-5f5f-a149-fe3302f6d688 · f71edc54-9929-5aec-8c34-3c5adeebd8c2 · c664dacd-89e4-5e6d-a6e2-09290d543592 · 103c0abb-8df7-5232-8097-37ec33b9f507 · e79a6ac1-1a59-5b66-b51a-c710038a8ce3

> Fonte: MS, *Guia de vigilância em saúde*, 6ª ed., 2023 (esquistossomose, toxoplasmose); MS, PCDT IST, 2022, e manual técnico para diagnóstico da infecção pelo HIV (janela imunológica; gov.br/aids).

---

## VA-1363 · Pontos que mais caem: tipos de zoonose, vetor e investigação de surto
`pontos-vigilancia-saude-2` · Vigilância em saúde · 7 questões · fila nº 595
<!-- fila n=595 -->

1. **abertura**
   - "Vigilância em cinco pontos: como se classificam as zoonoses, o que é vetor, a identificação do agente em campo, a investigação epidemiológica e o caso-índice."
   - _tela:_ [classificação em caixas] carrapato, mosquito, bandeira, lupa e o número 1.
2. **zoonoses**
   - "Pelo ciclo do agente, as zoonoses têm quatro tipos. Direta: passa só entre vertebrados, como a raiva. Ciclozoonose: precisa de mais de uma espécie de vertebrado, como a tênia. Metazoonose: precisa de um invertebrado, como mosquito, carrapato ou barbeiro. Saprozoonose: depende do ambiente, do solo ou da matéria orgânica."
   - _tela:_ [classificação em caixas] quatro caixas: direta · ciclo · *meta* (inseto) · *sapro* (solo).
3. **vetor**
   - "Vetor é o ser vivo que leva o agente de um hospedeiro a outro. O Aedes aegypti é vetor de dengue, zika e febre amarela urbana."
   - "Em campo, o agente de endemias se identifica com bandeiras e flâmulas, com cores que variam conforme a atividade."
   - _tela:_ [fluxograma] pessoa doente → mosquito → pessoa sadia; uma bandeira colorida na porta. ⚖️
4. **investigacao**
   - "Investigação epidemiológica é trabalho de campo que começa com os casos notificados, confirmados ou só suspeitos. Busca a fonte de infecção, o modo de transmissão e quem está exposto, para propor as medidas de controle."
   - "O primeiro passo é descrever os casos: quando, onde e em quem. Antes de tratar todo mundo ou de falar com a imprensa."
   - _tela:_ [fluxograma] casos → tempo · lugar · pessoa → hipótese → fonte → controle.
5. **toxinfeccao**
   - "Num surto por alimento, a conclusão sai do laboratório: amostras dos alimentos suspeitos, de material dos doentes e, quando cabe, dos manipuladores. Só o relato de sintomas não basta."
   - _tela:_ [classificação em caixas] três tubos: alimento · paciente · manipulador.
6. **caso-indice**
   - "Caso-índice é o primeiro caso detectado num grupo, família ou comunidade. É ele que dispara a investigação e a busca dos contatos, mesmo que não tenha sido o primeiro a adoecer."
   - _tela:_ [mapa animado] rede de contatos acendendo a partir de um ponto marcado "índice".

**Resumo:** "Metazoonose precisa de invertebrado" · "Primeiro passo: tempo, lugar e pessoa" · "Caso-índice dispara a investigação".

**Questões-alvo:** 967ed0b9-2491-5621-9efc-a03410eedf42 · 276e46cd-2cbe-5cab-95f2-6007110e2f90 · 9c685382-c4b3-5ba9-b0dd-3ec05ad61eef · 2b89d870-b725-5117-88b5-d6a40647d47b · f701d564-408f-5cdb-b7a9-8f95fecbc921 · d3c518a5-501f-525b-9503-cfa3e8689566 · f261a800-26e8-56cb-acd7-10169b699c49

> Fonte: MS, *Guia de vigilância em saúde*, 6ª ed., 2023 (investigação epidemiológica de campo); MS, *Manual de vigilância, prevenção e controle de zoonoses*, 2016; MS, *Manual do ACE* (identificação em campo). ⚖️ Conferir a fonte da regra das bandeiras e flâmulas citada nas provas.

---

## VA-1364 · Pontos que mais caem: espectro autista, atenção plena, álcool e personalidade
`pontos-saude-mental-4` · Saúde mental · 5 questões · fila nº 604
<!-- fila n=604 -->

1. **abertura**
   - "Saúde mental em cinco pontos: o espectro autista, mindfulness, baixo rendimento escolar, sinais de abuso de álcool e os domínios da personalidade."
   - _tela:_ [classificação em caixas] cabeça com cinco engrenagens.
2. **tea**
   - "TEA é o Transtorno do Espectro Autista. Espectro porque varia muito de uma pessoa para outra. Afeta comunicação e interação social, traz comportamentos e interesses repetitivos e mexe com a forma de sentir sons, toque e luz."
   - "O diagnóstico separa três níveis, conforme o suporte de que a pessoa precisa."
   - _tela:_ [pirâmide] três degraus: nível 1 · 2 · 3 de suporte, com um arco-íris de espectro ao fundo.
3. **mindfulness**
   - "Mindfulness, ou atenção plena, é treinar o foco na experiência do momento presente, sem julgar. Não é hipnose nem revisitar o passado."
   - _tela:_ [cartão de lei] relógio parado em "agora" com a palavra *presente* em destaque.
4. **escola**
   - "Quando a queixa é baixo rendimento na escola, uma hipótese importante é transtorno de aprendizagem, como dislexia ou discalculia. TDAH e problemas de visão e audição também entram na investigação."
   - _tela:_ [classificação em caixas] caderno no centro com quatro hipóteses em volta.
5. **alcool**
   - "Sinais de uso excessivo de álcool vão além do copo: problemas no trabalho, faltas, brigas e dificuldade de relacionamento, culpa e vontade de beber logo cedo."
   - _tela:_ [classificação em caixas] copo no centro com quatro cartões: trabalho · relações · culpa · manhã.
6. **personalidade**
   - "No modelo de traços do DSM-5, são cinco domínios patológicos: afetividade negativa, distanciamento, antagonismo, desinibição e psicoticismo. Psicoticismo é o de comportamentos e ideias estranhos, excêntricos, fora do que a cultura espera."
   - _tela:_ [tabela comparativa] cinco domínios com uma palavra-chave cada; o último ganha destaque.

**Resumo:** "TEA: três níveis de suporte" · "Mindfulness: foco no presente" · "Psicoticismo: estranho e excêntrico".

**Questões-alvo:** 0abbb3d4-8d11-515e-9836-a4d78c881f13 · cf21b11c-15e7-5e6f-8558-6ed8bc6f561b · 497294cd-ddda-52f6-a330-991dacb8e99f · db95ef00-eb85-5fef-bfb7-586a7a84b690 · b3fe9580-90da-5db7-8b8f-5b5ddc0a4fe1

> Fonte: DSM-5-TR (APA, 2022), TEA e modelo alternativo de transtornos da personalidade; MS, *Linha de cuidado do TEA* (gov.br/saude); Caderno de Atenção Básica nº 34, *Saúde mental*, 2013.

---

## VA-1365 · Pontos que mais caem: vaginose citolítica, batimento fetal, Rede Alyne e pelve
`pontos-saude-mulher-6` · Saúde da mulher · 5 questões · fila nº 605
<!-- fila n=605 -->

1. **abertura**
   - "Saúde da mulher em cinco pontos: vaginose citolítica, batimento do coração do bebê, a Rede Alyne, os estreitos da pelve e as emergências obstétricas."
   - _tela:_ [classificação em caixas] gota, coração pequeno, rede, pelve e sirene.
2. **citolitica**
   - "Vaginose citolítica é o excesso de lactobacilos: o meio fica ácido demais, com pH abaixo de 4,5, e as células se rompem. Dá coceira, ardor e corrimento parecido com leite coalhado, por isso confunde com candidíase."
   - _tela:_ [tabela comparativa] vaginose bacteriana: pH acima de 4,5 × citolítica: pH ácido, muitos lactobacilos.
3. **bcf**
   - "O batimento cardíaco fetal normal fica entre 110 e 160 por minuto. Abaixo é bradicardia; acima, taquicardia."
   - _tela:_ [contador] faixa verde de 110 a 160 num velocímetro.
4. **alyne**
   - "A Rede Alyne, de 2024, reestruturou a antiga Rede Cegonha para dar cuidado integral à gestante e ao bebê e reduzir a mortalidade materna e infantil, com atenção especial às mulheres negras."
   - _tela:_ [cartão de lei] "Rede Alyne · 2024" substituindo o cartão "Rede Cegonha". ⚖️
5. **pelve**
   - "A pelve tem três estreitos. O superior, entre o promontório do sacro e a borda de cima da sínfise. O médio passa pelas espinhas isquiáticas e é o de menor diâmetro. O inferior, entre a borda de baixo da sínfise, os ísquios e o cóccix."
   - _tela:_ [mapa animado] pelve de perfil com os três planos acendendo; o médio em vermelho, "o mais apertado".
6. **emergencias**
   - "Emergências obstétricas: eclâmpsia, descolamento prematuro de placenta, gravidez ectópica rota e ruptura prematura das membranas. Menarca, a primeira menstruação, não é emergência: é marco do desenvolvimento."
   - _tela:_ [classificação em caixas] quatro cartões vermelhos e um verde "menarca".

**Resumo:** "Citolítica: ácido demais" · "BCF normal: 110 a 160" · "Espinhas isquiáticas: plano mais estreito".

**Questões-alvo:** eb698490-ffc3-5ac9-b7a1-3b89ede9fc77 · e3c00c4b-4c2f-537d-8ce9-2036f80d583e · a25926d9-fd1c-5fb4-8b01-19a0e7c4e660 · b9328e70-7ae6-516e-b340-0190df0008da · e96e2e83-117a-5298-ad03-53279042d3c7

> Fonte: Portaria GM/MS 5.350/2024 (Rede Alyne; gov.br/saude); MS, *Atenção ao pré-natal de baixo risco*, Caderno de Atenção Básica nº 32 (BCF); Febrasgo, vaginites; Rezende, *Obstetrícia fundamental*. ⚖️ Conferir o número da portaria da Rede Alyne.

---

## VA-1366 · Pontos que mais caem: ética na farmácia, fisioterapia, TO e radiologia
`pontos-etica-profissional-saude-1` · Ética profissional na saúde · 7 questões · fila nº 606
<!-- fila n=606 -->

1. **abertura**
   - "Ética profissional em quatro pontos: farmácia, fisioterapia, terapia ocupacional e radiologia."
   - _tela:_ [classificação em caixas] quatro crachás de profissão.
2. **farmacia**
   - "Na farmácia, o paciente que quer um remédio de receita sem receita não leva. O caminho ético é acolher, oferecer orientação farmacêutica para entender a necessidade e encaminhar ao médico."
   - "Também é dever: sigilo das informações, controlado guardado fora do alcance do público e descarte seguro de resíduos."
   - _tela:_ [fluxograma] pedido sem receita → escuta → orientação → encaminhamento; ✗ "vender assim mesmo".
3. **fisioterapia**
   - "O Código de Ética da Fisioterapia proíbe negar assistência em urgência e indicar tratamento desnecessário, proibido por lei ou que atente contra a moral ou a saúde. Incentivar a equipe a se qualificar não é proibição: é dever."
   - _tela:_ [tabela comparativa] proibido (✗ negar urgência, ✗ tratamento desnecessário) × dever (✓ incentivar qualificação).
4. **to**
   - "Para o terapeuta ocupacional, o foco é garantir autonomia, dignidade e direitos de quem é atendido, trabalhando em equipe. Interesse econômico ou da instituição não vem na frente."
   - "Quem fiscaliza os dois códigos é o sistema COFFITO, o conselho federal, com os CREFITOs, os conselhos regionais."
   - _tela:_ [pirâmide] COFFITO no topo, CREFITOs embaixo, profissionais na base.
5. **radiologia**
   - "O profissional das técnicas radiológicas deve seguir sempre as normas de proteção contra radiação ionizante, para proteger a si, o paciente e o público."
   - "As áreas da profissão incluem radiologia, radioterapia, medicina nuclear e radiologia industrial. Ultrassonografia não usa radiação ionizante e não é objeto da profissão."
   - _tela:_ [classificação em caixas] símbolo de radiação com quatro áreas; o ultrassom sai da caixa.

**Resumo:** "Sem receita: orientar e encaminhar" · "COFFITO e CREFITOs fiscalizam" · "Ultrassom não é área da radiologia técnica".

**Questões-alvo:** 75f05472-e993-5e4b-88b9-c40561e54f34 · f22a7a99-e3c9-501d-8a46-7bb06eaca271 · cc35f6ae-afa9-5593-b288-286ed9deccd6 · dd22e3b8-ef33-5275-99e4-d9a04231e825 · 97445f89-41e6-5f3d-89f4-67b8e3d9b264 · 1ef5fb6a-a420-5413-826e-6bd291307d1a · e65cf463-1972-5b8e-a52b-4400fcfcf433

> Fonte: Resolução COFFITO 424/2013 (Código de Ética da Fisioterapia) e 425/2013 (Terapia Ocupacional) (coffito.gov.br); Resolução CONTER 15/2011 (Código de Ética dos profissionais das técnicas radiológicas); Resolução CFF 711/2021 (Código de Ética Farmacêutica).

---

## VA-1367 · Pontos que mais caem: CAPS, saúde mental na ESF e De Volta para Casa
`pontos-saude-mental-raps-1` · Saúde mental e RAPS · 7 questões · fila nº 607
<!-- fila n=607 -->

1. **abertura**
   - "Rede de atenção psicossocial em quatro pontos: o que é CAPS, as modalidades, a saúde mental na Saúde da Família e o programa De Volta para Casa."
   - _tela:_ [classificação em caixas] casa aberta, cinco placas de CAPS, UBS e uma mala.
2. **caps**
   - "CAPS é o Centro de Atenção Psicossocial: serviço aberto e comunitário para pessoas com sofrimento psíquico grave e persistente. A Portaria 336, de 2002, definiu as modalidades: CAPS I, II e III, conforme o porte e o horário, CAPS AD, para álcool e drogas, e CAPS infantojuvenil."
   - _tela:_ [tabela comparativa] cinco placas: I · II · III (24 h) · AD · i, com o público de cada uma.
3. **esf**
   - "Na Saúde da Família, a saúde mental busca autonomia, autocuidado e laços com a família e a comunidade. As estratégias incluem promoção, prevenção e reabilitação, apoio matricial dos especialistas às equipes e o cuidado compartilhado."
   - _tela:_ [fluxograma] CAPS e equipe de apoio ↔ equipe da UBS ↔ família, com setas nos dois sentidos.
4. **siglas**
   - "E nas siglas, cuidado: TEA é o Transtorno do Espectro Autista. TOC é o Transtorno Obsessivo-Compulsivo."
   - _tela:_ [cartão de lei] *TEA* = espectro autista · *TOC* = obsessivo-compulsivo.
5. **de-volta**
   - "O Programa De Volta para Casa, da Lei 10.708 de 2003, paga o auxílio-reabilitação psicossocial a quem sai de internação psiquiátrica longa, de dois anos ou mais, para ajudar a viver de novo na comunidade."
   - "O benefício dura um ano e pode ser renovado. A entrada no programa articula as redes de saúde e social do município."
   - _tela:_ [linha do tempo] hospital → casa, com um cartão de benefício "1 ano, renovável". ⚖️

**Resumo:** "CAPS: aberto e comunitário" · "Modalidades: I, II, III, AD e infantojuvenil" · "De Volta para Casa: 1 ano, renovável".

**Questões-alvo:** 6cf32640-2d05-590a-bc4c-6c8b36c62a2c · 76c9afdb-ec0e-563c-a233-a4ad126551b9 · 164a90df-09b9-5814-bf58-8cc56e36216c · 92c2e267-b13f-5010-b1c7-068bc5fdfe63 · 56e875bd-3476-578e-9535-d2716ee9d0c3 · d40ba0bf-1771-506a-93c1-3db43c3bb555 · 0fb1fcd9-d263-5076-9380-667bc31d0d57

> Fonte: Portaria 336/2002 e Portaria 3.088/2011 (RAPS), hoje na Portaria de Consolidação 3/2017; Lei 10.708/2003 (planalto.gov.br/ccivil_03/leis/2003/l10.708.htm); Caderno de Atenção Básica nº 34, 2013. ⚖️ Conferir na Lei 10.708 as regras de suspensão do auxílio.

---

## VA-1368 · Pontos que mais caem: trauma de tórax, bexiga e rim, febre no pós-operatório
`pontos-clinica-cirurgica-1` · Clínica cirúrgica · 6 questões · fila nº 611
<!-- fila n=611 -->

1. **abertura**
   - "Cirurgia em cinco pontos: hérnia diafragmática no trauma, trauma de bexiga, trauma renal, resposta do corpo à cirurgia e febre depois da operação. E o abscesso da apendicite."
   - _tela:_ [classificação em caixas] tórax, bexiga, rim, termômetro e alça intestinal.
2. **diafragma**
   - "No trauma de tórax, se a sonda que deveria estar no estômago aparece no tórax no raio X, o estômago subiu por um rasgo do diafragma: é hérnia diafragmática traumática, mais comum à esquerda."
   - _tela:_ [mapa animado] raio X estilizado com a sonda subindo acima do diafragma.
3. **bexiga-rim**
   - "Trauma de bexiga fora do peritônio, o extraperitoneal, em geral se trata com sonda na bexiga e antibiótico. O intraperitoneal, que vaza urina para a barriga, vai para a cirurgia."
   - "No rim, a maioria é tratada sem operar. Indicações de cirurgia: instabilidade que não melhora, lesão vascular importante e hematoma pulsátil ou crescendo. Hematoma contido não é indicação."
   - _tela:_ [tabela comparativa] bexiga extra: sonda × intra: cirurgia; rim: lista ✓ de cirurgia e ✗ "hematoma contido".
4. **resposta**
   - "Depois de uma cirurgia, o corpo reage com hormônios de estresse: a glicose sobe, não desce. Também são esperados intestino parado por alguns dias, pouca urina, falta de apetite e febre baixa."
   - _tela:_ [contador] setas: glicose ↑ · urina ↓ · intestino parado · temperatura levemente ↑.
5. **febre-pos-op**
   - "Febre pós-operatória tem linha do tempo. Nas primeiras 72 horas: atelectasia, reação à transfusão, flebite e vazamento de alça lesada. Infecção urinária costuma vir depois do terceiro dia; infecção da ferida, mais tarde ainda."
   - _tela:_ [linha do tempo] dias 1 a 7 com as causas pingando em cada faixa.
6. **abscesso**
   - "Apendicite que perfurou há dias pode virar um abscesso na pelve. Coleção bem formada se drena pela pele, guiada por imagem, com antibiótico; a retirada do apêndice pode ficar para depois."
   - _tela:_ [fluxograma] apêndice perfurado → abscesso → agulha guiada por imagem → antibiótico.

**Resumo:** "Sonda no tórax: hérnia diafragmática" · "Bexiga extraperitoneal: sonda e antibiótico" · "Pós-operatório: glicose sobe".

**Questões-alvo:** 77566e4c-6585-5ef6-9404-c80f803caf1b · dac10340-fd5c-5789-8819-6c20c9edf7b0 · 8f121eb3-6501-5d6a-ae77-df72e8bd3444 · 20edb4b0-004e-5989-b874-8a3b4a32cfac · ab289a40-43c5-5455-8d48-0668fbd2f4a1 · 3e4ac735-e5cc-5bbe-b4e1-421a74c8588c

> Fonte: ATLS, 10ª ed.; Sabiston, *Tratado de cirurgia*; diretrizes de trauma urológico da EAU/AUA.

---

## VA-1369 · Pontos que mais caem: invaginação, úlcera perfurada, claudicação e vesícula
`pontos-clinica-cirurgica-3` · Clínica cirúrgica · 6 questões · fila nº 612
<!-- fila n=612 -->

1. **abertura**
   - "Cirurgia em cinco pontos: invaginação na criança, úlcera perfurada, doença arterial da perna, pedra na vesícula e a veia do testículo."
   - _tela:_ [classificação em caixas] bebê, estômago, perna, vesícula e veia.
2. **invaginacao**
   - "Invaginação intestinal é um pedaço do intestino entrando no outro, como um telescópio. Típica de bebês, muitas vezes depois de uma virose: cólica que vem e vai, com a criança tranquila entre as crises, fezes em geleia de morango e massa em forma de salsicha."
   - "O tratamento inicial é a redução com líquido ou ar, guiada por ultrassom ou raio X. Cirurgia se falhar ou houver perfuração."
   - _tela:_ [fluxograma] alça entrando na outra → enema guiado por imagem → alça volta ao lugar.
3. **ulcera**
   - "Dor súbita e fortíssima, barriga dura como tábua, em quem usa anti-inflamatório ou fuma: úlcera perfurada. Estabiliza, confirma ar livre no raio X e opera."
   - _tela:_ [cartão de lei] abdome com rigidez e uma bolha de ar sob o diafragma.
4. **fontaine**
   - "Na doença arterial periférica, a classificação de Fontaine: I, sem sintoma. II, claudicação, dor na panturrilha ao andar que passa ao parar. III, dor em repouso. IV, úlcera ou gangrena."
   - "Na classe II, o tratamento é clínico: parar de fumar, caminhar com orientação e remédios. Não confunda com varizes."
   - _tela:_ [pirâmide] quatro degraus de Fontaine, com uma perna caminhando no degrau II.
5. **vesicula**
   - "Cólica biliar é dor do lado direito de cima depois de comida gordurosa, que passa em algumas horas. Se dura mais, com febre e dor à palpação, é colecistite. O melhor exame para ver pedra na vesícula é o ultrassom."
   - _tela:_ [tabela comparativa] cólica biliar: horas × colecistite: dor contínua + febre; ícone de ultrassom.
6. **gonadal**
   - "Anatomia que cai: a veia do testículo esquerdo desemboca na veia renal esquerda; a do direito, direto na veia cava. Por isso a varicocele é mais comum do lado esquerdo."
   - _tela:_ [mapa animado] duas veias subindo: esquerda para o rim, direita para a cava.

**Resumo:** "Geleia de morango: invaginação" · "Fontaine II: claudicação, tratamento clínico" · "Veia gonadal esquerda: na renal".

**Questões-alvo:** c8ac9151-590e-5824-a204-a0a2c63fb267 · 9e8cc289-2b58-5766-96ee-83e5d8da8e18 · 2771d562-4550-5985-ad21-56cf275ec215 · bc81f61a-da3c-5c9d-af27-fddd3bf3ecda · 12d933ac-608a-54ae-b078-2d8b31c6c05c · 8efeef0b-311a-585c-b2a6-fb9134a94b61

> Fonte: Sabiston, *Tratado de cirurgia*; Diretriz de doença arterial periférica (SBACV, 2023); SBP, invaginação intestinal.

---

## VA-1370 · Pontos que mais caem: HIV indetectável, Eaton-Lambert e tratamento da hipertensão
`pontos-clinica-medica-13` · Clínica médica · 6 questões · fila nº 613
<!-- fila n=613 -->

1. **abertura**
   - "Clínica médica em quatro pontos: orientações para quem tem HIV, fraqueza muscular de Eaton-Lambert, hipertensão e seus órgãos e como tratar a pressão alta."
   - _tela:_ [classificação em caixas] laço vermelho, músculo, rim e manguito.
2. **hiv**
   - "Quem vive com HIV começa o tratamento logo, qualquer que seja o CD4. E, com carga viral indetectável de forma sustentada, não transmite o vírus pelo sexo: indetectável é igual a intransmissível."
   - _tela:_ [cartão de lei] "I = I" com *indetectável* e *intransmissível*.
3. **eaton-lambert**
   - "Síndrome de Eaton-Lambert é doença da junção entre nervo e músculo: fraqueza mais nas coxas e quadris, que melhora um pouco com o esforço repetido, com boca seca e intestino preso. Muitas vezes está ligada a câncer de pulmão."
   - "Na miastenia gravis é o contrário: piora com o esforço e costuma pegar os olhos, com pálpebra caída."
   - _tela:_ [tabela comparativa] Eaton-Lambert: melhora com esforço × miastenia: piora com esforço.
4. **orgaos**
   - "A hipertensão é a principal causa evitável de morte precoce. Ela lesa coração, cérebro, olhos, artérias e rins; o rim lesado, por sua vez, sobe ainda mais a pressão. A hipertensão sem causa conhecida é a primária."
   - _tela:_ [classificação em caixas] coração · cérebro · olho · rim, com o rim e a pressão num ciclo.
5. **mev**
   - "O tratamento sempre inclui mudar o estilo de vida: perder peso, dieta DASH, rica em frutas, verduras e laticínios magros e pobre em sal, pelo menos 150 minutos de exercício aeróbico por semana, parar de fumar e reduzir o álcool."
   - _tela:_ [classificação em caixas] balança · prato DASH · tênis · cigarro riscado · copo riscado.
6. **remedios**
   - "Para começar o remédio, as classes preferenciais são quatro: diurético tiazídico, IECA, bloqueador do receptor da angiotensina e bloqueador do canal de cálcio. Vasodilatador direto não é de início."
   - "Na hipertensão resistente, com três remédios em dose boa e boa adesão, o quarto de escolha é a espironolactona."
   - _tela:_ [fluxograma] quatro classes de início → combinação tripla → espironolactona como quarta.

**Resumo:** "Indetectável = intransmissível" · "Eaton-Lambert melhora com esforço" · "Resistente: espironolactona".

**Questões-alvo:** 9f12513b-7042-55be-82cf-75ec8023770f · 36576be6-2acc-5f07-be91-a6b9331ea1fe · 6ef88cd8-d4f3-5963-8cbc-ce552438e478 · 5d128a2c-f900-5eea-819f-f9973404f29a · 3bdb2a52-55e3-5003-bc66-200d1f69ba77 · a6236c72-296f-5e3a-a5e4-e69684bf21e4

> Fonte: MS, PCDT para manejo da infecção pelo HIV em adultos, 2024 (gov.br/aids); Diretriz Brasileira de Hipertensão Arterial 2025; Manual MSD (síndrome de Lambert-Eaton).

---

## VA-1371 · Pontos que mais caem: doença renal crônica, veias, sopros e glomérulos
`pontos-clinica-medica-14` · Clínica médica · 6 questões · fila nº 614
<!-- fila n=614 -->

1. **abertura**
   - "Clínica médica em cinco pontos: como classificar a doença renal crônica, insuficiência venosa, sopros com nome próprio, doenças com nome de quem descreveu e doenças do glomérulo."
   - _tela:_ [classificação em caixas] rim, perna com varizes, coração, cérebro e filtro.
2. **kdigo**
   - "A doença renal crônica é classificada pela KDIGO em duas réguas. A letra G é a filtração: G1 acima de 90, G2 de 60 a 89, G3a de 45 a 59, G3b de 30 a 44, G4 de 15 a 29 e G5 abaixo de 15."
   - "A letra A é a albumina na urina: A1 abaixo de 30, A2 de 30 a 300 e A3 acima de 300 miligramas por grama. O estágio junta as duas, por exemplo G3a-A2."
   - _tela:_ [tabela comparativa] grade KDIGO com G1 a G5 nas linhas e A1 a A3 nas colunas, em verde, amarelo, laranja e vermelho.
3. **venosa**
   - "Na insuficiência venosa crônica, as válvulas das veias da perna falham e o sangue fica parado. O inchaço piora no fim do dia e melhora com as pernas para cima e de manhã. A meia de compressão é a base do tratamento."
   - _tela:_ [mapa animado] válvula da veia abrindo e fechando × válvula frouxa deixando o sangue voltar.
4. **sopros**
   - "Sopros com nome próprio: Austin Flint é o ruflar na ponta do coração causado por um jato de insuficiência aórtica grave. Carey Coombs aparece na febre reumática aguda. Still é o sopro inocente da criança."
   - _tela:_ [cartão de lei] três cartões: *Austin Flint* · *Carey Coombs* · *Still*, cada um com sua causa.
5. **nome-proprio**
   - "Doença de nome próprio que cai: Parkinson, descrita em 1817 como paralisia agitante, com rigidez, lentidão e tremor de repouso."
   - _tela:_ [linha do tempo] 1817, "paralisia agitante" → doença de Parkinson.
6. **glomerulos**
   - "O glomérulo é o filtro do rim. Na síndrome nefrótica ele deixa passar muita proteína: inchaço, albumina baixa e colesterol alto. Na nefrítica, passa sangue: urina escura, pressão alta e inchaço."
   - _tela:_ [tabela comparativa] nefrótica: proteína, edema × nefrítica: sangue, hipertensão.

**Resumo:** "KDIGO: G pela filtração e A pela albumina" · "Austin Flint: insuficiência aórtica" · "Nefrótica: proteína; nefrítica: sangue".

**Questões-alvo:** 572d6521-90ab-5fab-a85d-02e152f7d3af · c457e329-492a-56cf-9085-00de6138ce54 · 409af9e3-4de6-554e-a628-6843567aeabe · 9e24f9df-697f-57b8-a076-5a5f4f2444b8 · 7310ae44-83a6-5e86-800e-d3343d706386 · bc63ba47-3aaf-5df9-8e7f-57e09a4d2e7b

> Fonte: KDIGO 2024 Clinical Practice Guideline for CKD (kdigo.org); Manual MSD (insuficiência venosa crônica, sopros cardíacos, glomerulopatias). ⚖️ Na questão de insuficiência venosa, conferir se o gabarito oficial bate com o texto do Manual MSD.

---

## VA-1372 · Pontos que mais caem: respiração de Kussmaul, mieloma, leucemias, ombro e envelhecimento
`pontos-clinica-medica-19` · Clínica médica · 6 questões · fila nº 615
<!-- fila n=615 -->

1. **abertura**
   - "Clínica médica em cinco pontos: padrões de respiração, mieloma múltiplo, leucemias, ombro doloroso e o que muda no corpo com a idade."
   - _tela:_ [classificação em caixas] pulmão, osso, gota de sangue, ombro e relógio.
2. **respiracao**
   - "Padrões de respiração: Kussmaul é profunda e rápida, típica da acidose metabólica, como na cetoacidose diabética. Cheyne-Stokes alterna respiração crescente, decrescente e pausa, na insuficiência cardíaca. Biot é irregular, com pausas, em lesão do cérebro."
   - _tela:_ [mapa animado] três ondas: Kussmaul grande e regular · Cheyne-Stokes em crescendo-decrescendo · Biot irregular.
3. **mieloma**
   - "Mieloma múltiplo é câncer de plasmócitos na medula, típico perto dos 70 anos. Sinais: dor nos ossos, anemia, cálcio alto e rim prejudicado. Ainda não tem cura, mas o tratamento controla por anos."
   - _tela:_ [classificação em caixas] *CRAB*: cálcio alto · rim · anemia · lesão nos ossos.
4. **leucemias**
   - "Leucemias mieloides vêm das células que formam granulócitos e outras; linfocíticas, dos linfócitos. Nas modernas imunoterapia e terapia-alvo, a vantagem é justamente atingir mais a célula doente e menos a normal."
   - _tela:_ [fluxograma] célula-tronco → ramo mieloide e ramo linfoide, com um alvo na célula doente.
5. **ombro**
   - "O ombro é a articulação de maior mobilidade do corpo, e por isso a mais instável. O tratamento do ombro doloroso começa conservador: repouso relativo, gelo, analgésico, fisioterapia e, se preciso, infiltração. Cirurgia vem quando isso falha ou em ruptura grande em quem precisa do braço."
   - _tela:_ [pirâmide] base: repouso, gelo, remédio · meio: fisioterapia, infiltração · topo: cirurgia.
6. **envelhecimento**
   - "Com a idade, a pele fica mais fina e cicatriza devagar; o pulmão perde elasticidade; o fígado recebe menos sangue e metaboliza remédios mais devagar; a sensibilidade e a noção de posição do corpo diminuem."
   - _tela:_ [classificação em caixas] pele · pulmão · fígado · nervos, cada um com uma seta para baixo.

**Resumo:** "Kussmaul: acidose metabólica" · "Mieloma: cálcio, rim, anemia e osso" · "Ombro: primeiro o conservador".

**Questões-alvo:** fc7dbc6c-ae1b-5a60-89e2-fd61d85df4c6 · 589dfc5f-127b-58fb-8178-ecb4e780f9bb · 8e771d73-3c99-55eb-a9ef-38e2be56e583 · 67757233-9b3d-5223-af40-671c1a5ce7d1 · 5a09dca5-53d0-57c7-a5a0-d75926dcbd5e · 5682f072-c36c-5589-99ca-55213b4882c4

> Fonte: Manual MSD (mieloma múltiplo, leucemias, padrões respiratórios); Sociedade Brasileira de Ortopedia e Traumatologia (ombro doloroso); Freitas e Py, *Tratado de geriatria e gerontologia*.

---

## VA-1373 · Pontos que mais caem: insulinas, diabetes gestacional e doença de Graves
`pontos-endocrinologia-2` · Endocrinologia · 6 questões · fila nº 616
<!-- fila n=616 -->

1. **abertura**
   - "Endocrinologia em cinco pontos: tipos de insulina, como funciona o diabetes, diabetes na gestação, hipoglicemia no exercício e doença de Graves. E as metas de controle."
   - _tela:_ [classificação em caixas] caneta de insulina, pâncreas, gestante, tênis e tireoide.
2. **insulinas**
   - "Insulinas pela duração: ultrarrápidas são lispro, asparte e glulisina. Rápida é a regular. Intermediária é a NPH. Longas são glargina, detemir e degludeca."
   - _tela:_ [linha do tempo] barras de duração: ultrarrápida · regular · NPH · longa.
3. **fisiologia**
   - "A glicose no sangue estimula o pâncreas a liberar insulina, que coloca a glicose dentro das células. No tipo 1 falta insulina; no tipo 2 o corpo resiste a ela e a produção vai caindo."
   - _tela:_ [fluxograma] glicose ↑ → pâncreas → insulina → glicose entra na célula.
4. **gestacional**
   - "No diabetes gestacional, os hormônios da placenta aumentam a resistência à insulina, e o pâncreas não consegue compensar. Há defeito na secreção e na ação da insulina, não tolerância maior."
   - _tela:_ [mapa animado] placenta soltando hormônios que bloqueiam a fechadura da insulina.
5. **exercicio-metas**
   - "Quem usa insulina, ou remédios que forçam o pâncreas, como as sulfonilureias, tem mais risco de hipoglicemia no exercício: medir antes e ter carboidrato à mão."
   - "Metas comuns no adulto: hemoglobina glicada perto de 7, pressão abaixo de 130 por 80 e colesterol bem controlado, com LDL conforme o risco."
   - _tela:_ [contador] glicada ≈ 7% · PA < 130/80 · LDL conforme o risco. ⚖️
6. **graves**
   - "Graves é o hipertireoidismo autoimune: palpitação, perda de peso, calor, tremor, bócio e olhos saltados. O anticorpo TRAb confirma. Trata com metimazol, betabloqueador para os sintomas, iodo radioativo ou cirurgia."
   - "Na gravidez, no primeiro trimestre, o preferido é o propiltiouracil, porque o metimazol pode causar malformação. Depois, troca-se para metimazol."
   - _tela:_ [tabela comparativa] 1º trimestre: propiltiouracil × depois: metimazol.

**Resumo:** "Glulisina: ultrarrápida" · "Insulina: mais hipoglicemia no exercício" · "Graves na gestação: PTU no 1º trimestre".

**Questões-alvo:** 5a510781-f04a-5980-9c85-62174025ae57 · 49da26e6-53ec-5b64-96ad-18e383b5ed3f · 9f51f148-8aff-5301-bdec-e02e2e59e678 · 0d67be44-4077-5353-a285-436673c0d290 · fbf53a8b-a7b9-50c3-acb9-d091938946ad · c1080e2f-cbd3-53b8-8b78-ef4695418980

> Fonte: Diretriz da Sociedade Brasileira de Diabetes 2024 (diretriz.diabetes.org.br); ATA 2016 e SBEM (hipertireoidismo na gestação). ⚖️ A questão de metas cita "colesterol total menor que 200", meta antiga; a diretriz atual usa LDL por categoria de risco.

---

## VA-1374 · Pontos que mais caem: Braxton Hicks, infecção puerperal, prolapso e sangramento
`pontos-ginecologia-obstetricia-7` · Ginecologia e obstetrícia · 6 questões · fila nº 617
<!-- fila n=617 -->

1. **abertura**
   - "Ginecologia e obstetrícia em seis pontos: contrações de treino, infecção depois do parto, prolapso, perda de urina, cólica menstrual e sangramento uterino."
   - _tela:_ [classificação em caixas] barriga, termômetro, bola, gota, raio e calendário.
2. **braxton**
   - "Braxton Hicks são contrações de treino: irregulares, pouco dolorosas, melhoram com repouso e hidratação e não mudam o colo do útero. Não pedem internação; pedem orientação sobre os sinais de trabalho de parto."
   - _tela:_ [tabela comparativa] treino: irregular, some no repouso, colo igual × parto: ritmado, crescente, colo muda.
3. **puerperal**
   - "Febre a partir do segundo dia depois do parto, útero amolecido e doloroso e lóquios com mau cheiro: endometrite. Fator de risco forte é a cesariana. Trata com antibiótico na veia, de largo espectro."
   - _tela:_ [cartão de lei] tríade: febre · útero doloroso · lóquio fétido.
4. **prolapso**
   - "Prolapso é a queda de bexiga, útero ou reto pela vagina, com sensação de bola que piora no fim do dia. Riscos: partos vaginais, fórceps e menopausa. A classificação POP-Q usa o hímen como referência."
   - _tela:_ [mapa animado] perfil da pelve com o hímen como linha zero e os estágios de 0 a IV. ⚖️
5. **iue**
   - "Perder urina ao tossir ou espirrar é incontinência de esforço. O primeiro tratamento é fisioterapia do assoalho pélvico. A cirurgia com sling fica para quando o tratamento conservador não resolve."
   - _tela:_ [fluxograma] tosse → perda de urina → fisioterapia pélvica → falhou? → sling.
6. **dismenorreia-sua**
   - "Cólica menstrual primária começa pouco depois da menarca, vem das prostaglandinas e responde a anti-inflamatório e anticoncepcional. Se não melhora em três a seis meses, suspeite de causa secundária, como endometriose."
   - "No sangramento uterino anormal com ciclos irregulares, pense em falta de ovulação. Para confirmar ovulação, dosa-se a progesterona na segunda metade do ciclo."
   - _tela:_ [linha do tempo] ciclo de 28 dias com a dosagem de progesterona marcada perto do dia 21.

**Resumo:** "Braxton Hicks: orientar, não internar" · "Incontinência de esforço: fisioterapia primeiro" · "Ovulação: progesterona na fase lútea".

**Questões-alvo:** 2ea7ba1a-1867-5f41-b108-b4591470f872 · a8825068-17fb-5dcd-a4a4-33b74c4d8e48 · f52c1183-8054-5630-a386-ebcc31548285 · 1f81428d-6fd9-59c5-803f-777074c80631 · a2faf12a-fe27-57d7-9d96-984ae6879966 · 9ab53003-a813-5ab4-b6a5-0991737e85da

> Fonte: Febrasgo, protocolos de trabalho de parto prematuro, infecção puerperal, prolapso genital e incontinência urinária; Manual MSD (sangramento uterino anormal). ⚖️ Conferir no POP-Q da ICS o critério de estágio citado na questão de prolapso.

---

## VA-1375 · Pontos que mais caem: diagnóstico de gravidez, diabetes gestacional, aborto legal e pré-natal
`pontos-ginecologia-obstetricia-9` · Ginecologia e obstetrícia · 6 questões · fila nº 618
<!-- fila n=618 -->

1. **abertura**
   - "Obstetrícia em seis pontos: sinais de gravidez, diabetes gestacional, planejamento familiar, aborto legal, HIV na gestação e toxoplasmose."
   - _tela:_ [classificação em caixas] teste de gravidez, glicosímetro, calendário, balança da justiça, laço vermelho e gato.
2. **sinais**
   - "Os sinais de gravidez vêm em três níveis. Presunção: o que a mulher sente, como atraso, enjoo e mamas doloridas. Probabilidade: mudanças no útero e o beta-hCG positivo. Certeza: o que prova o feto, como batimentos do coração fetal, movimentos sentidos pelo examinador e o feto no ultrassom."
   - _tela:_ [pirâmide] base: presunção · meio: probabilidade · topo: certeza. ⚖️
3. **dmg**
   - "Diabetes gestacional: no primeiro pré-natal, glicemia de jejum. De 92 a 125 já é diabetes gestacional, sem precisar repetir. Abaixo de 92, faz a curva glicêmica de 75 gramas entre 24 e 28 semanas. Se o pré-natal começar depois de 20 semanas, a curva é feita logo."
   - _tela:_ [fluxograma] jejum ≥ 92 → DMG · < 92 → TOTG 75 g com 24 a 28 semanas.
4. **planejamento**
   - "Planejamento familiar é direito garantido pela Lei 9.263. A vasectomia e a laqueadura são definitivas. Desde 2023 a idade mínima é 21 anos ou dois filhos vivos, sem precisar do consentimento do parceiro, com prazo de 60 dias entre o pedido e a cirurgia."
   - _tela:_ [cartão de lei] Lei 9.263/1996 com a mudança da Lei 14.443/2022: 21 anos ou 2 filhos · 60 dias · sem aval do cônjuge.
5. **aborto**
   - "No Brasil, o aborto é permitido em três situações: risco de vida para a gestante, gravidez resultante de estupro e feto anencéfalo, este último pela decisão do Supremo na ADPF 54."
   - _tela:_ [classificação em caixas] três caixas: risco de vida · estupro · anencefalia (ADPF 54).
6. **hiv-toxo**
   - "Gestante com HIV começa antirretroviral logo, o que reduz muito a transmissão ao bebê. Os testes de HIV e sífilis se repetem no terceiro trimestre e no parto."
   - "Gestante sem anticorpos para toxoplasmose deve evitar carne crua, lavar bem frutas e verduras, ferver o leite e usar luva ao mexer na terra. Não precisa se afastar do gato; basta não limpar a caixa de areia."
   - _tela:_ [classificação em caixas] ✓ carne bem passada · ✓ lavar verduras · ✓ leite fervido · ✗ "abandonar o gato".

**Resumo:** "Certeza: o feto comprovado" · "Jejum ≥ 92: diabetes gestacional" · "Aborto legal: três situações".

**Questões-alvo:** ab32aa6e-f9a6-533b-898f-2533eda3aab0 · 8cd7f5b4-c0a4-5685-bea5-7e42ef10a07e · cd4122d3-624a-5476-abf1-886952d0a053 · cba8aa10-5b23-53ea-9e1e-eec98eaeca33 · 1b3e3e02-9fd1-5f33-b01d-a3d3585b83da · 36c813cf-0b8c-5565-9b82-46c5983b6aef

> Fonte: Rezende, *Obstetrícia fundamental*; OPAS/MS/Febrasgo/SBD, Rastreamento e diagnóstico de DMG no Brasil, 2016; Lei 9.263/1996 alterada pela Lei 14.443/2022 (planalto.gov.br); Código Penal, art. 128; STF, ADPF 54 (2012); MS, PCDT de transmissão vertical de HIV, sífilis e hepatites, 2022. ⚖️ A classificação de Puzos e dos movimentos fetais como sinal de certeza ou de probabilidade varia entre livros.

---

## VA-1376 · Pontos que mais caem: microcefalia, sangue nas fezes, febre sem foco e diarreia na criança
`pontos-pediatria-3` · Pediatria · 6 questões · fila nº 619
<!-- fila n=619 -->

1. **abertura**
   - "Pediatria em cinco pontos: microcefalia, sangramento intestinal, febre sem foco, tipos de diarreia e viroses respiratórias."
   - _tela:_ [classificação em caixas] fita métrica na cabeça, fralda, termômetro, gota e nariz escorrendo.
2. **microcefalia**
   - "Microcefalia é cabeça menor que o esperado para idade e sexo. Causas: genéticas, metabólicas, falta de oxigênio no parto, remédios, álcool e drogas na gestação, desnutrição e infecções como zika, rubéola, citomegalovírus e toxoplasmose."
   - "Pode ser suspeitada já no ultrassom da gestação. O tratamento é de suporte, com estimulação precoce."
   - _tela:_ [classificação em caixas] genética · oxigênio · tóxicos · infecções · nutrição, todas apontando para a cabeça.
3. **hdb**
   - "Sangue nas fezes da criança: causas comuns são divertículo de Meckel, sangramento sem dor; pólipo juvenil; doença inflamatória intestinal; e invaginação, com fezes em geleia de morango."
   - _tela:_ [tabela comparativa] Meckel · pólipo · doença inflamatória · invaginação, com a pista de cada um.
4. **bacteremia**
   - "Bacteremia oculta é bactéria no sangue de criança com febre, bom estado e sem foco. Antes das vacinas conjugadas contra pneumococo e Haemophilus, era bem mais comum; hoje ficou rara."
   - _tela:_ [linha do tempo] antes das vacinas conjugadas: alta · depois: rara.
5. **diarreia**
   - "Diarreia aguda aquosa dura até 14 dias e desidrata. Diarreia com sangue é disenteria. A que passa de 14 dias é persistente e leva à desnutrição."
   - _tela:_ [linha do tempo] dia 0 a 14: aguda · após 14: persistente; gota vermelha = disenteria.
6. **viroses**
   - "Resfriado e gripe são as infecções virais mais comuns das vias aéreas: nariz entupido, coriza, dor de garganta e tosse. Passam por gotículas e mãos, e antibiótico não trata vírus."
   - _tela:_ [cartão de lei] vírus → nariz e garganta; antibiótico riscado.

**Resumo:** "Microcefalia: muitas causas" · "Meckel: sangramento sem dor" · "Diarreia > 14 dias: persistente".

**Questões-alvo:** 55c72159-0b1f-5d30-aea9-cd86f6d751ca · ffb3a4bc-84ab-5b0a-9bf5-bbd821fcfd11 · 9f8527a5-5017-59b7-9e24-08831e67cf4e · 0c6cacfd-3c7e-5087-86bd-725987b77643 · 7437b2c1-f478-5445-83cf-26022e857fdf · e6230dd2-a688-5d94-a243-60a3caf66dd9

> Fonte: Manual MSD (microcefalia, sangramento gastrointestinal em crianças, bacteremia oculta, infecções virais respiratórias); OMS e SBP, guia prático de diarreia aguda.

---

## VA-1377 · Pontos que mais caem: diarreia, apendicite, dor no peito e volvo na criança
`pontos-saude-crianca-3` · Saúde da criança · 6 questões · fila nº 620
<!-- fila n=620 -->

1. **abertura**
   - "Saúde da criança em cinco pontos: diarreia e desidratação, exame da criança com diarreia, diarreia com sangue, apendicite e dor torácica. E o volvo."
   - _tela:_ [classificação em caixas] copo de soro, estetoscópio, gota vermelha, barriga e coração.
2. **diarreia-desidratacao**
   - "Na diarreia aguda, o mais importante é avaliar desidratação: olhos fundos, sede, sinal da prega que volta devagar, choro sem lágrima e enchimento capilar lento. Sem desidratação, plano A em casa; com desidratação, plano B, soro oral na unidade; grave, plano C, soro na veia."
   - _tela:_ [tabela comparativa] Plano A · Plano B · Plano C, com os sinais de cada um.
3. **exame**
   - "No exame da criança, deixe a barriga por último, porque pode doer e assustar. Comece pelo que incomoda menos: sinais vitais, estado geral, crescimento."
   - _tela:_ [fluxograma] sinais vitais → cabeça → extremidades → barriga por último.
4. **disenteria**
   - "Diarreia com sangue, febre alta e dor sugere bactéria invasiva, como Shigella. Mantém a hidratação e avalia antibiótico."
   - _tela:_ [cartão de lei] sangue + febre alta = pensar em bactéria invasiva. ⚖️
5. **apendicite**
   - "Apendicite clássica: dor que começa em volta do umbigo, perde o apetite, vomita e depois a dor migra para o lado direito de baixo. O ultrassom é o primeiro exame na criança."
   - _tela:_ [mapa animado] seta da dor saindo do umbigo e descendo para a fossa ilíaca direita.
6. **dor-toracica-volvo**
   - "Dor no peito em criança quase sempre vem da parede do tórax, de músculo e cartilagem, e raramente do coração. Sinal de alerta: dor no esforço, desmaio ou palpitação."
   - "Já vômito verde em criança é alarme de volvo, a torção do intestino por má rotação: urgência cirúrgica."
   - _tela:_ [classificação em caixas] dor torácica: parede (comum) × coração (raro); vômito verde → urgência.

**Resumo:** "Desidratação: plano A, B ou C" · "Apendicite: dor que migra" · "Vômito verde: pensar em volvo".

**Questões-alvo:** 6b94a331-33b9-583e-aeee-23177f2642fd · 4aa45ed2-26ed-57bf-8207-0a5d3ebfd7e8 · 2ca8a930-2c40-5632-969a-96a3e9368376 · 54d96c1b-dcbb-5721-aee7-487f8c93e851 · f692c717-cba0-53ad-99ae-1545088170b8 · beaded04-c1cf-5186-916f-94c8eea5a545

> Fonte: MS, cartaz Manejo do paciente com diarreia (bvsms.saude.gov.br); SBP, guia prático de diarreia aguda; Manual MSD (diarreia em crianças, dor torácica, má rotação).

---

## VA-1378 · Pontos que mais caem: esquizofrenia, agitação, mania e tabagismo em grupo
`pontos-saude-mental-2` · Saúde mental · 6 questões · fila nº 621
<!-- fila n=621 -->

1. **abertura**
   - "Saúde mental em cinco pontos: o cérebro na esquizofrenia, as teorias da doença, os sintomas, agitação e mania, e o tratamento do fumo em grupo."
   - _tela:_ [classificação em caixas] cérebro, rede de fios, balão de pensamento, seringa e cigarro.
2. **imagem-teoria**
   - "Na ressonância de quem tem esquizofrenia, o achado mais citado é o aumento dos ventrículos laterais, os espaços com líquido no cérebro."
   - "Além do neurodesenvolvimento, a teoria da desconectividade diz que o problema está na comunicação entre as regiões do cérebro, ligando moléculas e neurônios aos sintomas."
   - _tela:_ [mapa animado] cérebro com ventrículos crescendo; depois fios entre regiões piscando e se soltando.
3. **sintomas**
   - "Sintomas da esquizofrenia em dimensões: positivos, como delírio e alucinação; negativos, como apatia e isolamento; de desorganização; cognitivos; e de humor e ansiedade, as alterações no conteúdo emocional."
   - _tela:_ [classificação em caixas] positivos · negativos · desorganização · cognitivos · humor e ansiedade.
4. **agitacao**
   - "Na agitação psicótica, primeiro conversa e ambiente calmo. Se precisar de remédio, um clássico de primeira escolha é o haloperidol, antipsicótico, muitas vezes no músculo."
   - _tela:_ [fluxograma] conversa → ambiente → remédio: antipsicótico.
5. **mania**
   - "Na mania do transtorno bipolar, a combinação de primeira linha junta um antipsicótico atípico, como a quetiapina, com lítio ou ácido valproico."
   - _tela:_ [cartão de lei] *atípico* + *lítio ou valproato*.
6. **tabagismo**
   - "No tratamento do tabagismo em grupo, a psicoeducação é o formato que apresenta a informação por temas, com espaço para perguntas e debate."
   - _tela:_ [mapa animado] roda de cadeiras com um quadro de temas e balões de pergunta.

**Resumo:** "Ressonância: ventrículos aumentados" · "Agitação: antipsicótico" · "Mania: atípico + lítio ou valproato".

**Questões-alvo:** e0923e43-4e91-511c-9203-eac03436899d · 0f7b2a0b-b0e4-5f17-aa1b-1aac5b26147e · f1dc2074-5732-50e1-b723-f246ee0e457d · 9373e3dc-b481-521b-99da-6697b1efbe7b · ef7be812-ece6-519e-89be-69ae56b5ef2e · 454c5207-5a9d-56e9-bf5d-1b61a0541a4a

> Fonte: ABP, Diretrizes de esquizofrenia e transtorno bipolar; CANMAT/ISBD 2018 (mania); Inca, Abordagem e tratamento do fumante — consenso 2001 (inca.gov.br). ⚖️ Conferir o consenso ABP 2023 de agitação psicomotora, que também cita antipsicóticos atípicos e benzodiazepínicos.

---

## VA-1379 · Pontos que mais caem: seio maxilar, vasos do rim, marca-passo do coração, pulso pedioso e pescoço
`pontos-anatomia-fisiologia-9` · Anatomia e fisiologia · 5 questões · fila nº 622
<!-- fila n=622 -->

1. **abertura**
   - "Anatomia em cinco pontos: nomes clássicos, vasos do rim, o marca-passo do coração, onde palpar o pulso do pé e o músculo do pescoço."
   - _tela:_ [classificação em caixas] crânio, rim, coração, pé e pescoço.
2. **highmore**
   - "Antro de Highmore é o nome antigo do seio maxilar, a cavidade de ar dentro do osso da bochecha, logo acima dos dentes de cima."
   - _tela:_ [mapa animado] crânio de frente com os seios paranasais acendendo, o maxilar em destaque.
3. **rins**
   - "As artérias renais saem da aorta logo abaixo da mesentérica superior. A artéria renal direita é mais longa e passa atrás da veia cava. A veia renal esquerda é mais longa, cruza na frente da aorta e recebe a veia adrenal e a gonadal do lado esquerdo."
   - _tela:_ [mapa animado] aorta e cava no centro, com a veia renal esquerda recebendo dois afluentes.
4. **sinoatrial**
   - "O nó sinoatrial, no átrio direito, é o marca-passo natural: dispara sozinho e dita o ritmo do coração. Depois o estímulo passa pelo nó atrioventricular, pelo feixe de His e pelas fibras de Purkinje."
   - _tela:_ [fluxograma] nó sinoatrial → nó AV → feixe de His → Purkinje, com um pulso de luz correndo.
5. **pediosa**
   - "A artéria pediosa se palpa no peito do pé, ao lado do tendão do dedão, sobre a base do primeiro metatarso. A tibial posterior fica atrás do maléolo de dentro do tornozelo."
   - _tela:_ [mapa animado] pé com dois pontos pulsando: dorso do pé e atrás do maléolo medial.
6. **ecm**
   - "O esternocleidomastóideo, contraído de um lado só, inclina a cabeça para o mesmo lado e gira o rosto para o lado oposto. Os dois juntos flexionam o pescoço."
   - _tela:_ [mapa animado] cabeça girando para a esquerda enquanto o músculo da direita acende.

**Resumo:** "Antro de Highmore: seio maxilar" · "Nó sinoatrial: marca-passo" · "Esternocleidomastóideo: gira o rosto para o lado oposto".

**Questões-alvo:** 5672b9c6-558c-5e20-968f-f471fa48509d · 5db82347-8eb2-5423-8bc5-3f1fd65ace2e · b0b6d4de-6683-5e73-8b9f-2cf1ab659df8 · 6b8b4f5f-b85b-50dc-baf4-5934eb1dbc62 · ce7e9e62-2642-5385-94e5-8f8bd969f396

> Fonte: Moore, *Anatomia orientada para a clínica*; Guyton e Hall, *Tratado de fisiologia médica*; Kendall, *Músculos: provas e funções*.

---

## VA-1380 · Pontos que mais caem: tríade epidemiológica, miasmas, fatores da doença, prevenção e envelhecimento
`pontos-processo-saude-doenca-1` · Processo saúde-doença · 5 questões · fila nº 623
<!-- fila n=623 -->

1. **abertura**
   - "Processo saúde-doença em cinco pontos: a tríade epidemiológica, as teorias antigas, fatores intrínsecos e extrínsecos, os níveis de prevenção e o envelhecimento do Brasil."
   - _tela:_ [classificação em caixas] triângulo, nuvem de gás, pessoa e ambiente, escada e pirâmide etária.
2. **triade**
   - "A tríade epidemiológica junta três pontas: o hospedeiro suscetível, o agente que causa a doença e o ambiente. Vetores, como mosquitos e carrapatos, muitas vezes fazem a ponte."
   - _tela:_ [mapa animado] triângulo hospedeiro, agente e ambiente, com um mosquito no meio.
3. **miasmas**
   - "A teoria dos miasmas dizia que a doença vinha de gases da matéria podre. Perdeu força quando se descobriram os micróbios, a teoria microbiana."
   - _tela:_ [linha do tempo] miasmas (ar ruim) → microscópio e germes.
4. **fatores**
   - "Quase toda doença tem muitas causas. Fatores intrínsecos são do próprio indivíduo, como genética, idade e sexo. Extrínsecos vêm de fora: ambiente, micróbios, condições sociais."
   - _tela:_ [tabela comparativa] intrínseco: dentro da pessoa × extrínseco: fora dela.
5. **prevencao**
   - "Prevenção em quatro níveis. Primária: evitar a doença, como vacina e combate ao mosquito. Secundária: achar cedo e tratar. Terciária: reabilitar e reduzir sequelas. Quaternária: proteger o paciente de excesso de exames e tratamentos."
   - _tela:_ [linha do tempo] antes da doença: primária · início: secundária · depois: terciária · excesso médico: quaternária.
6. **envelhecimento**
   - "O Brasil envelhece rápido. As mulheres vivem mais e são maioria entre os idosos, e a diferença cresce com a idade. Entre as principais causas de morte dos idosos estão as doenças do coração e do cérebro."
   - _tela:_ [pirâmide] pirâmide etária alargando no topo, lado feminino maior. ⚖️

**Resumo:** "Hospedeiro, agente e ambiente" · "Miasmas: gases da putrefação" · "Terciária: reabilitação".

**Questões-alvo:** 7ac8f8ae-77da-5515-a62f-ccf23f1794b3 · 295d5d1d-68f1-54a3-807c-95b68bd44236 · 80ef64ac-4d49-5cac-aa5f-bd9a608dc69a · 34ca6efd-5b75-51c2-ab21-0ed73583fdd1 · 7c4adaef-32a6-593c-a3ee-d940aeee1bef

> Fonte: Rouquayrol, *Epidemiologia & saúde*; Leavell e Clark, níveis de prevenção; Jamoulle, prevenção quaternária; IBGE, Censo 2022 (população idosa). ⚖️ Conferir no Datasus as causas de internação de idosos citadas na questão de envelhecimento.
