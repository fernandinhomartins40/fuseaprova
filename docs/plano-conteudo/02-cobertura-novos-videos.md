# Cobertura das videoaulas e plano de vídeos novos

Levantamento de 07/12/2026, feito na produção (somente leitura: `SELECT` em `questoes`, `provas_origem`, `usuarios` e `cargos`). Este documento é só plano; nada foi publicado nem alterado.

## Resposta curta

- **Hoje:** 50 videoaulas no ar ligadas a **1.152 das 14.049 questões publicadas (8,2%)**. Todas são de Português e Matemática. **Conhecimentos Gerais e Específicos têm zero vídeo**, o que vale para os 49 cargos do edital.
- **Ganho sem gravar nada:** **64 questões** novas de Português e Matemática (provas FAU 2026) tratam de temas que já têm vídeo. Basta uma migração para ligá-las. Outras ~236 questões de Português e Matemática sem vídeo merecem uma revisão manual para achar o vídeo certo.
- **Roteiros prontos:** **82 dos 83 roteiros da fase 2** (VA-051 a VA-133) continuam valendo e cobririam **1.604 questões**. O VA-125 (eleições municipais) caiu para 3 questões publicadas e fica para o fim.
- **Teto realista:** com um vídeo por tema de 5 ou mais questões, o máximo é **~61% das questões (8.560)**, com cerca de **807 vídeos**. As outras ~5.400 são fatos isolados, que aparecem em menos de 5 questões; para elas, a mini-aula em texto continua sendo a resposta.
- **Curva, na ordem de prioridade deste plano:** com 100 vídeos, 16%; com 150, 21%; com 200, 26%; com 300, 31,5%. Se a ordem seguir só o volume de questões, sem pesar cargos e alunos, os números sobem para 19%, 25%, 30% e 37%.
- **Lote inicial (08 e 09/12):** a migração das 64 questões e mais **20 vídeos com roteiro pronto**, que somam **553 questões novas** (mais até 111 de EPI depois da conferência). A cobertura iria de **8,2% para ~12,6%** (até 13,4% com EPI). Os quatro cargos com mais alunos pagantes ganham vídeo de específicos: Professor, Médico, ACS e Técnico de Controle.

## Como foi calculado

1. **Questões:** as 14.049 publicadas, com o título da mini-aula (`aula->>'titulo'`), a disciplina, o assunto, a `videoaula` e o cargo da prova de origem (`provas_origem.cargo`).
2. **Temas:** são os 690 temas de [videos-temas.csv](../conteudo/videos-temas.csv), de 05/11. O levantamento é anterior às provas FAU 2026, por isso:
   - 509 questões novas foram ligadas ao tema mais parecido (TF-IDF do título da mini-aula, similaridade ≥ 0,3, mesmo assunto nos específicos);
   - as que sobraram foram agrupadas por assunto e por semelhança de título, e daí saíram **156 temas novos** com 5 ou mais questões. Neles o slug foi gerado pelo título, e não existe roteiro.
3. **Cargos que veem o tema:** Português, Matemática e Gerais contam para os 49 cargos. Num tema de Específicos, a profissão de cada questão sai do cargo da prova (regra `profissaoDoNomeDeCargo`), e os cargos vêm de `PROFISSOES_DO_CARGO_PALMITAL` (D46). Um cargo conta quando tem 2 ou mais questões no tema.
4. **Alunos:** 26 alunos com acesso pago e cargo escolhido: Professor 9, Médico Clínico Geral 40h 3, ACS 3 e mais 11 cargos com 1 aluno cada.
5. **Prioridade:** questões sem vídeo × peso.
   - **Peso:** ½ × (cargos ÷ 49) + ½ × (alunos pagos do tema ÷ 26). Vai de 0 a 1.
   - **Exemplos:** Português, Matemática e Gerais têm peso 1. Um tema só de Professor tem 0,18. Um tema de Técnico de Controle tem cerca de 0,15. Um tema sem cargo em Palmital tem 0.
6. **Roteiros:** cada roteiro de `docs/videoaulas/roteiros-0X-*.md` foi ligado ao tema pelo assunto e pelo número de questões, e os 83 pares foram conferidos à mão. Atenção a um caso: no CSV, o **VA-121** (Feriados e ponto facultativo) aparece com o nome "Distâncias até Curitiba nos Campos Gerais". Isso é efeito do nome automático do grupo; confira as questões antes de ligar o vídeo.

**Limites:**
- Os temas novos foram agrupados por máquina, então confira os exemplos antes de escrever o roteiro.
- Alguns temas novos repetem um tema que já tem roteiro. Exemplos: "SUS na Constituição" e VA-110; "Segurança do trabalho: NRs, EPI e EPC" e VA-113; "Redação oficial" e VA-105/106. Nesses casos, vale ligar as questões ao vídeo do roteiro em vez de gravar outro.
- Há 2.277 questões de específicos cuja prova tem um cargo sem regra de profissão. Elas só contam pelo assunto, sem cargo.

## 1. Cobertura atual

### Por matéria

| Matéria | Questões publicadas | Com vídeo | % |
|---|---:|---:|---:|
| Português | 771 | 616 | 79,9% |
| Matemática | 681 | 536 | 78,7% |
| Conhecimentos Gerais | 735 | 0 | 0% |
| Específicos | 11.862 | 0 | 0% |
| **Total** | **14.049** | **1.152** | **8,2%** |

### Português e Matemática por assunto

| Assunto | Questões | Com vídeo | Num tema com vídeo |
|---|---:|---:|---:|
| Fonética e fonologia | 143 | 118 | 131 |
| Classes de palavras | 135 | 113 | 113 |
| Sintaxe | 94 | 74 | 80 |
| Interpretação de texto | 83 | 70 | 70 |
| Acentuação gráfica | 79 | 69 | 71 |
| Coesão e coerência | 59 | 46 | 46 |
| Semântica | 46 | 33 | 41 |
| Crase | 36 | 25 | 25 |
| Pontuação | 30 | 22 | 22 |
| Outros de Português (7 assuntos) | 66 | 46 | 48 |
| Operações e problemas | 213 | 157 | 169 |
| Porcentagem | 112 | 86 | 100 |
| Estatística básica | 65 | 55 | 58 |
| Frações e decimais | 60 | 47 | 47 |
| Equações e funções | 47 | 42 | 43 |
| Geometria | 42 | 33 | 35 |
| Sequências | 42 | 33 | 33 |
| Regra de três | 32 | 30 | 31 |
| Outros de Matemática (4 assuntos) | 68 | 53 | 53 |

"Num tema com vídeo" é quanto ficaria coberto se as questões novas fossem ligadas aos vídeos que já existem: são as **64 do lote 20**.

### Conhecimentos Gerais por assunto

| Assunto | Questões | Com vídeo | Em temas de 5+ |
|---|---:|---:|---:|
| Realidade municipal | 258 | 0 | 164 |
| Atualidades | 201 | 0 | fora (o vídeo envelhece) |
| História e geografia do Paraná | 94 | 0 | 46 |
| Política e economia | 82 | 0 | fora |
| Cultura brasileira | 33 | 0 | 0 |
| Outros (6 assuntos) | 67 | 0 | 0 |

### Específicos por área (profissão da prova de origem)

| Área | Questões publicadas | Com vídeo | Temas de 5+ | Questões nesses temas | Com roteiro pronto |
|---|---:|---:|---:|---:|---:|
| Saúde | 4.735 | 0 | 303 | 2.649 | 19 |
| Gestão pública | 1.590 | 0 | 129 | 1.473 | 26 |
| Operacional | 1.417 | 0 | 98 | 1.197 | 12 |
| Obras, engenharia e ambiente | 781 | 0 | 57 | 433 | 1 |
| Educação | 637 | 0 | 58 | 585 | 3 |
| Social | 425 | 0 | 26 | 285 | 4 |
| Prova sem regra de profissão (engenharia civil, TO, educação física, cozinha etc.) | 2.277 | 0 | 68 temas sem cargo em Palmital | 515 | 0 |

Na contagem de questões publicadas, as questões de específicos entram pela área da profissão da prova. Nas colunas de temas, cada tema entra na área da profissão que mais aparece nele.

### Os maiores assuntos de específicos (todos sem vídeo)

Odontologia clínica 458 · Legislação de trânsito (CTB) 392 · Contabilidade pública 346 · Direito tributário 314 · Segurança do trabalho e NRs 309 · Clínica médica 287 · Agronomia 246 · Engenharia civil 233 · Mecânica básica 231 · Medicina veterinária 230 · Fisioterapia 228 · Fonoaudiologia 228 · Noções de informática 212 · Vigilância em saúde 205 · Doenças transmissíveis 195 · ECA 192 · Nutrição clínica 192 · Farmacologia 184 · TI 181 · Limpeza e conservação 172.

## 2. Curva de cobertura

N é o total de vídeos no ar, contando os 50 de hoje. As linhas já incluem as 64 questões do lote 20.

| N vídeos | Ordem do plano (questões × peso) | % | Ordem por volume (só questões) | % |
|---:|---:|---:|---:|---:|
| 50 (hoje + lote 20) | 1.216 | 8,7% | 1.216 | 8,7% |
| 100 | 2.257 | 16,1% | 2.626 | 18,7% |
| 133 | 2.773 | 19,7% | 3.218 | 22,9% |
| 150 | 2.990 | 21,3% | 3.479 | 24,8% |
| 200 | 3.590 | 25,6% | 4.156 | 29,6% |
| 250 | 4.026 | 28,7% | 4.735 | 33,7% |
| 300 | 4.426 | 31,5% | 5.248 | 37,4% |
| 400 | 5.470 | 38,9% | 6.126 | 43,6% |
| 500 | 6.402 | 45,6% | 6.862 | 48,8% |
| 807 (todos os temas de 5+) | 8.560 | 60,9% | 8.560 | 60,9% |

**Como ler:**
- A ordem do plano dá prioridade ao que mais gente vê: Gerais e os temas de saúde, ECA e gestão, que servem a vários cargos e a quem já pagou.
- A ordem por volume cobre 4 a 6 pontos a mais, mas põe na frente temas de cargos sem aluno, como Odontologia (2 cargos, 0 pagantes) e Trânsito (Motorista e Operador, 0 pagantes).
- Para "cobrir o máximo de questões", a regra prática é alternar as duas ordens: cada lote leva os primeiros da ordem do plano e 2 ou 3 temas grandes da ordem por volume. O lote inicial já segue essa regra.

**Para passar de 61%:** a alternativa seria um "vídeo-panorama" por assunto. Com 100 vídeos, um por assunto, daria para tocar 10.800 questões. Mas um vídeo de 60 s sobre "Odontologia clínica" não explica a questão específica, e isso fere a regra da D41 de que o vídeo é "do tema da questão". Não recomendado sem decisão do dono.

## 3. Específicos por cargo: o que não tem nada em vídeo

**Nenhum dos 49 cargos tem vídeo de Conhecimentos Específicos.** A tabela mostra, para cada cargo, os temas de 5 ou mais questões que o atendem e os maiores deles.

