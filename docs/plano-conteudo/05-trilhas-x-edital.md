# 05. Trilhas × edital de Palmital-PR 2026 (D54)

Data: 08/12/2026. Fonte: Edital de Abertura nº 01/2026, Retificação (formulário de títulos), Anexo I (requisitos e atribuições), Anexo II (conteúdo programático) e Anexo III (autodeclaração), em `dados/editais/palmital-2026/`. Dados da trilha: leitura (só SELECT) da produção em 08/12/2026, reproduzida fora do servidor com as mesmas regras do código.

## 1. O que o edital pede

### O edital pede ou indica matérias?

**Pede matérias, não indica bibliografia.** O Anexo II traz o conteúdo programático: um bloco de comuns por nível (Português, Matemática/Raciocínio Lógico e Conhecimentos Gerais/Atualidades) e um bloco de Conhecimentos Específicos por cargo. Nenhum dos cinco arquivos traz bibliografia, livro ou "referência sugerida". A única menção é o item 19.3: a FAU "não se responsabiliza por quaisquer cursos, textos e apostilas". O Agente de Combate a Endemias é a exceção parcial: o conteúdo cita um documento ("Dengue: Instruções para Pessoal de Combate ao Vetor, Manual de Normas Técnicas, 2001, FUNASA").

### Provas por nível (Tabelas 9.1 a 9.4, itens 10 a 14)

| Nível | Português | Matemática/RL | Gerais/Atualidades | Específicos | Total | Mínimo |
|---|---|---|---|---|---|---|
| Superior (9.1 e 9.2) | 7 × 2,00 = 14 | 7 × 2,00 = 14 | 6 × 2,00 = 12 | 20 × 3,00 = 60 | 40 questões, 100 pts | 50% (10.27) |
| Médio/técnico (9.3) | 5 × 3,50* = 17,5 | 5 × 2,50 = 12,5 | 5 × 2,00 = 10 | 20 × 3,00 = 60 | 35 questões, 100 pts | 50% |
| Fundamental (9.4) | 5 × 4,00 = 20 | 5 × 2,00 = 10 | 5 × 2,00 = 10 | 10 × 6,00 = 60 | 25 questões, 100 pts | 50% |

\* A Tabela 9.3 imprime 3,00, mas o total de 17,50 só fecha com 3,50 (D44).

- **Específicos valem 60% dos pontos em todos os níveis.** O desempate (14.6) é: idade ≥ 60, Específicos, Português, Gerais, idade.
- **Títulos** (classificatória, até 20 pts): todos os cargos de nível superior e o Motorista (12.1).
- **Redação** (eliminatória, 100 pts, 20 a 30 linhas): só Professor Licenciatura Plena (10.28 a 10.41).
- **Prática** (eliminatória, mínimo 50 de 100): Enfermeiro, Enfermeiro 12/36, Técnico de Enfermagem, Motorista e Operador de Máquinas (13).
- Prova objetiva em 21/02/2027 (data provável), 4 horas, 5 alternativas.

### Comuns por nível (Anexo II)

- **Superior e médio:** o mesmo Português e a mesma Matemática (proposições, tabela-verdade, conjuntos, porcentagem, situações-problema, equações e funções, razão e proporção, sequências, análise combinatória, estatística descritiva, áreas e volumes). Gerais: história, cultura, geografia e turismo do município ao nível internacional (o médio sem "internacional") e atualidades.
- **Fundamental:** Português sem coesão, sintaxe do período, crase e pontuação; Matemática só com problemas, conjuntos, porcentagem, sequências e lógica; Gerais só em escala municipal e estadual, mais cultura brasileira.

### Específicos por cargo

A lista de cada cargo, já traduzida em assuntos do banco, está em `packages/shared/src/editais/palmital2026/trilhas.ts` (`TEMAS_ESPECIFICOS_PALMITAL`), com comentários onde o edital é estranho. Pontos que pesam no alinhamento:

- **ACS (301):** o Anexo II repete o texto do Atendente de Farmácia (D44). A trilha põe esse conteúdo primeiro e mantém o do ACS (atribuições, visita domiciliar, territorialização) logo depois, até a FAU corrigir.
- **Pedreiro (408):** sem conteúdo no Anexo II; os temas saem das atribuições do Anexo I.
- **Fonoaudiólogo (110):** o Anexo II cita a Lei 8.112/90 (servidor federal), que não tem tema na área da saúde.
- **Agente de Endemias, Eletricista e Mecânico:** o Anexo II troca o bloco de nível (D44). Vale o nível dos quadros 3.1 a 3.4.
- **Técnico de Controle de Finanças (126) e de Licitação (127):** têm texto próprio, diferente dos outros seis Técnicos de Controle.

