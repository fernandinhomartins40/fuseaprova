# 06 · Plano de 13/12/2026: refazer simulado, achar o conteúdo e fechar as lacunas do edital

Pedido do dono depois do relato de uma aluna (Médico Clínico Geral): refazer simulados, e a história de Palmital "não tem para estudar".

## Diagnóstico

- O app já tem 70 questões publicadas de história e geografia de Palmital e 166 das leis de Palmital.
- A trilha passa por uma matéria comum inteira antes da próxima: Português, depois Matemática, depois Conhecimentos Gerais. Palmital só aparece perto do fim, cerca de 200 lições depois de onde a aluna está.
- O Desempenho não mostra botão de treino nos temas ainda não vistos.
- O simulado só sorteia questões novas. Não existe refazer o mesmo simulado.

## Decisões do dono (13/12/2026)

1. O simulado refeito usa as mesmas questões, com o cronômetro zerado. Mostra a nota, mas **não dá XP nem gemas**.
2. A trilha **alterna** Português, Matemática e Conhecimentos Gerais, como na prova.
3. As questões novas passam pela revisão de especialista, e **o Claude importa e publica**. O dono confere por amostragem.
4. **Todos os cargos** entram, porque pode chegar aluno pagante de qualquer vaga.

## Frentes

### A. Refazer simulado (código)
- Botão REFAZER ESTE SIMULADO no resultado e em "Seus simulados".
- A refeita é um simulado novo, ligado ao original (`refazDe`). Não dá XP, gemas, ofensiva nem conquista.

### B. Encontrar o conteúdo (código)
- **B1:** a tela "Matérias do meu edital" mostra todos os temas que o edital pede do cargo, inclusive os ainda não vistos, com TREINAR.
- **B2:** a trilha intercala as matérias comuns uma seção de cada.

### C. Conteúdo novo (questões autorais)

Regra de isolamento (D64):
- Conteúdo de uma profissão só vai num **tema próprio** (chave nova em `ASSUNTOS_AUTORAIS_PALMITAL`, com os códigos dos cargos). Nunca vai num tema geral da saúde.
- Questão autoral sem prova passa pelo foco só pelo tema.

| Lote | Conteúdo | Cargos | Questões |
|---|---|---|---|
| C1 | Português: ortografia, concordância nominal, gêneros textuais. Matemática: probabilidade e contagem | todos | ~60 |
| C2 | Gerais: geografia do Brasil, ética e cidadania, história do Brasil, ciência e tecnologia, atualidades 2026 (mensal) | todos | ~120 |
| C3 | Ética de cada profissão (CFM, COFEN, CFO, CFN, COFFITO, CFF, CFP, CFMV, CONTER), um tema por conselho | 15 cargos de saúde | ~90 |
| C4 | SUS e saúde coletiva por nível: Leis 8.080 e 8.142, NOB e NOAS, PNAB, PNPS, imunização, doenças crônicas | saúde | ~120 |
| C5 | Enfermagem: cálculo de medicação, saúde mental, saúde do trabalhador, nutrição, visita domiciliar, segurança do paciente, Lei 7.498 | 104, 105, 308 | ~110 |
| C6 | Psicólogo: saúde mental e RAPS. Fisioterapeuta: ortopedia e neurologia | 121, 109 | ~50 |
| C7 | Agente Sanitário: saneamento, meio ambiente, Código de Saúde do PR | 101 | ~40 |
| C8 | Técnico de Controle: SIAFIC, TCE-PR e SIM-AM, planejamento estratégico, projetos | 122 a 129 | ~60 |
| C9 | Fiscal de Tributos: Código Tributário de Palmital, LC 116, LC 123, Lei 8.137 | 108 | ~30 |
| C10 | Farmácia e ACS: farmacotécnica, Portaria 344, RDC 222, Lei 13.021 | 301, 302, 107 | ~30 |
| C11 | Pontuais: Radiologia, Arquiteto (CAU, NBRs), Ambiental, Jornalista, Educador Social, Fono (Lei 8.112), Assistente Social (Lei 12.288), Pedreiro, Mecânico, Auxiliar Administrativo | 1 vaga cada | ~150 |

**Total:** ~850 questões, cada uma com explicação, mini-aula, dica e dica de bolso.