| Cód. | Cargo | Temas | Questões | Maiores temas (questões) |
|---:|---|---:|---:|---|
| 101 | Agente Sanitário | 23 | 286 | Vigilância em saúde e saneamento (56); Vigilância sanitária: conceitos e atuação (24); Modelos do processo saúde-doença e seus esquemas (20) |
| 102 | Assistente Social | 21 | 280 | Artigo 3º do ECA: as dimensões do desenvolvimento (32); Princípios do Código de Ética do Assistente Social (24); Capítulos dos direitos fundamentais no ECA (22) |
| 103 | Arquiteto Urbanista | 9 | 75 | Funções de data e hora no Excel (19); O que é o TCP/IP (13); Acessibilidade: NBR 9050 (9) |
| 104 | Enfermeiro | 59 | 669 | Vigilância em saúde e saneamento (56); Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26) |
| 105 | Enfermeiro 12/36 | 59 | 669 | Vigilância em saúde e saneamento (56); Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26) |
| 106 | Engenheiro Agrônomo | 18 | 130 | Limitações do plantio direto (13); Umidade dos grãos e perdas na colheita (12); Funções da matéria orgânica no solo (12) |
| 107 | Farmacêutico | 31 | 293 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26); Sistemas de distribuição de medicamentos no hospital (19) |
| 108 | Fiscal de Tributos | 22 | 283 | Decadência: prazo para o fisco lançar (33); Suspensão, extinção e exclusão do crédito tributário (28); IPTU na Constituição (23) |
| 109 | Fisioterapeuta | 7 | 41 | Testes especiais do ombro: o que cada um avalia (7); Fisioterapia na artrite reumatoide (7); Absorção do ultrassom nos tecidos (6) |
| 110 | Fonoaudiólogo | 23 | 207 | Disfonias funcionais, organofuncionais e orgânicas (18); Triagem auditiva neonatal: regras gerais (14); Transtorno do Desenvolvimento da Linguagem (TDL): sinais (13) |
| 111 | Jornalista | 2 | 23 | A nova lei geral de licitações e contratos (18); Termos em inglês na comunicação digital (5) |
| 112 | Médico Veterinário | 14 | 114 | Volume a aspirar: dose dividida pela concentração (17); Inspeção e qualidade de alimentos de origem animal (17); Sanidade animal e zoonoses (13) |
| 113 | Médico Clínico Geral 40h | 43 | 377 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26); Saúde da Família e NASF (26) |
| 114 | Médico Clínico Geral 20h | 43 | 377 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26); Saúde da Família e NASF (26) |
| 115 | Médico Ginecologista | 43 | 377 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26); Saúde da Família e NASF (26) |
| 116 | Médico Neuropediatra | 43 | 377 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26); Saúde da Família e NASF (26) |
| 117 | Médico Pediatra | 43 | 377 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26); Saúde da Família e NASF (26) |
| 118 | Nutricionista | 28 | 206 | Nutrição clínica: conceitos frequentes (26); Descongelamento seguro (14); Regras de aplicação dos recursos do PNAE (13) |
| 119 | Odontólogo | 34 | 369 | Cárie dentária: doença, causa e tratamento (26); Os três princípios doutrinários do SUS e o que cada um garante (23); Gengivite e periodontite: conceitos básicos (22) |
| 120 | Profissional em TI | 23 | 234 | Noções de informática (27); Hardware x software (24); Funções de data e hora no Excel (19) |
| 121 | Psicólogo | 25 | 262 | O que a Portaria da PNAB 2017 estabelece (26); Capítulos dos direitos fundamentais no ECA (22); Direitos da pessoa com transtorno mental na Lei 10.216/2001 (18) |
| 122 | Técnico Controle Administração | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 123 | Técnico Controle Agricultura | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 124 | Técnico Controle Central Controles | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 125 | Técnico Controle Educação | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 126 | Técnico Controle Finanças | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 127 | Técnico Controle Licitação | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 128 | Técnico Controle Saúde | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 129 | Técnico Controle Procuradoria | 99 | 1.188 | Restos a pagar processados e não processados (37); Decadência: prazo para o fisco lançar (33); Receita de dívida ativa no orçamento (31) |
| 201 | Professor Licenciatura Plena | 61 | 626 | Artigo 3º do ECA: as dimensões do desenvolvimento (32); Gestão escolar democrática (30); Noções de informática (27) |
| 301 | Agente Comunitário de Saúde | 52 | 640 | Vigilância em saúde e saneamento (56); Conceitos básicos de primeiros socorros (30); Lei 8.080 e Lei 8.142: o que cada uma trata (29) |
| 302 | Atendente de Farmácia | 18 | 219 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); Comunicação interpessoal nas organizações (19); Sistemas de distribuição de medicamentos no hospital (19) |
| 303 | Educador Social | 19 | 245 | Artigo 3º do ECA: as dimensões do desenvolvimento (32); Hardware x software (24); Capítulos dos direitos fundamentais no ECA (22) |
| 304 | Eletricista | 8 | 138 | EPI, EPC e prevenção de acidentes (81); Cores dos condutores na NBR 5410 (19); Normas Regulamentadoras (NRs): o tema de cada uma (7) |
| 305 | Fiscal de Obras | 11 | 227 | EPI, EPC e prevenção de acidentes (81); Segurança do trabalho: NRs, EPI e EPC (30); Noções de informática (27) |
| 306 | Mecânico de Máquinas Pesadas | 20 | 299 | EPI, EPC e prevenção de acidentes (81); Segurança do trabalho: NRs, EPI e EPC (30); EPI e EPC: como diferenciar (29) |
| 307 | Técnico Ambiental | 10 | 75 | APP nas margens de rios (Código Florestal) (15); Crimes de pesca na Lei de Crimes Ambientais (10); Os fundamentos da Política Nacional de Recursos Hídricos (9) |
| 308 | Técnico de Enfermagem | 47 | 516 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); O que a Portaria da PNAB 2017 estabelece (26); Saúde da Família e NASF (26) |
| 309 | Técnico em Radiologia | 5 | 53 | Lei 8.080 e Lei 8.142: o que cada uma trata (29); Processamento do filme: funções dos componentes do fixador (9); Hipocolia: bile e cor das fezes (5) |
| 401 | Agente de Combate a Endemias | 18 | 244 | Vigilância em saúde e saneamento (56); Vigilância sanitária: conceitos e atuação (24); Modelos do processo saúde-doença e seus esquemas (20) |
| 402 | Auxiliar de Consultório Dentário | 50 | 485 | Cárie dentária: doença, causa e tratamento (26); Os três princípios doutrinários do SUS e o que cada um garante (23); Gengivite e periodontite: conceitos básicos (22) |
| 403 | Auxiliar Administrativo | 57 | 632 | Pronomes de tratamento por cargo (27); Teoria das três idades dos arquivos (25); Hardware x software (24) |
| 404 | Agente Coletor de Resíduos | 42 | 566 | EPI, EPC e prevenção de acidentes (81); Conceitos básicos de primeiros socorros (30); Segurança do trabalho: NRs, EPI e EPC (30) |
| 405 | Lavador de Veículos | 40 | 540 | EPI, EPC e prevenção de acidentes (81); Conceitos básicos de primeiros socorros (30); Segurança do trabalho: NRs, EPI e EPC (30) |
| 406 | Motorista | 39 | 537 | Natureza das infrações: leve, média, grave e gravíssima (63); Velocidade máxima das vias urbanas sem placa (34); Conceitos básicos de primeiros socorros (30) |
| 407 | Operador de Máquinas | 37 | 610 | EPI, EPC e prevenção de acidentes (81); Natureza das infrações: leve, média, grave e gravíssima (63); Velocidade máxima das vias urbanas sem placa (34) |
| 408 | Pedreiro | 11 | 227 | EPI, EPC e prevenção de acidentes (81); Conceitos básicos de primeiros socorros (30); Segurança do trabalho: NRs, EPI e EPC (30) |
| 409 | Vigia | 45 | 587 | EPI, EPC e prevenção de acidentes (81); Conceitos básicos de primeiros socorros (30); Segurança do trabalho: NRs, EPI e EPC (30) |
| 410 | Vigia 12X36 | 45 | 587 | EPI, EPC e prevenção de acidentes (81); Conceitos básicos de primeiros socorros (30); Segurança do trabalho: NRs, EPI e EPC (30) |

**Pontos de atenção:**
- **Cargos com pouco conteúdo próprio em temas de 5 ou mais questões:**
  - Jornalista: 2 temas;
  - Técnico em Radiologia: 5 temas, quase todos de SUS;
  - Fisioterapeuta: 7 temas pequenos, porque as 228 questões de fisioterapia são muito variadas;
  - Arquiteto: 9 temas, a maioria de informática;
  - Técnico Ambiental: 10 temas.

  Nesses cargos, o vídeo rende pouco, e a mini-aula em texto continua sendo a base.
- **Os 8 Técnicos de Controle** compartilham os mesmos 99 temas, com 1.188 questões. É o maior bloco de específicos com roteiro pronto: são 26 roteiros de gestão pública.
- **Enfermeiro e os 5 Médicos** são atendidos pelos temas de SUS, PNAB e Saúde da Família. Esses temas também servem ao ACS, ao Técnico de Enfermagem, ao Farmacêutico e ao Psicólogo.

### Por área: os maiores temas sem vídeo

O número com # é a posição do tema no backlog da seção 4.

#### Saúde: 303 temas, 2.649 questões, com roteiro 19
- Vigilância em saúde e saneamento — 56 q · sem roteiro · #18
- Lei 8.080 e Lei 8.142: o que cada uma trata — 29 q · roteiro VA-108 · #13
- O que a Portaria da PNAB 2017 estabelece — 26 q · roteiro VA-054 · #17
- Saúde da Família e NASF — 26 q · roteiro VA-055 · #22
- Cárie dentária: doença, causa e tratamento — 26 q · roteiro VA-095 · #302
- Nutrição clínica: conceitos frequentes — 26 q · sem roteiro · #394
- Procedimentos de enfermagem — 24 q · sem roteiro · #117
- Vigilância sanitária: conceitos e atuação — 24 q · sem roteiro · #307
- Os três princípios doutrinários do SUS e o que cada um garante — 23 q · roteiro VA-110 · #86
- Gengivite e periodontite: conceitos básicos — 22 q · roteiro VA-096 · #321
- Modelos do processo saúde-doença e seus esquemas — 20 q · sem roteiro · #107
- Tratamento Restaurador Atraumático (ART): conceito — 20 q · roteiro VA-097 · #340
#### Gestão pública: 129 temas, 1.473 questões, com roteiro 26
- Restos a pagar processados e não processados — 37 q · roteiro VA-058 · #28
- Decadência: prazo para o fisco lançar — 33 q · roteiro VA-070 · #24
- Receita de dívida ativa no orçamento — 31 q · roteiro VA-059 · #35
- Suspensão, extinção e exclusão do crédito tributário — 28 q · roteiro VA-071 · #238
- Pronomes de tratamento por cargo — 27 q · roteiro VA-105 · #33
- Teoria das três idades dos arquivos — 25 q · roteiro VA-051 · #36
- Limite de pessoal do Executivo municipal — 25 q · roteiro VA-090 · #41
- Hardware x software — 24 q · sem roteiro · #34
- IPTU na Constituição — 23 q · roteiro VA-072 · #38
- O que acontece com o parecer prévio na Câmara — 23 q · roteiro VA-068 · #669
- Características do ato administrativo (Di Pietro) — 22 q · sem roteiro · #37
- Etapas da despesa: empenho e liquidação — 22 q · roteiro VA-060 · #46
#### Obras, engenharia e ambiente: 57 temas, 433 questões, com roteiro 1
- Cores dos condutores na NBR 5410 — 19 q · sem roteiro · #430
- APP nas margens de rios (Código Florestal) — 15 q · roteiro VA-079 · #449
- Limitações do plantio direto — 13 q · sem roteiro · #478
- Agregados do concreto — 13 q · sem roteiro · #678
- Como conferir vertical, horizontal e ângulo na obra — 12 q · sem roteiro · #228
- Ingredientes do concreto — 12 q · sem roteiro · #229
- Umidade dos grãos e perdas na colheita — 12 q · sem roteiro · #484
- Funções da matéria orgânica no solo — 12 q · sem roteiro · #485
- Como terceiros podem usar bens públicos municipais — 11 q · sem roteiro · #495
- Quem pode propor emenda à lei orgânica — 11 q · sem roteiro · #680
- Crimes de pesca na Lei de Crimes Ambientais — 10 q · sem roteiro · #497
- Ferramentas do pedreiro x ferramentas de outros ofícios — 10 q · sem roteiro · #499
#### Educação: 58 temas, 585 questões, com roteiro 3
- Artigo 3º do ECA: as dimensões do desenvolvimento — 32 q · roteiro VA-075 · #19
- Gestão escolar democrática — 30 q · roteiro VA-078 · #27
- Noções de informática — 27 q · sem roteiro · #26
- Planejamento e avaliação: relação de mão dupla — 18 q · sem roteiro · #44
- Tipos de planejamento na educação — 18 q · sem roteiro · #45
- Os campos de experiências da Educação Infantil — 16 q · roteiro VA-056 · #55
- Diretrizes do PNE: leitura atenta — 16 q · sem roteiro · #56
- Alfabetização e letramento como processo amplo — 14 q · sem roteiro · #63
- O brincar na educação infantil — 14 q · sem roteiro · #64
- Como o ECA define criança e adolescente — 13 q · sem roteiro · #68
- Qual é o objeto de estudo da Didática — 13 q · sem roteiro · #71
- Níveis, etapas e modalidades da educação — 13 q · sem roteiro · #72
#### Social: 26 temas, 285 questões, com roteiro 4
- Princípios do Código de Ética do Assistente Social — 24 q · roteiro VA-115 · #254
- Capítulos dos direitos fundamentais no ECA — 22 q · roteiro VA-076 · #25
- Objetivos e funções da assistência social (LOAS) — 18 q · roteiro VA-104 · #252
- Atribuição privativa x competência do assistente social — 16 q · roteiro VA-089 · #318
- Idade no Estatuto da Pessoa Idosa — 15 q · sem roteiro · #278
- Projeto profissional e projeto societário — 15 q · sem roteiro · #323
- Seguridade social no Brasil: Constituição de 1988 — 14 q · sem roteiro · #338
- Serviço Social e reprodução das relações sociais — 13 q · sem roteiro · #345
- Estatuto da Pessoa com Deficiência: saúde, trabalho e finalidade — 12 q · sem roteiro · #315
- Questão social x políticas sociais — 12 q · sem roteiro · #355
- O que a escola comunica ao Conselho Tutelar — 11 q · sem roteiro · #70
- Demandas, requisições e dimensão teórico-metodológica — 10 q · sem roteiro · #386
#### Operacional: 98 temas, 1.197 questões, com roteiro 12
- EPI, EPC e prevenção de acidentes — 81 q · sem roteiro · #12
- Natureza das infrações: leve, média, grave e gravíssima — 63 q · roteiro VA-080 · #140
- Velocidade máxima das vias urbanas sem placa — 34 q · roteiro VA-081 · #259
- Conceitos básicos de primeiros socorros — 30 q · sem roteiro · #32
- Segurança do trabalho: NRs, EPI e EPC — 30 q · sem roteiro · #61
- Onde guardar produtos de limpeza — 30 q · sem roteiro · #104
- EPI e EPC: como diferenciar — 29 q · roteiro VA-113 · #78
- Definições de veículos no CTB — 29 q · roteiro VA-082 · #281
- Órgãos do Sistema Nacional de Trânsito — 28 q · roteiro VA-083 · #282
- Operação segura de máquinas — 28 q · sem roteiro · #389
- Partes da via e seus nomes — 26 q · roteiro VA-084 · #301
- Padrão de cores dos recipientes de lixo — 24 q · sem roteiro · #129
#### Sem cargo em Palmital: 68 temas, 515 questões, com roteiro 0
- Tensão de tração no meio do vão de viga biapoiada — 25 q · sem roteiro · #668
- Atividades da Terapia Ocupacional no campo social — 23 q · sem roteiro · #670
- Caixas do sistema de esgoto predial (NBR 8160) — 19 q · sem roteiro · #671
- Panificação e técnicas culinárias — 16 q · sem roteiro · #672
- Lei Orgânica Municipal: pontos comuns — 15 q · sem roteiro · #673
- Tendências históricas da Educação Física no Brasil — 14 q · sem roteiro · #675
- Fundamentos do handebol — 13 q · sem roteiro · #676
- Portas em rotas acessíveis (NBR 9050) — 13 q · sem roteiro · #677
- Categorias de aço CA para concreto armado — 12 q · sem roteiro · #679
- Unidades temáticas da Educação Física na BNCC — 10 q · sem roteiro · #681
- Índice de esbeltez de pilar — 10 q · sem roteiro · #685
- Prazos de prescrição no Código Civil — 9 q · sem roteiro · #687