## 2. Como a trilha era montada (antes da D54)

- **Unidades:** Português, a unidade específica da área do cargo, Matemática e Gerais, nesta ordem. A intercalação 3 comuns : 5 específicas só decide a ordem das unidades, porque a trilha anda unidade por unidade.
- **Específicos:** com o foco D46, ficam os temas com pelo menos 5 questões de provas da profissão do cargo, na ordem das seções da área. Sem foco, fica a área inteira.
- **Comuns:** iguais para todos os níveis.
- **Simulado:** já segue a distribuição do nível (40, 35 ou 25 questões, com os pesos acima). As específicas vinham das provas da profissão, sem olhar o conteúdo do edital.

## 3. Comparação por cargo

Legenda:
- **Antes:** temas do edital na unidade específica / total de temas da unidade na trilha. "(misturados)": havia temas fora do edital antes de temas do edital.
- **Depois:** temas do edital primeiro, depois os extras (que continuam na trilha, no fim da unidade).
- **Reincluídos:** temas do edital que o foco D46 tirava, porque a profissão tinha menos de 5 questões neles. Voltam com as questões do tema inteiro.
- **Fora da área ou ainda sem questão:** temas do edital que não existem na unidade da área do cargo (estão em outra área ou são autorais ainda não publicadas).
- Comuns: Português, Matemática e Gerais ficam com todos os temas do edital (superior e médio: 14/14, 10/12, 10/10; fundamental: 10/14, 4/12, 4/10). O que o nível não cobra vai para o fim da unidade.