**Esteira:**
- No máximo 2 agentes por vez, em Sonnet.
- Cada lote segue: escrita → revisão de especialista → importação como rascunho → publicação.
- `foco:cargo` roda antes e depois, para conferir que nenhum cargo recebe o tema de outro.

Medida de partida: `06-medicao` (temas do edital com menos de 10 questões por cargo), feita com os dados de produção de 13/12/2026.

## Andamento (14/12/2026)

A sessão de 13/12 parou no limite de uso. A de 14/12 retomou:

- **A e B (código):** prontos, commit c269575 (D65), no ar com o deploy de 14/12. A amostra grátis exata de 20 (D66) foi junto.
- **Apps 1.4.0:** iOS pelo workflow `app-ios.yml` e envio à revisão pela API; Android em AAB para o dono enviar (o Fuse Aprova não está na chave do Google Play).
- **C1:** 4 temas comuns escritos (ortografia 20, concordância nominal 15, gêneros textuais 15, probabilidade 15). Em revisão de especialista.
- **C2:** 4 de 5 escritos (geografia, ética e cidadania, história do Brasil, ciência e tecnologia; 20 cada). Em revisão. **Falta Atualidades (40)**, só com fato confirmado na web.
- **C3:** ética de 12 profissões escrita (118 questões). Em revisão.
- **C4 a C11:** não começados.

Esteira de cada lote:
1. Escrita (os prompts dos lotes C1-C2 e C3 de 13/12 são o modelo).
2. Validador: `cd packages/shared && npx tsx <validar-autorais.ts> <arquivo>`.
3. Revisão de especialista, que gera `REVISAO-ESPECIALISTA.md` na pasta.
4. Importação como rascunho: `pnpm --filter @fuse/api cli autorais:importar <pasta> --confirmar` na produção.
5. Publicação.
6. `foco:cargo` para conferir.

### Atualização de 14/12, madrugada
- **Importadas como rascunho na produção:** 145 de C1/C2 (comuns e 4 temas de Gerais, revisadas: 61 correções) e 114 da ética de 11 conselhos (revisadas: 22 correções). **Falta publicar as 259**. O comando de publicação foi bloqueado pela permissão automática; o dono publica em /admin/questoes (origem autoral, rascunho, publicar em lote) ou libera o comando.
- **Nutrição (8):** segurada. A CFN 856/2026 substitui a 599/2018 a partir de 23/01/2027 (antes da prova). Em reescrita só com pontos iguais nos dois códigos.
- **Atualidades (40):** escrita; em checagem de fatos com as páginas abertas.
- **Temas de C4 a C11:** registrados (commit c0b9e9a, 57 temas). C4 (SUS, 120) em escrita.
- **Próximos:** C5, C6, C7, C8, C9, C10, C11, nessa ordem. Cada lote passa por escrita, validador, revisão de especialista, importação e publicação.

### Atualização de 14/12, manhã
- **Publicadas na produção: 529 autorais novas** (autorais publicadas passaram de 386 para 915):
  - C1 e C2: 185, incluindo Atualidades com checagem de fatos;
  - C3, ética de 12 conselhos: 114, sendo 106 mais as 8 da nutrição reescritas para valer nas CFN 599/2018 e 856/2026;
  - C4, SUS: 120;
  - C5, enfermagem: 110.

  Todas passaram por revisão de especialista. Os relatórios estão em `dados/autorais/*/REVISAO*.md` e `C*-RELATORIO.md`. O `foco:cargo` depois da publicação não mostrou tema fora do cargo.
- **Plano 06 concluído em 14/12: 1.280 autorais publicadas** (365 a mais além das 529 acima):
  - C6 e C7 (psicologia, fisioterapia, sanitarista): 90;
  - C8 e C9 (contabilidade pública, planejamento, tributário): 90;
  - C10 (farmácia e ACS): 50;
  - C11 (9 temas pontuais, 15 cada): 135. A revisão está em `dados/autorais/pontuais/C11-REVISAO-PARTE1.md` e `PARTE2.md`, que listam os pontos conferidos só de memória ou em fonte secundária (NBR 9050, técnica radiológica, BPC). O dono confere por amostragem.

  O `foco:cargo` final deu 29 cargos com foco, 0 sem foco e 0 revisões fora do foco.