## 4. Lotes

### Lote 20: ligar questões novas a vídeos que já existem (08/12, manhã, sem gravar nada)

São 64 questões.

| Questões novas (tema) | Ligar ao slug | Qtde |
|---|---|---:|
| Questões novas dentro dos 50 temas que já têm vídeo | o slug do próprio tema | 22 |
| Variação percentual | `aumento-e-desconto-v2` | 7 |
| Conte as sílabas pela fala | `divisao-silabica` | 7 |
| Porcentagem de um valor | `porcentagem-parte-total` | 6 |
| Dígrafo: duas letras, um som | `digrafo-encontro-consonantal` | 6 |
| Sujeito, objeto e predicado | `termos-da-oracao` | 6 |
| Conversão de unidades | `conversao-de-unidades` | 5 |
| Multiplicação com decimais | `numeros-decimais` | 5 |

**Como fazer:**
- Uma migração com um `UPDATE questoes SET videoaula = … WHERE id IN (…)` por linha, como a 0018. Antes, confira 2 ou 3 questões de cada grupo.
- No mesmo dia, revise à mão as ~236 questões de Português e Matemática que seguem sem vídeo. Pelo padrão dos grupos acima, parte delas cabe num dos 50 vídeos.

### Lote 21 (08/12) e lote 22 (09/12): 20 vídeos com roteiro pronto

O prazo de 2 dias é realista: os roteiros estão escritos, o modelo por dados (`src/videoaula`, `scripts/lote.py`) já fez os lotes 1 a 4, com 48 vídeos, em cerca de 1 dia, e vídeo novo não precisa de AAB novo. Faltam a narração (cerca de 16 mil caracteres na ElevenLabs), a revisão do dono e a publicação, nesta ordem: primeiro o MP4, depois a migração.

**Lote 21: específicos de maior alcance e um tema grande por volume**

| VA | Slug | Tema | Questões | Cargos | Alunos pagos | Conferir antes (⚖️) |
|---|---|---|---:|---|---:|---|
| VA-108 | `lei-8080-8142` | Lei 8.080 e Lei 8.142 | 29 | 12 (saúde) | 8 | |
| VA-054 | `pnab-principios-diretrizes` | PNAB: princípios e diretrizes | 26 | 11 (saúde) | 9 | PNAB 2017 e as portarias de 2023 e 2024 |
| VA-055 | `saude-da-familia-matricial` | Saúde da Família e apoio matricial | 26 | 9 (saúde) | 8 | o NASF virou eMulti (Portaria GM/MS 635/2023): citar os dois |
| VA-110 | `sus-principios` | Princípios doutrinários e organizativos do SUS | 23 | 5 | 2 | |
| VA-075 | `eca-artigos-iniciais` | ECA: quem é criança e quem garante os direitos | 32 | Professor, Assistente Social, Educador Social | 10 | |
| VA-078 | `gestao-escolar-democratica` | Gestão escolar democrática | 30 | Professor | 9 | |
| VA-058 | `restos-a-pagar` | Restos a pagar | 37 | 8 Técnicos de Controle | 3 | MCASP vigente |
| VA-070 | `lancamento-decadencia` | Lançamento tributário e decadência | 33 | Fiscal e Técnicos de Controle | 4 | |
| VA-113 | `epi-epc` | EPI e EPC | 29 (+ até 111) | 6 a 9 (operacional) | 1 | NR-6 vigente |
| VA-080 | `ctb-natureza-infracoes` | Infrações: natureza, pontos e penalidades | 63 | Motorista, Operador | 0 | multas e pontos do CTB (Lei 14.071/2020) |
| | | **Subtotal** | **328** (até 439) | | | |

O VA-113 serve também aos temas novos "EPI, EPC e prevenção de acidentes" (81 questões) e "Segurança do trabalho: NRs, EPI e EPC" (30). Ligue só as questões que o roteiro explica, depois de conferir. O VA-080 entra pelo volume: é o maior tema com roteiro.

**Lote 22: Gerais do Paraná e mais gestão pública**

| VA | Slug | Tema | Questões | Cargos | Alunos pagos | Conferir antes (⚖️) |
|---|---|---|---:|---|---:|---|
| VA-119 | `parana-rios` | Rios do Paraná | 24 | todos | 26 | |
| VA-116 | `parana-relevo-regioes` | Relevo, regiões e polos do Paraná | 21 | todos | 26 | |
| VA-117 | `parana-fronteiras` | Fronteiras e divisas do Paraná | 18 | todos | 26 | |
| VA-120 | `municipio-distrito-emancipacao` | Município, distrito e emancipação | 18 | todos | 26 | |
| VA-122 | `colonizacao-sudoeste-oeste` | Colonização do Sudoeste e do Oeste | 14 | todos | 26 | |
| VA-076 | `eca-direitos-fundamentais` | ECA: os capítulos dos direitos fundamentais | 22 | 4 (social e educação) | 11 | |
| VA-059 | `receita-orcamentaria-divida-ativa` | Receita orçamentária e dívida ativa | 31 | 8 | 3 | |
| VA-105 | `pronomes-de-tratamento` | Pronomes de tratamento e vocativo | 27 | Aux. Administrativo e Técnicos de Controle | 4 | Manual de Redação da Presidência, 3ª ed. |
| VA-051 | `arquivo-tres-idades` | Teoria das três idades | 25 | 9 | 4 | |
| VA-090 | `lrf-limite-pessoal` | Limite de pessoal na LRF | 25 | 8 | 3 | percentuais dos arts. 19 e 20 |
| | | **Subtotal** | **225** | | | |

**Resultado em 09/12:**
- 70 vídeos no ar;
- 1.152 + 64 + 553 = **1.769 questões (12,6%)**, ou **1.880 (13,4%)** com as questões de EPI conferidas;
- primeiro vídeo de específicos para 36 dos 49 cargos (38 com as questões de EPI).

Ficam sem vídeo de específicos: Agente Sanitário, ACE, Arquiteto, Agrônomo, Fisioterapeuta, Fonoaudiólogo, Jornalista, Veterinário, Nutricionista, TI e Técnico Ambiental. Vigilância em saúde e saneamento, o primeiro tema do lote 29, atende o Agente Sanitário e o ACE.

Os temas de Gerais foram escolhidos pela fórmula (peso 1, servem a todos), mas as questões são de outros municípios. Por isso os roteiros ensinam o conceito (decisão do dono em `roteiros-06`). Se o dono preferir mais volume, troque o VA-120 e o VA-122 pelo VA-081 (velocidade nas vias, 34 questões) e pelo VA-071 (suspensão e extinção do crédito, 28).

### Lotes seguintes

| Lote | Quando | O que entra | Vídeos | Questões novas | Total no ar | Cobertura |
|---|---|---|---:|---:|---:|---:|
| 23–28 | 10 a 19/12 | Os 62 roteiros que ainda faltam, na ordem do backlog e com 2 a 3 temas grandes por lote: trânsito VA-081 a 088, odontologia VA-095 a 101, contabilidade VA-057 e 060 a 068, SUAS e Serviço Social, Gerais restantes | 62 | ~1.050 | 132 | ~21% |
| 29–35 | janeiro | Roteiros novos para os temas sem roteiro mais bem colocados: vigilância em saúde e saneamento (56), primeiros socorros (30), informática (hardware, TCP/IP, segurança e Office, cerca de 75 no total), ato administrativo (22), planejamento e avaliação (36), licitações 14.133 (18), urgência e emergência (18), PNE e DCN (29), atendimento e ética do servidor (42), alfabetização e Educação Infantil (28) | ~70 | ~1.000 | ~200 | ~26% |
| 36–45 | fevereiro e março | Temas de 10 ou mais questões, na ordem do backlog | ~100 | ~840 | ~300 | ~31,5% |
| depois | | Temas de 5 a 9 questões, com cerca de 6 questões por vídeo; vale só para o cargo com aluno pagante | até ~500 | ~4.100 | ~807 | ~61% |

**Antes de escrever os roteiros novos (lotes 29 em diante):**
- regerar `videos-temas.csv` com as provas FAU 2026, para fixar os IDs;
- abrir os exemplos de cada tema novo, porque os grupos foram montados por máquina.

## 5. Backlog priorizado (os 300 primeiros)

- **Ordem:** questões sem vídeo × peso, conforme a seção "Como foi calculado".
- **Roteiro:** "VA-NNN (0X)" aponta para `docs/videoaulas/roteiros-0X-*.md`; "—" quer dizer que o roteiro ainda não existe.
- **Slug:** nos temas sem roteiro, foi gerado pelo título e deve ser revisto.
- **Cobertura acumulada:** parte de 8,7% (os 50 vídeos de hoje mais o lote 20) e vai somando cada vídeo da lista.
- **Fora da lista:** os 457 temas restantes. São quase todos de 5 a 9 questões e incluem 90 temas sem cargo em Palmital (engenharia civil, TO, educação física, cozinha), que ficam por último.