| Cód. | Cargo | Nível | Área | Foco D46 | Específicos antes (do edital/total) | Depois | Temas do edital na área | Reincluídos | Questões nos temas do edital | Fora da área ou ainda sem questão |
|---|---|---|---|---|---|---|---|---|---|---|
| 101 | Agente Sanitário | superior | saude_superior | não | 5/73 (misturados) | 5 do edital + 68 extras | 5/7 | — | 254 | saneamento-basico, meio-ambiente |
| 102 | Assistente Social | superior | social_juridico | sim | 10/11 (misturados) | 13 do edital + 1 extras | 13/13 | loas-e-beneficios, acolhimento-e-convivencia-familiar, sus-lei-8080-8142 | 483 | — |
| 103 | Arquiteto Urbanista | superior | administrativo | sim | 3/4 (misturados) | 10 do edital + 1 extras | 10/13 | desenho-tecnico-e-cad, topografia, acessibilidade-nbr-9050, estatuto-da-cidade, direito-urbanistico-parcelamento-do-solo, estruturas-e-fundacoes, engenharia-civil | 455 | palmital-codigo-obras, palmital-zoneamento-parcelamento, palmital-plano-diretor |
| 104 | Enfermeiro | superior | saude_superior | sim | 16/19 (misturados) | 23 do edital + 3 extras | 23/24 | promocao-da-saude, calculo-de-medicacao, saude-do-trabalhador, alimentacao-e-nutricao, saude-mental, historia-da-saude-publica, etica-profissional-saude | 1142 | visita-domiciliar |
| 105 | Enfermeiro 12/36 | superior | saude_superior | sim | 16/19 (misturados) | 23 do edital + 3 extras | 23/24 | promocao-da-saude, calculo-de-medicacao, saude-do-trabalhador, alimentacao-e-nutricao, saude-mental, historia-da-saude-publica, etica-profissional-saude | 1142 | visita-domiciliar |
| 106 | Engenheiro Agrônomo | superior | administrativo | não | 2/69 (misturados) | 2 do edital + 67 extras | 2/2 | — | 252 | — |
| 107 | Farmacêutico | superior | saude_superior | sim | 9/11 (misturados) | 10 do edital + 2 extras | 10/10 | atencao-basica-pnab | 615 | — |
| 108 | Fiscal de Tributos | superior | administrativo | sim | 3/3 | 4 do edital + 0 extras | 4/5 | direito-constitucional | 370 | palmital-posturas |
| 109 | Fisioterapeuta | superior | saude_superior | sim | 3/3 | 6 do edital + 0 extras | 6/6 | ortopedia-e-reumatologia, neurologia, etica-profissional-saude | 390 | — |
| 110 | Fonoaudiólogo | superior | saude_superior | sim | 5/5 | 5 do edital + 0 extras | 5/5 | — | 292 | — |
| 111 | Jornalista | superior | administrativo | não | 2/69 (misturados) | 2 do edital + 67 extras | 2/2 | — | 44 | — |
| 112 | Médico Veterinário | superior | saude_superior | sim | 3/3 | 4 do edital + 0 extras | 4/4 | doencas-transmissiveis | 483 | — |
| 113 | Médico Clínico Geral 40h | superior | saude_superior | sim | 14/22 (misturados) | 16 do edital + 8 extras | 16/16 | promocao-da-saude, sus-principios-e-diretrizes | 930 | — |
| 114 | Médico Clínico Geral 20h | superior | saude_superior | sim | 14/22 (misturados) | 16 do edital + 8 extras | 16/16 | promocao-da-saude, sus-principios-e-diretrizes | 930 | — |
| 115 | Médico Ginecologista | superior | saude_superior | sim | 4/22 (misturados) | 5 do edital + 18 extras | 5/5 | promocao-da-saude | 298 | — |
| 116 | Médico Neuropediatra | superior | saude_superior | sim | 10/22 (misturados) | 12 do edital + 12 extras | 12/12 | sus-principios-e-diretrizes, promocao-da-saude | 772 | — |
| 117 | Médico Pediatra | superior | saude_superior | sim | 10/22 (misturados) | 12 do edital + 12 extras | 12/12 | sus-principios-e-diretrizes, promocao-da-saude | 772 | — |
| 118 | Nutricionista | superior | saude_superior | sim | 6/8 (misturados) | 7 do edital + 2 extras | 7/7 | etica-profissional-saude | 382 | — |
| 119 | Odontólogo | superior | saude_superior | sim | 5/5 | 7 do edital + 0 extras | 7/7 | legislacao-profissional-odontologia, vigilancia-em-saude | 850 | — |
| 120 | Profissional em TI | superior | administrativo | não | 2/69 (misturados) | 2 do edital + 67 extras | 2/2 | — | 365 | — |
| 121 | Psicólogo | superior | saude_superior | sim | 13/13 | 14 do edital + 0 extras | 14/14 | saude-mental | 479 | — |
| 122 | Técnico Controle Administração | superior | administrativo | sim | 8/20 (misturados) | 9 do edital + 12 extras | 9/9 | controle-externo-tribunal-de-contas | 752 | — |
| 123 | Técnico Controle Agricultura | superior | administrativo | sim | 8/20 (misturados) | 9 do edital + 12 extras | 9/9 | controle-externo-tribunal-de-contas | 752 | — |
| 124 | Técnico Controle Central Controles | superior | administrativo | sim | 8/20 (misturados) | 9 do edital + 12 extras | 9/9 | controle-externo-tribunal-de-contas | 752 | — |
| 125 | Técnico Controle Educação | superior | administrativo | sim | 8/20 (misturados) | 9 do edital + 12 extras | 9/9 | controle-externo-tribunal-de-contas | 752 | — |
| 126 | Técnico Controle Finanças | superior | administrativo | sim | 13/20 (misturados) | 14 do edital + 7 extras | 14/14 | controle-externo-tribunal-de-contas | 1196 | — |
| 127 | Técnico Controle Licitação | superior | administrativo | sim | 8/20 (misturados) | 9 do edital + 12 extras | 9/9 | controle-externo-tribunal-de-contas | 837 | — |
| 128 | Técnico Controle Saúde | superior | administrativo | sim | 8/20 (misturados) | 9 do edital + 12 extras | 9/9 | controle-externo-tribunal-de-contas | 752 | — |
| 129 | Técnico Controle Procuradoria | superior | administrativo | sim | 8/20 (misturados) | 9 do edital + 12 extras | 9/9 | controle-externo-tribunal-de-contas | 752 | — |
| 201 | Professor Licenciatura Plena | superior | educacao | sim | 11/16 (misturados) | 11 do edital + 5 extras | 11/14 | — | 723 | edu-eca-digital, edu-referencial-pr, edu-dcn-2013 |
| 301 | Agente Comunitário de Saúde | medio | saude_medio | sim | 10/22 (misturados) | 13 do edital + 12 extras | 13/13 | farmacotecnica, seguranca-do-trabalho-nrs, etica-profissional-saude | 470 | — |
| 302 | Atendente de Farmácia | medio | saude_medio | sim | 6/7 (misturados) | 10 do edital + 1 extras | 10/10 | farmacotecnica, seguranca-do-trabalho-nrs, sus-principios-e-diretrizes, etica-profissional-saude | 421 | — |
| 303 | Educador Social | medio | social_juridico | sim | 5/9 (misturados) | 8 do edital + 4 extras | 8/8 | desenvolvimento-e-aprendizagem, direitos-da-pessoa-com-deficiencia, saude-mental-raps | 274 | — |
| 304 | Eletricista | medio | operacional | sim | 2/3 | 4 do edital + 1 extras | 4/4 | ferramentas-e-manutencao, higiene-pessoal | 256 | — |
| 305 | Fiscal de Obras | medio | administrativo | sim | 4/4 | 9 do edital + 0 extras | 9/14 | meio-ambiente-legislacao, estruturas-e-fundacoes, lei-responsabilidade-fiscal, direito-administrativo, nocoes-de-informatica | 660 | palmital-lei-organica, palmital-zoneamento-parcelamento, palmital-codigo-obras, palmital-posturas, palmital-plano-diretor |
| 306 | Mecânico de Máquinas Pesadas | medio | operacional | sim | 4/4 | 5 do edital + 0 extras | 5/5 | higiene-pessoal | 454 | — |
| 307 | Técnico Ambiental | medio | administrativo | sim | 3/3 | 5 do edital + 0 extras | 5/7 | planejamento-urbano, prevencao-e-combate-a-incendio | 145 | palmital-plano-diretor, palmital-zoneamento-parcelamento |
| 308 | Técnico de Enfermagem | medio | saude_medio | sim | 14/17 (misturados) | 24 do edital + 3 extras | 24/24 | promocao-da-saude, visita-domiciliar, planejamento-em-saude, calculo-de-medicacao, saude-do-trabalhador, doencas-cronicas, alimentacao-e-nutricao, saude-mental, historia-da-saude-publica, etica-profissional-saude | 1112 | — |
| 309 | Técnico em Radiologia | medio | saude_medio | sim | 3/3 | 6 do edital + 0 extras | 6/6 | etica-profissional-saude, sus-principios-e-diretrizes, biosseguranca-e-cme | 422 | — |
| 401 | Agente de Combate a Endemias | fundamental | saude_medio | sim | 4/7 (misturados) | 4 do edital + 3 extras | 4/4 | — | 352 | — |
| 402 | Auxiliar Consultório Dentário | fundamental | saude_medio | sim | 4/6 (misturados) | 8 do edital + 2 extras | 8/8 | gerenciamento-de-residuos, vigilancia-em-saude, sus-principios-e-diretrizes, atencao-basica-pnab | 838 | — |
| 403 | Auxiliar Administrativo | fundamental | administrativo | sim | 11/14 | 11 do edital + 3 extras | 11/11 | — | 824 | — |
| 404 | Agente Coletor de Resíduos | fundamental | servicos_gerais | sim | 5/14 (misturados) | 5 do edital + 9 extras | 5/5 | — | 455 | — |
| 405 | Lavador de Veículos | fundamental | servicos_gerais | sim | 4/13 (misturados) | 4 do edital + 9 extras | 4/4 | — | 373 | — |
| 406 | Motorista | fundamental | operacional | sim | 4/5 (misturados) | 4 do edital + 1 extras | 4/4 | — | 746 | — |
| 407 | Operador de Máquinas | fundamental | operacional | sim | 4/5 (misturados) | 5 do edital + 1 extras | 5/5 | direcao-defensiva | 878 | — |
| 408 | Pedreiro | fundamental | operacional | sim | 3/3 | 5 do edital + 0 extras | 5/5 | carpintaria, higiene-pessoal | 281 | — |
| 409 | Vigia | fundamental | servicos_gerais | sim | 5/15 (misturados) | 5 do edital + 10 extras | 5/5 | — | 244 | — |
| 410 | Vigia 12X36 | fundamental | servicos_gerais | sim | 5/15 (misturados) | 5 do edital + 10 extras | 5/5 | — | 244 | — |

