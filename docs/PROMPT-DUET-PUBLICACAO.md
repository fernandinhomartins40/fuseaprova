# Prompt para o Duet: publicar no Fuse Aprova com segurança (vários concursos)

Cole o texto abaixo no Duet. Ele não depende desta conversa.

---

O Fuse Aprova está **em produção**, com **alunos pagantes** estudando para o concurso da **Prefeitura de Palmital-PR 2026**. A tarefa é levar as questões do acervo nacional (`fuseaprova-acervo`) para o app e transformá-lo num produto de verdade para vários concursos, várias bancas e muitos alunos, **sem mudar nada do que o aluno de Palmital vê hoje**. Escreva tudo em português do Brasil.

Antes de começar, leia no repositório `fuseaprova`:
- `CLAUDE.md`
- `docs/PLANO-EXPANSAO.md`
- `docs/NOVO-CONCURSO.md`
- `docs/DECISOES.md`, nas decisões D33, D46 e D53
- `packages/db/src/schema/tabelas.ts`
- `apps/api/src/servicos/questoes.ts`
- `packages/db/src/cli/conteudo.ts`

## O risco que você precisa entender primeiro

Hoje as questões **não pertencem a um concurso**. Uma questão aparece para **todos os alunos** quando duas coisas são verdade: o `status` dela é `publicada` e a `provas_origem` dela está `ativa` (veja `questaoVisivel()` em `apps/api/src/servicos/questoes.ts`).

A trilha, o treino e o simulado escolhem as questões pelo **assunto**. Por isso, se você publicar 30 mil questões de Português da Vunesp ou do Cebraspe do jeito que o sistema funciona hoje, elas **entram na hora** nas lições e nos simulados de Palmital, cuja banca é a FAU. Isso muda o estilo das questões, o foco por cargo (D46) e as estatísticas dos alunos que já estão pagando.

**Regra de ouro:** nenhuma questão nova fica visível para o aluno de Palmital até existir um filtro por concurso testado. E, depois do filtro, ela só aparece para Palmital se o dono decidir isso explicitamente.

## Etapas, nesta ordem e sem pular nenhuma

### Etapa 1: quarentena (nenhum aluno vê nada mudar)

1. Em `STATUS_PROVA_ORIGEM` (`packages/shared/src/dominio.ts`), acrescente o valor `quarentena`, com uma migração `ALTER TYPE ... ADD VALUE`.
   - A migração só **acrescenta**. Não renomeia nem apaga nada.
2. Toda prova de origem que vier do acervo entra como `quarentena`.
   - Como `questaoVisivel()` só mostra prova `ativa`, nada aparece para os alunos.
   - Ajuste o `conteudo:aplicar` para aceitar `--status-prova quarentena` e usar `quarentena` como padrão quando a banca não for FAU.
3. Não renomeie o enum `origem = 'fau_real'`.
   - Registre em `docs/DECISOES.md` que esse valor passa a significar "questão de prova real de qualquer banca". A banca de cada questão já está em `provas_origem.banca`.
   - Assim não é preciso migrar as 14 mil questões que já existem.
4. Escreva um **teste de não regressão de Palmital**.
   - Use um banco de teste com questões da FAU e de outra banca em quarentena.
   - O teste confere que a trilha, o treino, o simulado e a revisão de um aluno de Palmital devolvem **exatamente** as mesmas questões antes e depois.
   - Esse teste nunca pode ser apagado nem pulado.

### Etapa 2: escopo por concurso

1. Acrescente ao pacote do edital (`PacoteEdital`, D53) o campo **`bancasDoConcurso`**, com as bancas cujas questões alimentam aquele concurso. Para Palmital, o valor é `['FAU-Unicentro']`, o que deixa claro que nada muda por lá.
2. Faça a visibilidade da questão depender do concurso do aluno.
   - Use `usuarios_concursos` e o concurso ativo da sessão.
   - Questão autoral continua aparecendo para todos.
   - Questão de prova real aparece só se a banca dela estiver em `bancasDoConcurso`.