| # | Slug sugerido | Tema (assunto) | Questões | Área | Cargos (de 49) | Alunos pagos | Roteiro | Cobertura acumulada |
|---:|---|---|---:|---|---|---:|---|---:|
| 1 | `parana-rios` | Rios do centro-sul do Paraná (Realidade municipal) | 24 | Geral | todos | 26 | VA-119 (06) | 8.8% |
| 2 | `parana-relevo-regioes` | Norte Pioneiro e as grandes cidades do Paraná (História e geografia do Paraná) | 21 | Geral | todos | 26 | VA-116 (06) | 9.0% |
| 3 | `parana-fronteiras` | Fronteiras internacionais do Paraná (História e geografia do Paraná) | 18 | Geral | todos | 26 | VA-117 (06) | 9.1% |
| 4 | `municipio-distrito-emancipacao` | Distritos de um município (Realidade municipal) | 18 | Geral | todos | 26 | VA-120 (06) | 9.2% |
| 5 | `feriados-ponto-facultativo` | Distâncias até Curitiba nos Campos Gerais (Realidade municipal) | 16 | Geral | todos | 26 | VA-121 (06) | 9.3% |
| 6 | `colonizacao-sudoeste-oeste` | Colonização do Sudoeste do Paraná (Realidade municipal) | 14 | Geral | todos | 26 | VA-122 (06) | 9.4% |
| 7 | `parana-atrativos-turisticos` | Atrativos naturais do Paraná e do Brasil (Realidade municipal) | 10 | Geral | todos | 26 | VA-123 (06) | 9.5% |
| 8 | `toponimia` | Toponímia: a origem dos nomes de lugares (Realidade municipal) | 10 | Geral | todos | 26 | VA-124 (06) | 9.6% |
| 9 | `ibge-porte-municipios` | Porte dos municípios no Censo 2022 (Realidade municipal) | 10 | Geral | todos | 26 | VA-127 (06) | 9.7% |
| 10 | `lavouras-temporarias-permanentes` | Lavoura temporária com maior área (Realidade municipal) | 9 | Geral | todos | 26 | VA-126 (06) | 9.7% |
| 11 | `titulos-apelidos-cidades` | Títulos oficiais de 'capital' de algo (Realidade municipal) | 9 | Geral | todos | 26 | VA-129 (06) | 9.8% |
| 12 | `epi-epc-prevencao-acidentes` | EPI, EPC e prevenção de acidentes (Segurança do trabalho e NRs) | 81 | Operacional | 9: Agente Coletor de Resíduos, Eletricista, Fiscal de Obras, Lavador de Veículos, Mecânico de Máquinas Pesadas… | 1 | — | 10.4% |
| 13 | `lei-8080-8142` | Lei 8.080 e Lei 8.142: o que cada uma trata (SUS: Leis 8.080 e 8.142/1990) | 29 | Saúde | 12: ACS, Atendente de Farmácia, Enfermeiro, Farmacêutico, Médico CG… | 8 | VA-108 (04) | 10.6% |
| 14 | `ocupacao-norte-campos-gerais` | Norte Pioneiro, Norte Novo e Campos Gerais (Realidade municipal) | 8 | Geral | todos | 26 | VA-128 (06) | 10.6% |
| 15 | `imigracao-europeia-parana` | Imigração no Centro-Sul do Paraná (Realidade municipal) | 8 | Geral | todos | 26 | VA-130 (06) | 10.7% |
| 16 | `estatuto-servidores` | Estatuto dos servidores (Realidade municipal) | 8 | Geral | todos | 26 | — | 10.7% |
| 17 | `pnab-principios-diretrizes` | O que a Portaria da PNAB 2017 estabelece (Atenção Básica (PNAB)) | 26 | Saúde | 11: ACS, Enfermeiro, Farmacêutico, Médico CG, Médico Ginecologista… | 9 | VA-054 (04) | 10.9% |
| 18 | `vigilancia-saude-saneamento` | Vigilância em saúde e saneamento (Vigilância em saúde) | 56 | Saúde | 5: ACE, ACS, Agente Sanitário, Enfermeiro | 4 | — | 11.3% |
| 19 | `eca-artigos-iniciais` | Artigo 3º do ECA: as dimensões do desenvolvimento (Estatuto da Criança e do Adolescente (ECA)) | 32 | Educação | 3: Assistente Social, Educador Social, Professor | 10 | VA-075 (05) | 11.6% |
| 20 | `parana-povos-indigenas` | Povos indígenas: quem vive onde (História e geografia do Paraná) | 7 | Geral | todos | 26 | VA-118 (06) | 11.6% |
| 21 | `rodovias-br-pr` | Rodovias federais e estaduais (Realidade municipal) | 7 | Geral | todos | 26 | VA-131 (06) | 11.7% |
| 22 | `saude-da-familia-matricial` | Saúde da Família e NASF (Atenção Básica (PNAB)) | 26 | Saúde | 9: ACS, Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra… | 8 | VA-055 (04) | 11.8% |
| 23 | `comunicacao-interpessoal-nas-organizacoes` | Comunicação interpessoal nas organizações (Relações humanas e comunicação no trabalho) | 19 | Gestão pública | 15: ACS, Agente Coletor de Resíduos, Atendente de Farmácia, Aux. Adm., Lavador de Veículos… | 8 | — | 12.0% |
| 24 | `lancamento-decadencia` | Decadência: prazo para o fisco lançar (Direito tributário) | 33 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | VA-070 (03) | 12.2% |
| 25 | `eca-direitos-fundamentais` | Capítulos dos direitos fundamentais no ECA (Estatuto da Criança e do Adolescente (ECA)) | 22 | Social | 4: Assistente Social, Educador Social, Professor, Psicólogo | 11 | VA-076 (05) | 12.4% |
| 26 | `nocoes-informatica` | Noções de informática (Noções de informática) | 27 | Educação | 3: Fiscal de Obras, Professor, Profissional em TI | 9 | — | 12.6% |
| 27 | `gestao-escolar-democratica` | Gestão escolar democrática (Gestão escolar e PPP) | 30 | Educação | 1: Professor | 9 | VA-078 (05) | 12.8% |
| 28 | `restos-a-pagar` | Restos a pagar processados e não processados (Contabilidade pública) | 37 | Gestão pública | 8: Téc. Controle | 3 | VA-058 (03) | 13.0% |
| 29 | `santos-e-festas-populares` | Calendário dos santos populares (Realidade municipal) | 5 | Geral | todos | 26 | VA-132 (06) | 13.1% |
| 30 | `tradicoes-e-folclore` | Tradições culturais de imigrantes e do folclore brasileiro (Realidade municipal) | 5 | Geral | todos | 26 | VA-133 (06) | 13.1% |
| 31 | `excel-funcoes` | Funções de data e hora no Excel (Noções de informática) | 19 | Gestão pública | 12: ACS, Arquiteto Urbanista, Aux. Adm., Profissional em TI, Téc. Controle | 7 | VA-093 (03) | 13.2% |
| 32 | `conceitos-basicos-primeiros-socorros` | Conceitos básicos de primeiros socorros (Primeiros socorros) | 30 | Operacional | 8: ACS, Agente Coletor de Resíduos, Lavador de Veículos, Motorista, Operador de Máquinas… | 4 | — | 13.5% |
| 33 | `pronomes-de-tratamento` | Pronomes de tratamento por cargo (Redação oficial) | 27 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | VA-105 (03) | 13.6% |
| 34 | `hardware-software` | Hardware x software (Noções de informática) | 24 | Gestão pública | 11: Aux. Adm., Educador Social, Profissional em TI, Téc. Controle | 4 | — | 13.8% |
| 35 | `receita-orcamentaria-divida-ativa` | Receita de dívida ativa no orçamento (Contabilidade pública) | 31 | Gestão pública | 8: Téc. Controle | 3 | VA-059 (03) | 14.0% |
| 36 | `arquivo-tres-idades` | Teoria das três idades dos arquivos (Arquivologia) | 25 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | VA-051 (03) | 14.2% |
| 37 | `caracteristicas-ato-administrativo` | Características do ato administrativo (Di Pietro) (Atos administrativos) | 22 | Gestão pública | 10: Aux. Adm., Fiscal de Obras, Téc. Controle | 4 | — | 14.4% |
| 38 | `imunidades-iptu` | IPTU na Constituição (Direito tributário) | 23 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | VA-072 (03) | 14.5% |
| 39 | `seguranca-informacao` | Segurança da informação (Noções de informática) | 11 | Educação | 10: Professor, Profissional em TI, Téc. Controle | 12 | — | 14.6% |
| 40 | `atos-oficiais` | Atos oficiais: reconheça pela função (Redação oficial) | 21 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | VA-106 (03) | 14.8% |
| 41 | `lrf-limite-pessoal` | Limite de pessoal do Executivo municipal (Lei de Responsabilidade Fiscal) | 25 | Gestão pública | 8: Téc. Controle | 3 | VA-090 (03) | 14.9% |
| 42 | `contas-grupos-natureza` | Em que grupo fica cada conta (Contabilidade geral) | 20 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | VA-057 (03) | 15.1% |
| 43 | `taxa-requisitos` | Requisitos para cobrar uma taxa (Direito tributário) | 20 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | VA-073 (03) | 15.2% |
| 44 | `planejamento-avaliacao-relacao-mao-dupla` | Planejamento e avaliação: relação de mão dupla (Didática e avaliação) | 18 | Educação | 1: Professor | 9 | — | 15.4% |
| 45 | `tipos-planejamento-educacao` | Tipos de planejamento na educação (Didática e avaliação) | 18 | Educação | 1: Professor | 9 | — | 15.5% |
| 46 | `etapas-da-despesa` | Etapas da despesa: empenho e liquidação (Contabilidade pública) | 22 | Gestão pública | 9: Fiscal de Obras, Téc. Controle | 3 | VA-060 (03) | 15.6% |
| 47 | `posturas-adequadas-inadequadas-atendimento` | Posturas adequadas e inadequadas no atendimento (Atendimento ao público) | 15 | Gestão pública | 12: Agente Coletor de Resíduos, Aux. Adm., Téc. Controle, Vigia | 5 | — | 15.7% |
| 48 | `nova-lei-geral-licitacoes-contratos` | A nova lei geral de licitações e contratos (Licitações (Lei 14.133/2021)) | 18 | Gestão pública | 10: Aux. Adm., Jornalista, Téc. Controle | 4 | — | 15.9% |
| 49 | `que-tcp-ip` | O que é o TCP/IP (Noções de informática) | 13 | Gestão pública | 11: ACS, Arquiteto Urbanista, Aux. Adm., Téc. Controle | 7 | — | 16.0% |
| 50 | `convivencia-postura-profissional` | Convivência e postura profissional (Relações humanas e comunicação no trabalho) | 14 | Operacional | 13: Agente Coletor de Resíduos, Aux. Adm., Lavador de Veículos, Téc. Controle, Vigia | 5 | — | 16.1% |
| 51 | `urgencia-emergencia` | Urgência e emergência (Urgência e emergência) | 18 | Saúde | 8: Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra… | 5 | — | 16.2% |
| 52 | `depreciacao-valor-contabil` | Calculando o valor contábil líquido (Contabilidade pública) | 22 | Gestão pública | 8: Téc. Controle | 3 | VA-061 (03) | 16.3% |
| 53 | `creditos-adicionais` | Créditos adicionais: conceito, autorização e vigência (Contabilidade pública) | 22 | Gestão pública | 8: Téc. Controle | 3 | VA-062 (03) | 16.5% |
| 54 | `posturas-eticas-servidor-publico` | Posturas éticas do servidor público (Ética no serviço público) | 13 | Gestão pública | 13: Agente Coletor de Resíduos, Aux. Adm., Lavador de Veículos, Téc. Controle, Vigia | 5 | — | 16.6% |
| 55 | `bncc-educacao-infantil` | Os campos de experiências da Educação Infantil (BNCC (Base Nacional Comum Curricular)) | 16 | Educação | 1: Professor | 9 | VA-056 (05) | 16.7% |
| 56 | `diretrizes-pne-leitura-atenta` | Diretrizes do PNE: leitura atenta (Plano Nacional de Educação (PNE)) | 16 | Educação | 1: Professor | 9 | — | 16.8% |
| 57 | `despesas-correntes-capital` | Despesas de custeio x transferências correntes (Contabilidade pública) | 21 | Gestão pública | 8: Téc. Controle | 3 | VA-063 (03) | 17.0% |
| 58 | `metodos-de-arquivamento` | Métodos de arquivamento: características (Arquivologia) | 17 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | VA-052 (03) | 17.1% |
| 59 | `contrato-administrativo` | Tipo de contrato previsto na lei de licitações (Licitações (Lei 14.133/2021)) | 17 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | VA-092 (03) | 17.2% |
| 60 | `word-excel-atalhos-recursos` | Word e Excel: atalhos e recursos (Noções de informática) | 8 | Gestão pública | 10: Aux. Adm., Professor, Téc. Controle | 13 | — | 17.3% |
| 61 | `seguranca-trabalho-nrs-epi-epc` | Segurança do trabalho: NRs, EPI e EPC (Segurança do trabalho e NRs) | 30 | Operacional | 7: Agente Coletor de Resíduos, Fiscal de Obras, Lavador de Veículos, Mecânico de Máquinas Pesadas, Pedreiro… | 1 | — | 17.5% |
| 62 | `lei-8080-art7` | Lei 8.080, art. 7º: princípios do SUS (SUS: Leis 8.080 e 8.142/1990) | 17 | Saúde | 6: ACS, Atendente de Farmácia, Enfermeiro, Odontólogo, Psicólogo | 5 | VA-109 (04) | 17.6% |
| 63 | `alfabetizacao-letramento-como-processo-amplo` | Alfabetização e letramento como processo amplo (Alfabetização e letramento) | 14 | Educação | 1: Professor | 9 | — | 17.7% |
| 64 | `brincar-educacao-infantil` | O brincar na educação infantil (Educação infantil) | 14 | Educação | 1: Professor | 9 | — | 17.8% |
| 65 | `requerimento-e-edital` | Documentos do cidadão e da administração (Redação oficial) | 15 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | VA-107 (03) | 17.9% |
| 66 | `como-funciona-recebimento-materiais` | Como funciona o recebimento de materiais (Administração de materiais) | 15 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 18.0% |
| 67 | `administracao-estrutura-estrategia-cultura` | Administração: estrutura, estratégia e cultura (Teoria geral da administração) | 15 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 18.1% |
| 68 | `como-eca-define-crianca-adolescente` | Como o ECA define criança e adolescente (Estatuto da Criança e do Adolescente (ECA)) | 13 | Educação | 2: Educador Social, Professor | 9 | — | 18.2% |
| 69 | `navegadores-outros-servicos-internet` | Navegadores x outros serviços de internet (Noções de informática) | 10 | Saúde | 11: ACS, Aux. Adm., Profissional em TI, Téc. Controle | 7 | — | 18.3% |
| 70 | `que-escola-comunica-ao-conselho` | O que a escola comunica ao Conselho Tutelar (Estatuto da Criança e do Adolescente (ECA)) | 11 | Social | 3: Assistente Social, Educador Social, Professor | 10 | — | 18.4% |
| 71 | `qual-objeto-estudo-didatica` | Qual é o objeto de estudo da Didática (Didática e avaliação) | 13 | Educação | 1: Professor | 9 | — | 18.5% |
| 72 | `niveis-etapas-modalidades-educacao` | Níveis, etapas e modalidades da educação (LDB (Lei 9.394/1996)) | 13 | Educação | 1: Professor | 9 | — | 18.6% |
| 73 | `diretrizes-curriculares-nacionais-educacao-basica` | Diretrizes Curriculares Nacionais da Educação Básica (Legislação educacional) | 13 | Educação | 1: Professor | 9 | — | 18.6% |
| 74 | `folha-retencoes-passivo` | Aumento do passivo com a folha de pagamento (Contabilidade pública) | 17 | Gestão pública | 8: Téc. Controle | 3 | VA-064 (03) | 18.8% |
| 75 | `despesa-extraorcamentaria` | Quando a despesa é extraorçamentária (Contabilidade pública) | 17 | Gestão pública | 8: Téc. Controle | 3 | VA-065 (03) | 18.9% |
| 76 | `posturas-que-melhoram-relacionamento` | Posturas que melhoram o relacionamento (Relações humanas e comunicação no trabalho) | 14 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 19.0% |
| 77 | `como-reconhecer-cada-estagio-piaget` | Como reconhecer cada estágio de Piaget (Desenvolvimento e aprendizagem) | 11 | Saúde | 2: Professor, Psicólogo | 10 | — | 19.1% |
| 78 | `epi-epc` | EPI e EPC: como diferenciar (Segurança do trabalho e NRs) | 29 | Operacional | 6: Agente Coletor de Resíduos, Lavador de Veículos, Mecânico de Máquinas Pesadas, Pedreiro, Vigia | 1 | VA-113 (05) | 19.3% |
| 79 | `lrf-rreo-rgf` | Periodicidade dos relatórios fiscais (Lei de Responsabilidade Fiscal) | 16 | Gestão pública | 8: Téc. Controle | 3 | VA-091 (03) | 19.4% |
| 80 | `areas-conhecimento-ensino-fundamental` | Áreas do conhecimento no Ensino Fundamental (BNCC (Base Nacional Comum Curricular)) | 12 | Educação | 1: Professor | 9 | — | 19.5% |
| 81 | `eixos-estruturantes-educacao-infantil-nas` | Eixos estruturantes da Educação Infantil nas DCNEI (Educação infantil) | 12 | Educação | 1: Professor | 9 | — | 19.6% |
| 82 | `caracteristicas-redacao-oficial` | Características da redação oficial (Redação oficial) | 13 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 19.7% |
| 83 | `prodromos-trabalho-parto-puerperio-linha` | Pródromos, trabalho de parto e puerpério: a linha do tempo (Saúde da mulher) | 12 | Saúde | 8: Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra… | 5 | — | 19.7% |
| 84 | `circulante-nao-circulante` | Empréstimo no balanço: curto prazo, longo prazo e juros (Contabilidade pública) | 15 | Gestão pública | 8: Téc. Controle | 3 | VA-066 (03) | 19.8% |
| 85 | `sus-constituicao-seus-principios` | SUS na Constituição e seus princípios (SUS: princípios e diretrizes) | 14 | Saúde | 5: ACS, Enfermeiro, Odontólogo, Técnico de Enfermagem | 5 | — | 19.9% |
| 86 | `sus-principios` | Os três princípios doutrinários do SUS e o que cada um garante (SUS: princípios e diretrizes) | 23 | Saúde | 5: ACD, Enfermeiro, Odontólogo, Técnico de Enfermagem | 2 | VA-110 (04) | 20.1% |
| 87 | `ganho-peso-gestacao-conforme-imc` | Ganho de peso na gestação conforme o IMC pré-gestacional (Saúde da mulher) | 11 | Saúde | 7: ACS, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra… | 6 | — | 20.2% |
| 88 | `saude-crianca` | Saúde da criança (Saúde da criança) | 15 | Saúde | 4: ACS, Enfermeiro, Técnico de Enfermagem | 5 | — | 20.3% |
| 89 | `fases-basicas-gestao-documentos` | Fases básicas da gestão de documentos (Arquivologia) | 12 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 20.4% |
| 90 | `programas-microsoft-office` | Programas do Microsoft Office (Noções de informática) | 12 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 20.5% |
| 91 | `redacao-oficial` | Redação oficial (Manual da Presidência) (Redação oficial) | 12 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 20.5% |
| 92 | `orcamento-publico` | Orçamento público (Lei 4.320/1964, CF e LRF) (Orçamento público) | 12 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 20.6% |
| 93 | `funcao-social-escola-diversidade` | Função social da escola e diversidade (Fundamentos da educação) | 11 | Educação | 1: Professor | 9 | — | 20.7% |
| 94 | `fases-historia-educacao-brasileira` | As fases da história da educação brasileira (Fundamentos da educação) | 11 | Educação | 1: Professor | 9 | — | 20.8% |
| 95 | `pedagogia-autonomia-paulo-freire` | Pedagogia da Autonomia, de Paulo Freire (Fundamentos da educação) | 11 | Educação | 1: Professor | 9 | — | 20.9% |
| 96 | `definicao-ppp-atencao-aos-detalhes` | Definição do PPP: atenção aos detalhes (Gestão escolar e PPP) | 11 | Educação | 1: Professor | 9 | — | 20.9% |
| 97 | `deveres-proibicoes-servidor-publico` | Deveres e proibições do servidor público (Ética no serviço público) | 11 | Gestão pública | 10: Aux. Adm., Educador Social, Téc. Controle | 4 | — | 21.0% |
| 98 | `lei-do-orcamento` | Lei do orçamento: regras da Lei 4.320/1964 e da Constituição (Contabilidade pública) | 14 | Gestão pública | 8: Téc. Controle | 3 | VA-067 (03) | 21.1% |
| 99 | `simples-nacional-regras-que-mais` | Simples Nacional: regras que mais caem (Direito tributário) | 11 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | — | 21.2% |
| 100 | `contratos-administrativos-lei-14-133` | Contratos administrativos na Lei 14.133/2021 (Licitações (Lei 14.133/2021)) | 11 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 21.3% |
| 101 | `didatica-pratica-docente` | Didática e prática docente (Didática e avaliação) | 10 | Educação | 1: Professor | 9 | — | 21.4% |
| 102 | `projeto-politico-pedagogico` | Projeto Político-Pedagógico (PPP) (Gestão escolar e PPP) | 10 | Educação | 1: Professor | 9 | — | 21.4% |
| 103 | `lingua-inglesa-gramatica-ensino` | Língua inglesa: gramática e ensino (Língua inglesa) | 10 | Educação | 1: Professor | 9 | — | 21.5% |
| 104 | `onde-guardar-produtos-limpeza` | Onde guardar produtos de limpeza (Limpeza e conservação) | 30 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 21.7% |
| 105 | `ist-causadas-por-virus-por` | IST causadas por vírus e por bactérias (Doenças transmissíveis) | 10 | Saúde | 8: Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra… | 5 | — | 21.8% |
| 106 | `direitos-pessoa-com-transtorno-mental` | Direitos da pessoa com transtorno mental na Lei 10.216/2001 (Saúde mental e RAPS) | 18 | Saúde | 4: Enfermeiro, Psicólogo, Técnico de Enfermagem | 3 | — | 21.9% |
| 107 | `modelos-processo-saude-doenca-seus` | Modelos do processo saúde-doença e seus esquemas (Processo saúde-doença) | 20 | Saúde | 3: ACE, ACS, Agente Sanitário | 3 | — | 22.1% |
| 108 | `tipos-violencia-contra-criancas` | Tipos de violência contra crianças (Estatuto da Criança e do Adolescente (ECA)) | 9 | Social | 2: Educador Social, Professor | 9 | — | 22.1% |
| 109 | `funcoes-arquivo` | Funções do arquivo (Arquivologia) | 10 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 22.2% |
| 110 | `correspondencia-comercial-caracteristicas` | Correspondência comercial: características (Redação oficial) | 10 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 22.3% |
| 111 | `extincao-atos-administrativos` | Extinção dos atos administrativos (Atos administrativos) | 10 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 22.3% |
| 112 | `servidores-publicos-estabilidade-estatuto` | Servidores públicos: estabilidade e estatuto (Servidores públicos) | 10 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 22.4% |
| 113 | `distribuicao-de-medicamentos` | Sistemas de distribuição de medicamentos no hospital (Assistência farmacêutica no SUS) | 19 | Saúde | 3: ACS, Atendente de Farmácia, Farmacêutico | 3 | VA-053 (04) | 22.5% |
| 114 | `calculo-de-medicacao` | Volume a aspirar: dose dividida pela concentração (Cálculo de medicação e gotejamento) | 17 | Saúde | 4: ACS, Atendente de Farmácia, Farmacêutico, Médico Veterinário | 3 | VA-069 (04) | 22.7% |
| 115 | `pagamento-parcela-efeito-ativo-passivo` | Pagamento de parcela: efeito no ativo e no passivo (Contabilidade pública) | 12 | Gestão pública | 8: Téc. Controle | 3 | — | 22.7% |
| 116 | `lei-responsabilidade-fiscal` | Lei de Responsabilidade Fiscal (LC 101/2000) (Lei de Responsabilidade Fiscal) | 12 | Gestão pública | 8: Téc. Controle | 3 | — | 22.8% |
| 117 | `procedimentos-enfermagem` | Procedimentos de enfermagem (Procedimentos de enfermagem) | 24 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 23.0% |
| 118 | `papel-bncc-nas-escolas` | O papel da BNCC nas escolas (BNCC (Base Nacional Comum Curricular)) | 9 | Educação | 1: Professor | 9 | — | 23.1% |
| 119 | `lei-n-8-069-1990` | Lei nº 8.069/1990 e outras leis conhecidas (Estatuto da Criança e do Adolescente (ECA)) | 9 | Educação | 1: Professor | 9 | — | 23.1% |
| 120 | `dever-estado-com-educacao-ldb` | O dever do Estado com a educação na LDB (LDB (Lei 9.394/1996)) | 9 | Educação | 1: Professor | 9 | — | 23.2% |
| 121 | `ldb-incumbencias-gestao-formacao` | LDB: incumbências, gestão e formação (Legislação educacional) | 9 | Educação | 1: Professor | 9 | — | 23.3% |
| 122 | `pioneiros-danca-moderna` | Pioneiros da dança moderna (Ensino de arte e dança) | 9 | Educação | 1: Professor | 9 | — | 23.3% |
| 123 | `principios-art-37-termos-inventados` | Princípios do art. 37 e termos inventados (Princípios da administração pública) | 9 | Gestão pública | 10: Aux. Adm., Fiscal de Obras, Téc. Controle | 4 | — | 23.4% |
| 124 | `ppa-ldo-loa-qual-lei` | PPA, LDO e LOA: qual lei traz cada anexo (Lei de Responsabilidade Fiscal) | 11 | Gestão pública | 8: Téc. Controle | 3 | — | 23.5% |
| 125 | `principios-arquivologia` | Princípios da arquivologia (Arquivologia) | 9 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 23.5% |
| 126 | `pioneiras-danca-moderna` | Pioneiras da dança moderna (Ensino de arte e dança) | 8 | Educação | 1: Professor | 9 | — | 23.6% |
| 127 | `doutrina-protecao-integral` | Doutrina da proteção integral (Estatuto da Criança e do Adolescente (ECA)) | 8 | Educação | 1: Professor | 9 | — | 23.6% |
| 128 | `postura-profissional-atendimento` | Postura profissional no atendimento (Atendimento ao público) | 7 | Gestão pública | 11: Aux. Adm., Téc. Controle, Vigia | 5 | — | 23.7% |
| 129 | `padrao-cores-recipientes-lixo` | Padrão de cores dos recipientes de lixo (Gerenciamento de resíduos e coleta seletiva) | 24 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 23.9% |
| 130 | `principios-politica-nacional-promocao-saude` | Princípios da Política Nacional de Promoção da Saúde (Promoção da saúde) | 16 | Saúde | 3: ACE, ACS, Agente Sanitário | 3 | — | 24.0% |
| 131 | `quando-despesa-orcamentaria-tambem-patrimonial` | Quando a despesa é orçamentária e também patrimonial (Contabilidade pública) | 10 | Gestão pública | 8: Téc. Controle | 3 | — | 24.0% |
| 132 | `ligando-agente-ao-nome-doenca` | Ligando o agente ao nome da doença (Doenças transmissíveis) | 10 | Saúde | 4: ACS, Enfermeiro, Técnico de Enfermagem | 5 | — | 24.1% |
| 133 | `tipos-amostragem-auditoria` | Tipos de amostragem em auditoria (Auditoria) | 8 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | — | 24.2% |
| 134 | `objetivos-processo-licitatorio-v-ou` | Objetivos do processo licitatório: V ou F (Licitações (Lei 14.133/2021)) | 8 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 24.2% |
| 135 | `gestao-pessoas` | Gestão de pessoas (Gestão de pessoas) | 8 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 24.3% |
| 136 | `licitacoes-principios-contratos-garantias` | Licitações: princípios, contratos e garantias (Licitações (Lei 14.133/2021)) | 8 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 24.3% |
| 137 | `vias-de-administracao` | Vias de administração: absorção e início de ação (Farmacologia) | 15 | Saúde | 3: ACS, Atendente de Farmácia, Farmacêutico | 3 | VA-077 (04) | 24.5% |
| 138 | `pediatria-quadros-frequentes` | Pediatria: quadros frequentes (Pediatria) | 12 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 24.5% |
| 139 | `ciclos-febre-amarela-silvestre-urbano` | Ciclos da febre amarela: silvestre e urbano (Doenças transmissíveis) | 10 | Saúde | 7: ACE, Agente Sanitário, Médico CG, Médico Ginecologista, Médico Neuropediatra… | 3 | — | 24.6% |
| 140 | `ctb-natureza-infracoes` | Natureza das infrações: leve, média, grave e gravíssima (Legislação de trânsito (CTB)) | 63 | Operacional | 2: Motorista, Operador de Máquinas | 0 | VA-080 (05) | 25.1% |
| 141 | `competencias-gerais-bncc` | Competências gerais da BNCC (BNCC (Base Nacional Comum Curricular)) | 7 | Educação | 1: Professor | 9 | — | 25.1% |
| 142 | `que-psicologia-educacao` | O que é a Psicologia da Educação (Desenvolvimento e aprendizagem) | 7 | Educação | 1: Professor | 9 | — | 25.2% |
| 143 | `gestao-democratica-participacao-comunidade` | Gestão democrática e participação da comunidade (Didática e avaliação) | 7 | Educação | 1: Professor | 9 | — | 25.2% |
| 144 | `como-se-classificam-tendencias-pedagogicas` | Como se classificam as tendências pedagógicas (Fundamentos da educação) | 7 | Educação | 1: Professor | 9 | — | 25.3% |
| 145 | `documentos-educacao-quem-quem` | Documentos da educação: quem é quem (Gestão escolar e PPP) | 7 | Educação | 1: Professor | 9 | — | 25.3% |
| 146 | `divulgacao-trabalho-pedagogico` | Divulgação do trabalho pedagógico (Gestão escolar e PPP) | 7 | Educação | 1: Professor | 9 | — | 25.4% |
| 147 | `principios-orientadores-referencial-curricular-parana` | Princípios orientadores do Referencial Curricular do Paraná (Legislação educacional) | 7 | Educação | 1: Professor | 9 | — | 25.4% |
| 148 | `escola-cidadania-democracia` | Escola, cidadania e democracia (Fundamentos da educação) | 7 | Educação | 1: Professor | 9 | — | 25.5% |
| 149 | `referencial-curricular-parana` | Referencial Curricular do Paraná (BNCC (Base Nacional Comum Curricular)) | 7 | Educação | 1: Professor | 9 | — | 25.5% |
| 150 | `direito-educacao-eca` | Direito à educação no ECA (Estatuto da Criança e do Adolescente (ECA)) | 7 | Educação | 1: Professor | 9 | — | 25.6% |
| 151 | `gramatica-espanhola-pontos-frequentes` | Gramática espanhola: pontos frequentes (Língua espanhola) | 7 | Educação | 1: Professor | 9 | — | 25.6% |
| 152 | `ensino-espanhol-teorias` | Ensino de espanhol: teorias (Língua espanhola) | 7 | Educação | 1: Professor | 9 | — | 25.7% |
| 153 | `higiene-pessoal` | Higiene pessoal (Higiene pessoal) | 21 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 25.8% |
| 154 | `contas-credoras-passivo-pl-receitas` | Contas credoras: Passivo, PL e receitas (Contabilidade pública) | 9 | Gestão pública | 8: Téc. Controle | 3 | — | 25.9% |
| 155 | `adiantamento-servidor-enfoque-patrimonial` | Adiantamento a servidor no enfoque patrimonial (Contabilidade pública) | 9 | Gestão pública | 8: Téc. Controle | 3 | — | 25.9% |
| 156 | `atalhos-edicao-word` | Atalhos de edição no Word (Noções de informática) | 7 | Operacional | 10: Aux. Adm., Motorista, Téc. Controle | 4 | — | 26.0% |
| 157 | `internet-seguranca-backup` | Internet, segurança e backup (Noções de informática) | 7 | Gestão pública | 10: Aux. Adm., Educador Social, Téc. Controle | 4 | — | 26.0% |
| 158 | `loas-nob-suas` | NOB-SUAS: objetivos, princípios organizativos e diretrizes (Política de assistência social (SUAS)) | 18 | Saúde | 3: Assistente Social, Educador Social, Psicólogo | 2 | VA-103 (05) | 26.2% |
| 159 | `primeiros-socorros-avaliacao-condutas` | Primeiros socorros: avaliação e condutas (Primeiros socorros) | 9 | Operacional | 6: ACS, Agente Coletor de Resíduos, Lavador de Veículos, Motorista, Vigia | 4 | — | 26.2% |
| 160 | `fases-vida-reprodutiva-mulher` | Fases da vida reprodutiva da mulher (Saúde da mulher) | 9 | Saúde | 4: ACS, Enfermeiro, Técnico de Enfermagem | 5 | — | 26.3% |
| 161 | `atributos-atencao-primaria` | Atributos da Atenção Primária (Starfield) (Atenção Básica (PNAB)) | 11 | Saúde | 3: ACS, Enfermeiro | 4 | — | 26.4% |
| 162 | `classificacao-decimal-bibliotecas` | Classificação decimal das bibliotecas (Arquivologia) | 7 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 26.4% |
| 163 | `procedimentos-para-obter-evidencia-auditoria` | Procedimentos para obter evidência de auditoria (Auditoria) | 7 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | — | 26.5% |
| 164 | `receita-servico-com-imposto-retido` | Receita de serviço com imposto retido (Contabilidade geral) | 7 | Gestão pública | 9: Fiscal de Tributos, Téc. Controle | 4 | — | 26.5% |
| 165 | `formatacao-documentos-padrao-oficio` | Formatação de documentos no padrão ofício (Redação oficial) | 7 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 26.6% |
| 166 | `vantagens-trabalho-equipe` | Vantagens do trabalho em equipe (Relações humanas e comunicação no trabalho) | 7 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 26.6% |
| 167 | `servidores-publicos-regimes-investidura-posse` | Servidores públicos: regimes, investidura, posse e exercício (Servidores públicos) | 7 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 26.7% |
| 168 | `sindicancia-processo-administrativo-disciplinar` | Sindicância e processo administrativo disciplinar (Servidores públicos) | 7 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 26.7% |
| 169 | `etica-servico-publico` | Ética no serviço público (Decreto 1.171/1994) (Ética no serviço público) | 7 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 26.8% |
| 170 | `logica-programacao` | Lógica e programação (Noções de informática) | 6 | Educação | 2: Professor, Profissional em TI | 9 | — | 26.8% |
| 171 | `constituicao-federal-artigos-196-198` | Constituição Federal: artigos 196 e 198 e o SUS (SUS: princípios e diretrizes) | 9 | Saúde | 5: ACS, Agente Sanitário, Enfermeiro, Farmacêutico | 4 | — | 26.9% |
| 172 | `operacao-credito-por-antecipacao-receita` | Operação de crédito por antecipação de receita (ARO) (Lei de Responsabilidade Fiscal) | 8 | Gestão pública | 8: Téc. Controle | 3 | — | 26.9% |
| 173 | `que-tipo-micro-organismo-cada` | Que tipo de micro-organismo cada vacina combate (Imunização) | 14 | Saúde | 4: ACD, Enfermeiro, Técnico de Enfermagem | 2 | — | 27.0% |
| 174 | `educacao-saude-trabalho-intersetorial` | Educação e saúde: trabalho intersetorial (Educação especial inclusiva) | 6 | Educação | 1: Professor | 9 | — | 27.1% |
| 175 | `bncc-competencias-organizacao` | BNCC: competências e organização (BNCC (Base Nacional Comum Curricular)) | 6 | Educação | 1: Professor | 9 | — | 27.1% |
| 176 | `tempos-modos-verbais-espanhol` | Tempos e modos verbais em espanhol (Língua espanhola) | 6 | Educação | 1: Professor | 9 | — | 27.2% |
| 177 | `pediatria-urgencias-doencas-comuns` | Pediatria: urgências e doenças comuns (Pediatria) | 10 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 27.2% |
| 178 | `reumatologia-principais-doencas` | Reumatologia: principais doenças (Ortopedia e reumatologia) | 10 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 27.3% |
| 179 | `sinan-notificacao-doencas-agravos` | SINAN: notificação de doenças e agravos (Sistemas de informação e e-SUS) | 12 | Saúde | 5: ACE, Agente Sanitário, Enfermeiro, Técnico de Enfermagem | 2 | — | 27.4% |
| 180 | `componentes-computador-perifericos` | Componentes do computador e periféricos (Noções de informática) | 6 | Gestão pública | 10: Aux. Adm., Profissional em TI, Téc. Controle | 4 | — | 27.4% |
| 181 | `sus-leis-principios-organizacao` | SUS: leis, princípios e organização (SUS: Leis 8.080 e 8.142/1990) | 9 | Saúde | 6: Farmacêutico, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 27.5% |
| 182 | `epi-por-parte-do-corpo` | EPIs para cada parte do corpo (Segurança do trabalho e NRs) | 15 | Operacional | 5: Agente Coletor de Resíduos, Lavador de Veículos, Mecânico de Máquinas Pesadas, Vigia | 1 | VA-114 (05) | 27.6% |
| 183 | `que-cada-onda-eletrocardiograma-representa` | O que cada onda do eletrocardiograma representa (Clínica médica) | 7 | Saúde | 7: Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 4 | — | 27.6% |
| 184 | `rastreamento-cancer-mama-mamografia-grupos` | Rastreamento do câncer de mama: mamografia e grupos de risco (Saúde da mulher) | 7 | Saúde | 7: Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 4 | — | 27.7% |
| 185 | `parametros-farmacocineticos-meia-vida-k` | Parâmetros farmacocinéticos: meia-vida, k, clearance e volume (Farmacologia) | 8 | Saúde | 7: Farmacêutico, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra… | 3 | — | 27.8% |
| 186 | `verminoses-seus-nomes-populares` | Verminoses e seus nomes populares (Doenças transmissíveis) | 8 | Saúde | 5: ACE, ACS, Agente Sanitário, Enfermeiro | 4 | — | 27.8% |
| 187 | `tipos-choque-suas-causas` | Tipos de choque e suas causas (Primeiros socorros) | 13 | Operacional | 2: ACS, Motorista | 3 | — | 27.9% |
| 188 | `locais-guarda-materiais` | Locais de guarda de materiais (Administração de materiais) | 6 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 27.9% |
| 189 | `arquivo-conceito-finalidade-funcao` | Arquivo: conceito, finalidade e função (Arquivologia) | 6 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 28.0% |
| 190 | `modalidades-caps-porte-publico-funcionamento` | Modalidades de CAPS: porte, público e funcionamento (Saúde mental e RAPS) | 10 | Saúde | 4: Enfermeiro, Psicólogo, Técnico de Enfermagem | 3 | — | 28.1% |
| 191 | `exames-ferro-anemia-doenca-cronica` | Exames de ferro na anemia da doença crônica (Clínica médica) | 9 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 28.1% |
| 192 | `retocolite-ulcerativa-doenca-crohn` | Retocolite ulcerativa x doença de Crohn (Clínica médica) | 9 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 28.2% |
| 193 | `saldo-provisao-ferias` | Saldo da provisão de férias (Contabilidade geral) | 7 | Gestão pública | 8: Téc. Controle | 3 | — | 28.2% |
| 194 | `custo-medio-saida-estoque` | Custo médio na saída do estoque (Contabilidade geral) | 7 | Gestão pública | 8: Téc. Controle | 3 | — | 28.3% |
| 195 | `demonstracao-variacoes-patrimoniais` | Demonstração das Variações Patrimoniais (DVP) (Contabilidade pública) | 7 | Gestão pública | 8: Téc. Controle | 3 | — | 28.3% |
| 196 | `contratacao-direta-dispensa-inexigibilidade` | Contratação direta: dispensa x inexigibilidade (Licitações (Lei 14.133/2021)) | 7 | Gestão pública | 8: Téc. Controle | 3 | — | 28.4% |
| 197 | `modalidade-para-bens-servicos-comuns` | Modalidade para bens e serviços comuns (Licitações (Lei 14.133/2021)) | 7 | Gestão pública | 8: Téc. Controle | 3 | — | 28.4% |
| 198 | `responsabilidade-farmaceutico-responsavel-tecnico` | Responsabilidade do farmacêutico responsável técnico (Assistência farmacêutica no SUS) | 11 | Saúde | 3: ACS, Atendente de Farmácia, Farmacêutico | 3 | — | 28.5% |
| 199 | `classificacao-residuos-saude` | Classificação dos resíduos de saúde (Gerenciamento de resíduos e coleta seletiva) | 11 | Saúde | 3: ACS, Agente Coletor de Resíduos, Atendente de Farmácia | 3 | — | 28.6% |
| 200 | `nome-generico-comercial-medicamento-referencia` | Nome genérico, comercial e medicamento de referência (Farmacologia) | 9 | Saúde | 3: ACS, Atendente de Farmácia, Técnico de Enfermagem | 4 | — | 28.7% |
| 201 | `autonomia-docente-com-fundamento` | Autonomia docente com fundamento (Didática e avaliação) | 5 | Educação | 1: Professor | 9 | — | 28.7% |
| 202 | `espacos-nao-escolares-atuacao-pedagogo` | Espaços não escolares de atuação do pedagogo (Didática e avaliação) | 5 | Educação | 1: Professor | 9 | — | 28.7% |
| 203 | `tendencias-pedagogicas-que-cada-uma` | Tendências pedagógicas: o que cada uma valoriza (Didática e avaliação) | 5 | Educação | 1: Professor | 9 | — | 28.8% |
| 204 | `altas-habilidades-ou-superdotacao` | Altas habilidades ou superdotação (Educação especial inclusiva) | 5 | Educação | 1: Professor | 9 | — | 28.8% |
| 205 | `conceito-amplo-educacao-ldb` | O conceito amplo de educação na LDB (LDB (Lei 9.394/1996)) | 5 | Educação | 1: Professor | 9 | — | 28.8% |
| 206 | `leis-documentos-educacao-brasileira` | Leis e documentos da educação brasileira (Plano Nacional de Educação (PNE)) | 5 | Educação | 1: Professor | 9 | — | 28.9% |
| 207 | `banco-dados-sql` | Banco de dados e SQL (Noções de informática) | 5 | Educação | 1: Professor | 9 | — | 28.9% |
| 208 | `bncc-curriculos` | BNCC e currículos (BNCC (Base Nacional Comum Curricular)) | 5 | Educação | 1: Professor | 9 | — | 28.9% |
| 209 | `ingles-modais-classes-palavras-voz` | Inglês: modais, classes de palavras e voz passiva (Língua inglesa) | 5 | Educação | 1: Professor | 9 | — | 29.0% |
| 210 | `ldb-pontos-chave` | LDB (Lei 9.394/1996): pontos-chave (LDB (Lei 9.394/1996)) | 5 | Educação | 1: Professor | 9 | — | 29.0% |
| 211 | `vias-administracao-vacinas` | Vias de administração das vacinas (Imunização) | 13 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 29.1% |
| 212 | `concessao-permissao-servico-publico` | Concessão x permissão de serviço público (Direito administrativo) | 6 | Gestão pública | 9: Fiscal de Obras, Téc. Controle | 3 | — | 29.1% |
| 213 | `siglas-doencas-que-ist` | Siglas de doenças: o que é IST? (Doenças transmissíveis) | 6 | Saúde | 7: Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 4 | — | 29.2% |
| 214 | `vacinas-gestacao-que-pode-que` | Vacinas na gestação: o que pode e o que não pode (Imunização) | 6 | Saúde | 7: Enfermeiro, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 4 | — | 29.2% |
| 215 | `limpeza-desinfeccao-esterilizacao-antissepsia-assepsia` | Limpeza, desinfecção, esterilização, antissepsia e assepsia (Biossegurança e central de material e esterilização) | 10 | Saúde | 3: ACD, ACS, Atendente de Farmácia | 3 | — | 29.3% |
| 216 | `dislipidemia-fatores-risco-cardiovascular` | Dislipidemia e fatores de risco cardiovascular (Clínica médica) | 8 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 29.4% |
| 217 | `pancreatite-aguda-causas-evolucao-complicacoes` | Pancreatite aguda: causas, evolução e complicações (Clínica médica) | 8 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 29.4% |
| 218 | `sintomas-cetoacidose-diabetica` | Sintomas da cetoacidose diabética (Clínica médica) | 8 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 29.5% |
| 219 | `excelencia-nos-servicos-publicos` | Excelência nos serviços públicos (Atendimento ao público) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.5% |
| 220 | `licenca-funcionamento-outros-documentos-publicos` | Licença de funcionamento e outros documentos públicos (Atos administrativos) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.5% |
| 221 | `caracteristicas-contrato-administrativo` | Características do contrato administrativo (Direito administrativo) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.6% |
| 222 | `modelos-nuvem-publica-privada-hibrida` | Modelos de nuvem: pública, privada e híbrida (Noções de informática) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.6% |
| 223 | `filosofos-gregos-que-sistematizaram-etica` | Filósofos gregos que sistematizaram a ética (Ética no serviço público) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.7% |
| 224 | `principios-codigos-etica-servidores` | Princípios dos códigos de ética dos servidores (Ética no serviço público) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.7% |
| 225 | `excelencia-servico-publico` | Excelência no serviço público (Atendimento ao público) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.7% |
| 226 | `genero-documentos` | Gênero dos documentos (Arquivologia) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.8% |
| 227 | `planejamento-decisao-nas-organizacoes` | Planejamento e decisão nas organizações (Teoria geral da administração) | 5 | Gestão pública | 9: Aux. Adm., Téc. Controle | 4 | — | 29.8% |
| 228 | `como-conferir-vertical-horizontal-angulo` | Como conferir vertical, horizontal e ângulo na obra (Construção civil) | 12 | Obras/ambiente | 5: Agente Coletor de Resíduos, Lavador de Veículos, Pedreiro, Vigia | 1 | — | 29.9% |
| 229 | `ingredientes-concreto` | Ingredientes do concreto (Construção civil) | 12 | Obras/ambiente | 5: Agente Coletor de Resíduos, Lavador de Veículos, Pedreiro, Vigia | 1 | — | 30.0% |
| 230 | `correcao-lancamento-errado-depreciacao` | Correção de lançamento errado de depreciação (Contabilidade geral) | 6 | Gestão pública | 8: Téc. Controle | 3 | — | 30.0% |
| 231 | `principios-orcamento-publico` | Princípios do orçamento público (Contabilidade pública) | 6 | Gestão pública | 8: Téc. Controle | 3 | — | 30.1% |
| 232 | `bens-publicos-classificacao-regime-juridico` | Bens públicos: classificação e regime jurídico (Direito administrativo) | 6 | Gestão pública | 8: Téc. Controle | 3 | — | 30.1% |
| 233 | `regras-lrf-sobre-receita-credito` | Regras da LRF sobre receita, crédito e orçamento (Lei de Responsabilidade Fiscal) | 6 | Gestão pública | 8: Téc. Controle | 3 | — | 30.1% |
| 234 | `estatuto-provimento-nacionalidade-cargo-publico` | Estatuto: provimento, nacionalidade e cargo público (Servidores públicos) | 6 | Gestão pública | 8: Téc. Controle | 3 | — | 30.2% |
| 235 | `mecanismos-anti-hipertensivos` | Mecanismos dos anti-hipertensivos (Farmacologia) | 7 | Saúde | 6: Farmacêutico, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 30.2% |
| 236 | `unidades-medida-sinais-vitais` | Unidades de medida dos sinais vitais (Procedimentos de enfermagem) | 12 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 30.3% |
| 237 | `terminologia-saude` | Terminologia em saúde (Terminologia em saúde) | 12 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 30.4% |
| 238 | `suspensao-extincao-exclusao` | Suspensão, extinção e exclusão do crédito tributário (Direito tributário) | 28 | Gestão pública | 1: Fiscal de Tributos | 1 | VA-071 (03) | 30.6% |
| 239 | `funcoes-farmacia-hospitalar` | Funções da farmácia hospitalar (Assistência farmacêutica no SUS) | 9 | Saúde | 3: ACS, Atendente de Farmácia, Farmacêutico | 3 | — | 30.7% |
| 240 | `legislacao-farmaceutica` | Legislação farmacêutica (Legislação farmacêutica) | 9 | Saúde | 3: ACS, Atendente de Farmácia, Farmacêutico | 3 | — | 30.7% |
| 241 | `armazenamento-conservacao-medicamentos` | Armazenamento e conservação de medicamentos (Assistência farmacêutica no SUS) | 10 | Saúde | 2: ACS, Atendente de Farmácia | 3 | — | 30.8% |
| 242 | `nr-32-seguranca-nos-servicos` | NR-32: segurança nos serviços de saúde (Segurança do trabalho e NRs) | 10 | Saúde | 2: ACS, Atendente de Farmácia | 3 | — | 30.9% |
| 243 | `adornos-objetos-manipulacao-alimentos` | Adornos e objetos na manipulação de alimentos (Higiene e manipulação de alimentos) | 13 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 31.0% |
| 244 | `dor-obstrucao-urinaria-onde-quando` | Dor na obstrução urinária: onde e quando dói (Clínica médica) | 7 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 31.0% |
| 245 | `termos-sobre-feridas-lesoes` | Termos sobre feridas e lesões (Procedimentos de enfermagem) | 11 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 31.1% |
| 246 | `ginecologia-obstetricia-conceitos-basicos` | Ginecologia e obstetrícia: conceitos básicos (Saúde da mulher) | 11 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 31.2% |
| 247 | `familia-registro-civil-trabalho-acs` | Família e registro civil no trabalho do ACS (Atribuições do agente comunitário de saúde) | 11 | Saúde | 1: ACS | 3 | — | 31.2% |
| 248 | `que-previne-chule` | O que previne o chulé (Higiene pessoal) | 12 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 31.3% |
| 249 | `produtos-limpeza-pelo-nome-comercial` | Produtos de limpeza pelo nome comercial (Limpeza e conservação) | 12 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 31.4% |
| 250 | `normas-tecnicas-npt-nho-nbr` | Normas técnicas: NPT, NHO e NBR (Prevenção e combate a incêndio) | 12 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 31.5% |
| 251 | `hepatites-virais-populacoes-transmissao-diagnostico` | Hepatites virais: populações, transmissão e diagnóstico (Doenças transmissíveis) | 6 | Saúde | 6: ACD, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 31.5% |
| 252 | `suas-funcoes-cras-creas` | Objetivos e funções da assistência social (LOAS) (Política de assistência social (SUAS)) | 18 | Social | 2: Assistente Social, Educador Social | 1 | VA-104 (05) | 31.7% |
| 253 | `que-regula-um-codigo-etica` | O que regula um código de ética da enfermagem (Ética profissional na saúde) | 9 | Saúde | 4: Enfermeiro, Nutricionista, Técnico de Enfermagem | 2 | — | 31.7% |
| 254 | `codigo-de-etica-servico-social` | Princípios do Código de Ética do Assistente Social (Ética profissional do serviço social) | 24 | Social | 1: Assistente Social | 1 | VA-115 (05) | 31.9% |
| 255 | `sistema-nacional-vigilancia-sanitaria-tres` | Sistema Nacional de Vigilância Sanitária: as três esferas (Vigilância em saúde) | 14 | Saúde | 3: Agente Sanitário, Enfermeiro | 1 | — | 32.0% |
| 256 | `componentes-risco-auditoria` | Os componentes do risco de auditoria (Auditoria) | 5 | Gestão pública | 8: Téc. Controle | 3 | — | 32.0% |
| 257 | `principios-que-regem-licitacoes-publicas` | Princípios que regem as licitações públicas (Licitações (Lei 14.133/2021)) | 5 | Gestão pública | 8: Téc. Controle | 3 | — | 32.1% |
| 258 | `receita-orcamentaria` | Receita orçamentária (Contabilidade pública) | 5 | Gestão pública | 8: Téc. Controle | 3 | — | 32.1% |
| 259 | `ctb-vias-velocidade` | Velocidade máxima das vias urbanas sem placa (Legislação de trânsito (CTB)) | 34 | Operacional | 2: Motorista, Operador de Máquinas | 0 | VA-081 (05) | 32.4% |
| 260 | `politica-nacional-promocao-saude-diretrizes` | Política Nacional de Promoção da Saúde: diretrizes (SUS: princípios e diretrizes) | 10 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 32.4% |
| 261 | `siab-ficha-acompanhamento-por-grupo` | SIAB: ficha de acompanhamento por grupo (Sistemas de informação e e-SUS) | 10 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 32.5% |
| 262 | `prefixos-usados-saude` | Prefixos usados na saúde (Terminologia em saúde) | 10 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 32.6% |
| 263 | `criterios-para-lista-notificacao-compulsoria` | Critérios para a lista de notificação compulsória (Vigilância em saúde) | 11 | Saúde | 4: ACE, Agente Sanitário, Enfermeiro | 1 | — | 32.7% |
| 264 | `hipertensao-arterial-importancia-causas` | Hipertensão arterial: importância e causas (Clínica médica) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 32.7% |
| 265 | `exames-complementares-rinite-alergica` | Exames complementares na rinite alérgica (Clínica médica) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 32.7% |
| 266 | `sindrome-intestino-irritavel-sinais-alarme` | Síndrome do intestino irritável e sinais de alarme (Clínica médica) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 32.8% |
| 267 | `prevalencia-transtornos-mentais-populacao` | Prevalência dos transtornos mentais na população (Saúde mental) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 32.8% |
| 268 | `sintomas-depressao-que-significa-cada` | Sintomas da depressão: o que significa cada termo (Saúde mental) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 32.9% |
| 269 | `sindromes-abstinencia-seus-riscos` | Síndromes de abstinência e seus riscos (Saúde mental) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 32.9% |
| 270 | `neurologia-sindromes-frequentes` | Neurologia: síndromes frequentes (Neurologia) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 32.9% |
| 271 | `codigo-etica-medica` | Código de Ética Médica (Ética profissional na saúde) | 6 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 33.0% |
| 272 | `anticoncepcao-emergencia-que-quais-hormonios` | Anticoncepção de emergência: o que é e quais hormônios são usados (Saúde da mulher) | 6 | Saúde | 3: ACS, Enfermeiro | 4 | — | 33.0% |
| 273 | `escala-coma-glasgow-faixa-pontuacao` | Escala de Coma de Glasgow: faixa de pontuação (Urgência e emergência) | 9 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 33.1% |
| 274 | `conceitos-planejamento-familiar-conceptivos-contraceptivos` | Conceitos de planejamento familiar: conceptivos e contraceptivos (Saúde da mulher) | 9 | Saúde | 1: ACS | 3 | — | 33.2% |
| 275 | `para-que-serve-visita-domiciliar` | Para que serve a visita domiciliar do ACS (Visita domiciliar) | 9 | Saúde | 1: ACS | 3 | — | 33.2% |
| 276 | `separacao-descarte-residuos` | Separação e descarte de resíduos (Gerenciamento de resíduos e coleta seletiva) | 10 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 33.3% |
| 277 | `zelador-gari-auxiliar-servicos-gerais` | Zelador, gari e auxiliar de serviços gerais (Limpeza e conservação) | 10 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 33.4% |
| 278 | `idade-estatuto-pessoa-idosa` | Idade no Estatuto da Pessoa Idosa (Estatuto da Pessoa Idosa) | 15 | Social | 2: Assistente Social, Educador Social | 1 | — | 33.5% |
| 279 | `caracteristicas-gerais-sifilis` | Características gerais da sífilis (Doenças transmissíveis) | 5 | Saúde | 6: ACD, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 33.5% |
| 280 | `mecanismos-remedios-diabetes` | Mecanismos dos remédios do diabetes (Farmacologia) | 5 | Saúde | 6: Farmacêutico, Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 33.5% |
| 281 | `ctb-definicoes-veiculos` | Definições de veículos no CTB (Legislação de trânsito (CTB)) | 29 | Operacional | 2: Motorista, Operador de Máquinas | 0 | VA-082 (05) | 33.8% |
| 282 | `ctb-sistema-nacional` | Órgãos do Sistema Nacional de Trânsito (Legislação de trânsito (CTB)) | 28 | Operacional | 2: Motorista, Operador de Máquinas | 0 | VA-083 (05) | 34.0% |
| 283 | `prazo-troca-escova-dentes` | Prazo de troca da escova de dentes (Higiene pessoal) | 8 | Operacional | 5: Agente Coletor de Resíduos, Lavador de Veículos, Pedreiro, Vigia | 1 | — | 34.0% |
| 284 | `obrigacao-tributaria` | Obrigação tributária, sujeito passivo e capacidade (Direito tributário) | 19 | Gestão pública | 1: Fiscal de Tributos | 1 | VA-074 (03) | 34.1% |
| 285 | `camadas-utero` | Camadas do útero (Anatomia e fisiologia) | 8 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 34.2% |
| 286 | `siglas-programas-saude-trabalhador` | Siglas de programas em saúde do trabalhador (Saúde do trabalhador) | 8 | Saúde | 3: Agente Sanitário, Psicólogo, Técnico de Enfermagem | 2 | — | 34.3% |
| 287 | `saude-mulher` | Saúde da mulher (Saúde da mulher) | 8 | Saúde | 3: Enfermeiro, Técnico de Enfermagem | 2 | — | 34.3% |
| 288 | `conceito-legal-vigilancia-sanitaria` | Conceito legal de vigilância sanitária (Vigilância em saúde) | 11 | Saúde | 3: ACE, Agente Sanitário, Técnico de Enfermagem | 1 | — | 34.4% |
| 289 | `via-fecal-oral-saneamento` | Via fecal-oral e saneamento (Doenças transmissíveis) | 7 | Saúde | 2: ACD, ACS | 3 | — | 34.4% |
| 290 | `cuidados-dispensacao-medicamentos-controlados` | Cuidados na dispensação de medicamentos controlados (Legislação farmacêutica) | 7 | Saúde | 2: ACS, Atendente de Farmácia | 3 | — | 34.5% |
| 291 | `polipos-vesicula-biliar-quando-operar` | Pólipos de vesícula biliar: quando operar (Clínica cirúrgica) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.5% |
| 292 | `inchaco-uma-perna-so-que` | Inchaço de uma perna só: o que imita trombose (Clínica médica) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.6% |
| 293 | `classificacao-pop-q-prolapso-genital` | Classificação POP-Q do prolapso genital (Ginecologia e obstetrícia) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.6% |
| 294 | `diagnostico-doenca-hemorragica-recem-nascido` | Diagnóstico da doença hemorrágica do recém-nascido (Pediatria) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.6% |
| 295 | `tumores-sistema-nervoso-central-infancia` | Tumores do sistema nervoso central na infância (Saúde da criança) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.7% |
| 296 | `gravidez-ectopica-quando-tratamento-clinico` | Gravidez ectópica: quando o tratamento clínico é possível (Saúde da mulher) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.7% |
| 297 | `pre-eclampsia-sinais-gravidade-conduta` | Pré-eclâmpsia: sinais de gravidade e conduta (Ginecologia e obstetrícia) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.7% |
| 298 | `saude-mental-depressao-ansiedade-tea` | Saúde mental: depressão, ansiedade e TEA (Saúde mental) | 5 | Saúde | 5: Médico CG, Médico Ginecologista, Médico Neuropediatra, Médico Pediatra | 3 | — | 34.8% |
| 299 | `que-pode-ser-dividido-nos` | O que pode ser dividido nos cuidados com o cabelo (Higiene pessoal) | 9 | Operacional | 4: Agente Coletor de Resíduos, Lavador de Veículos, Vigia | 1 | — | 34.8% |
| 300 | `zoonoses-tipo-agente-que-causa` | Zoonoses e o tipo de agente que as causa (Doenças transmissíveis) | 5 | Saúde | 3: ACS, Enfermeiro | 4 | — | 34.9% |