## 4. Principais desalinhamentos encontrados

1. **Temas do edital misturados com temas de outros cargos.** Em 38 dos 49 cargos a unidade específica tinha temas fora do edital, e em 36 deles eles vinham antes de temas do edital. Exemplos: o Professor começava por Noções de informática; os Técnicos de Controle tinham 20 temas, só 8 do edital; o Vigia, 15 temas e só 5 do edital.
2. **Temas do edital fora da trilha.** O foco D46 tirava temas que o edital pede, só porque a profissão tinha poucas questões neles. Foram 91 casos em 36 cargos, por exemplo: 10 no Técnico de Enfermagem, 7 no Enfermeiro, 7 no Arquiteto e 5 no Fiscal de Obras.
3. **Cargos sem foco com a área inteira** (Agente Sanitário, Engenheiro Agrônomo, Jornalista e Profissional em TI): os 2 a 5 temas do edital ficavam espalhados entre 69 a 73 temas.
4. **Comuns iguais para os três níveis.** O fundamental estudava crase, pontuação, sintaxe, estatística, geometria, matemática financeira e Gerais nacional/internacional, que o edital dele não cobra.
5. **Simulado:** a distribuição por disciplina já batia com a prova. Mas as específicas saíam de qualquer tema das provas da profissão, e os comuns de qualquer tema do nível.
6. **Temas do edital sem lugar na área do cargo:** Saneamento e meio ambiente do Agente Sanitário (estão na Saúde nível médio), a visita domiciliar do Enfermeiro (só no médio) e as leis de Palmital (autorais ainda não publicadas na produção).
7. **Ordem das unidades:** Específicos pesa 60%, mas vem depois de Português. Não foi mudada (veja a seção 6).