3. Revise cada lugar que escolhe questões e aplique o mesmo filtro:
   - trilha e lições;
   - treino;
   - simulado;
   - revisão espaçada;
   - pacote offline;
   - apostilas;
   - IA do edital;
   - estatísticas do super admin.
   Procure com `grep questaoVisivel` e também por consultas diretas à tabela `questoes`.
4. Faça o cache e o pacote offline usarem a `versaoConteudo` **do concurso**. Assim, publicar questões de um concurso não invalida o cache dos alunos de outro.
5. O teste da etapa 1 continua passando. Acrescente outro: um aluno do concurso X vê as questões das bancas de X e não vê as de Palmital, e o contrário também vale.

### Etapa 3: concurso novo (vários alunos e vários concursos)

1. Siga o `docs/NOVO-CONCURSO.md` para cada concurso novo. Cada concurso é um pacote de dados, nunca um `if` no código.
2. O acesso pago continua **por concurso** (D33): pagar um concurso não libera os outros.
   - Confira que `exigirAcesso` olha o concurso da rota.
   - Escreva um teste: o aluno de Palmital recebe 402 ao abrir o conteúdo de outro concurso.
3. Na tela "Meus concursos", o aluno escolhe o concurso e o cargo. O progresso, o XP, as vidas, a ofensiva e a liga **não podem se misturar** entre concursos de um jeito que mude a situação de quem só está em Palmital.

### Etapa 4: publicar as questões

Cada lote passa por esta sequência. **Só o workflow publica, e só com a aprovação do dono.**

1. **Ensaio local:**
   - restaure um dump recente da produção num container separado;
   - aplique o lote ali;
   - rode o teste de não regressão de Palmital contra esse banco.
2. **Workflow `aplicar.yml` no `fuseaprova-acervo`:**
   - use um *Environment* do GitHub chamado `producao`, com o **dono como revisor obrigatório**, porque ninguém publica sem o clique dele;
   - a chave de deploy da VPS fica só como secret desse Environment;
   - **ordem:**
     1. backup (`pg_dump`) na VPS, guardado em `/root/fuseaprova/backups/`;
     2. `conteudo:aplicar --simular`;
     3. aplicar de verdade, **só inserindo** e com as provas em `quarentena`;
     4. conferir a contagem: o número de questões visíveis para Palmital tem que ser **idêntico** ao de antes;
     5. se a contagem mudou, restaurar o backup automaticamente e falhar.
3. **Lotes pequenos:** no máximo 2 mil questões por execução, e fora do horário de pico, entre 1h e 6h.
4. **Tirar da quarentena** (de `quarentena` para `ativa`) é um passo **separado**, por banca e por concurso, só depois da etapa 2 estar em produção e testada, e com o OK do dono.
5. **Plano de volta:**
   - para sumir com uma prova inteira, troque a `provas_origem` dela para `retirada`;
   - para sumir com uma banca inteira, faça o mesmo em todas as provas dela;
   - em caso de desastre, restaure o backup.

## Proibido

- Alterar, apagar ou republicar questões que já existem, principalmente as da FAU.
- Mudar trilha, cargos, simulado ou textos do concurso de Palmital.
- Fazer deploy ou aplicar algo nos **7 dias antes da prova de Palmital** e no dia da prova. Confira a data em `concursos.data_prova`.
- Gravar no `fuseaprova-acervo`, que é público, qualquer dado de aluno, secret, `.env` ou dump.
- Rodar comandos na VPS fora do workflow aprovado.
- Desligar ou pular testes, ou usar `--no-verify`.

## Como entregar

- Faça commits pequenos e mande um PR para cada etapa no `fuseaprova`, com o resultado do teste de não regressão de Palmital no corpo do PR.
- Abra o PR, mas **não faça o merge**: quem faz o merge é o dono.
- Decisões que são do dono ficam em `fuseaprova-acervo/PARA-O-DONO.md`, por exemplo:
  - se as questões de outras bancas devem aparecer para Palmital;
  - o preço de cada concurso.