## 5. O que mudou (D54)

O alinhamento é **dado do pacote do concurso** (`temasDoEdital` no `PacoteEdital`, preenchido por `palmital2026/trilhas.ts`). As regras genéricas ficam em `packages/shared/src/editais/pacote.ts`: `temasDoEditalNo`, `primeiroOsDoEdital` e `primeiraQueBasta`.

- **Trilha** (`apps/api/src/servicos/trilha.ts`): nas unidades comuns e na unidade específica da área do cargo, os temas do edital vêm primeiro e o resto depois, cada grupo na ordem das seções. **Nada sai da trilha por esta regra.**
  - Tema do edital que o foco D46 tirava volta.
  - O desafio da unidade fica sempre no fim (`focarSecoes`).
  - As áreas extras (D36) não mudam.
  - Cargo genérico, sem cargo ou concurso sem pacote: como antes.
- **Lições** (`estudo.ts`): se o tema não tem uma lição (5) de questões das provas do cargo, a lição usa o tema inteiro. Antes, isso só acontecia com zero questões.
- **Simulado** (`simulado.ts`): a mesma distribuição por disciplina. Em cada disciplina, sorteia dos temas do edital do cargo quando há questões que bastem. Nas específicas, a ordem de preferência é:
  1. tema do edital e prova da profissão;
  2. tema do edital;
  3. prova da profissão;
  4. a área inteira.
- **Relatório `foco:cargo`:** a coluna "antes" (`semFoco`) agora também desliga o alinhamento. A lição atual "antes → depois" mostra o efeito somado do foco, da D52 e da D54.

## 6. Efeito nos alunos atuais

Simulação com os dados de 08/12/2026 (26 alunos com acesso, 343 registros de progresso):

- **Nenhum aluno tem a lição atual alterada.**
  - 24 estão na unidade de Português, onde superior e médio têm todos os temas no edital. Os dois alunos de nível fundamental (Vigia e Auxiliar Administrativo) já passaram de Português.
  - Os 2 que estão nos específicos (Vigia e Auxiliar Administrativo) continuam no mesmo ponto: os temas que já fizeram e o atual são do edital.
- A ordem das unidades não mudou de propósito. Pôr os Específicos antes de Português mudaria a lição atual de quase todos, e Português é o 2º critério de desempate e a disciplina comum de maior peso.

## 7. O que não foi verificado

- O cálculo foi feito fora do servidor, com as mesmas funções do `@fuse/shared` e uma cópia da regra do foco. A questão de prova sem cargo foi contada como autoral. Na próxima subida, confirmar com `docker compose exec api pnpm --filter @fuse/api cli foco:cargo`, sem opções: o relatório só lê.
- O simulado novo não foi sorteado com os dados reais. Os testes da API passam, mas não há base local da produção.
- Não houve teste no aparelho. A tela recebe as seções numa ordem nova, e o rótulo "Seção N" usa o número original da seção. Por isso, num cargo com temas reordenados, os números podem aparecer fora de sequência (já acontecia com o foco D46).
- O mapeamento de temas é editorial, feito pela leitura do Anexo II, e vale revisar com o dono.
- Os temas citados em outras áreas, como o Saneamento do Agente Sanitário, não entram na trilha: uma seção pertence a uma área. Seria preciso criar seções na área do cargo, que é trabalho de conteúdo.
- Os extras continuam antes de Matemática e Gerais, porque a trilha anda unidade por unidade. Isso pesa nos cargos sem foco, como o Jornalista, que tem 2 temas do edital e 67 extras. Mandar os extras para o fim da trilha precisa de uma unidade "Extras" no app, com versão nova nas lojas.
