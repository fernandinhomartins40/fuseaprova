# Como abrir um concurso novo

Este é o passo a passo para colocar no app um concurso além de Palmital-PR 2026, como diz a D53 em `docs/DECISOES.md`. A regra geral é que **um concurso novo é um pacote de dados**. As regras de foco, trilha, simulado e questões autorais já são as mesmas para todo concurso. O que muda de um concurso para outro é:

- o pacote em `packages/shared/src/editais/<concurso>/`;
- uma linha no registro `EDITAIS`;
- o conteúdo do concurso (autorais e legislação).

Nos exemplos, `<concurso>` é o nome da pasta, como `palmital2026`, e `<slug>` é o `concursos.slug`, como `palmital-pr-2026`. Sempre que o roteiro falar em produção, valem as regras de sempre: backup antes em `C:/Users/fusea/Backups/fuseaprova/` e OK do dono.

## 1. Edital e anexos

1. Baixe o edital, os anexos (requisitos e atribuições, conteúdo programático) e as retificações do site da banca. Guarde em `dados/editais/<slug>/`, como em `dados/editais/palmital-2026/`.
2. Confira o município pelo cabeçalho do edital e pelo CNPJ. Há cidades com o mesmo nome em outro estado, como Palmital-PR e Palmital-SP (veja o 04).
3. Copie `dados/editais/palmital-2026/gerar.py` para a pasta nova e ajuste os nomes dos PDFs e as expressões dos quadros. O script lê o texto do PDF, sem nada digitado à mão, e gera dois arquivos:
   - `packages/shared/src/editais/<concurso>/textos.gerado.ts`, com o quadro de cargos, os requisitos, as atribuições e o conteúdo programático;
   - opcionalmente, o corpus da IA do edital (hoje `apps/api/src/servicos/edital/corpus.gerado.ts`, só de Palmital).

   Rode com `python -I -X utf8 dados/editais/<slug>/gerar.py`.

## 2. Cargos e profissões

Use os arquivos de `packages/shared/src/editais/palmital2026/` como modelo:

- `cargos.ts`: a lista de cargos (código, nome, nível, vagas) a partir de `textos.gerado.ts` e as matérias por nível, com questões e pesos. As regras do "Descubra seu cargo" (requisitos, perguntas) só são necessárias se a ferramenta for aberta para este concurso (veja a seção 10).
- `cargosApp.ts`:
  - `AREA_DO_CARGO_<X>`: a área do app de cada cargo, escolhida pelo conteúdo que já existe em cada área.
  - `PROFISSOES_DO_CARGO_<X>`: as profissões de `packages/shared/src/profissoes.ts` cujas provas alimentam o foco do cargo (D46).
  - `cargosApp<X>()`: os cargos do app, com distribuição e pesos.
- Copie os testes de `cargos.test.ts` e `cargosApp.test.ts`. Eles conferem que todo cargo tem área e pelo menos uma profissão, sem repetir.

Cargo cujo nome não está no pacote usa a profissão pelo nome (`profissaoDoNomeDeCargo`). Cargo sem profissão fica com a área inteira.

## 3. Análise de lacunas

Faça como em `docs/plano-conteudo/03-lacunas-edital-por-cargo.md`:

1. Para cada cargo, liste os itens do conteúdo programático. Eles estão em `textos.gerado.ts`.
2. Numa consulta só de leitura na produção, conte as questões `publicada` por assunto e pela profissão da prova de origem (`provas_origem.cargo` com `profissaoDoNomeDeCargo`).
3. Classifique cada item:
   - **coberto**: 20 questões ou mais;
   - **fraco**: de 1 a 19 questões;
   - **AUSENTE**: nenhuma questão, ou só questões de lei de **outro município**.
4. Grave o relatório em `docs/plano-conteudo/` ou numa pasta do concurso. A lista de AUSENTES e de fracos vira a pauta das autorais (passo 5) e dos vídeos novos (passo 9).

## 4. Legislação municipal

Faça como em `docs/plano-conteudo/04-legislacao-palmital.md`:

1. Busque a Lei Orgânica, o Estatuto dos Servidores, o Código de Obras, o de Posturas e o Tributário, o Plano Diretor, o Zoneamento e o Parcelamento. Use o portal da Prefeitura e da Câmara e o Diário Oficial dos Municípios (AMP, no Paraná).
2. Guarde as cópias em `dados/legislacao/<cidade-uf>/`, com a fonte e o código identificador no cabeçalho dos `.txt`.
3. Confira a versão em vigor (renumerações, alterações, anexos faltando) e anote o que precisa ser pedido à Prefeitura.
4. Não use texto de cidade homônima nem de agregadores que trocam uma lei por outra.

## 5. Questões autorais

1. Escreva os arquivos `dados/autorais/<concurso>/<assunto>.json` no formato do `arquivoAutoralDo` (`packages/shared/src/editais/pacote.ts`):
   - `assunto`, `nome`, `cargos` (`"todos"` ou os códigos do edital) e `questoes`;
   - cada questão traz enunciado, 5 alternativas, gabarito, explicação e `fonte` (lei e artigo).
   - **A fonte nunca é uma prova real da FAU.**
2. Use como chave do assunto `<cidade>-<tema>` nas leis do município, como `palmital-posturas`. O prefixo `<cidade>-` manda o assunto para a unidade própria de leis locais.
3. Assunto que já existe no banco (Regência, PNE...) é reaproveitado: a chave do arquivo aponta para o `slug` antigo.
4. Os modelos são `dados/autorais/palmital/`, `dados/autorais/educacao/` e `dados/autorais/comuns/`.

## 6. O pacote do edital

1. Crie `packages/shared/src/editais/<concurso>/autorais.ts` com `ASSUNTOS_AUTORAIS_<X>`, como em `palmital2026/autorais.ts`. Cada assunto tem `disciplina`, `slug`, `nome` e os `cargos` que o estudam.
2. Crie `packages/shared/src/editais/<concurso>/pacote.ts` com o `PacoteEdital`, seguindo o modelo de `palmital2026/pacote.ts`:

   ```ts
   export const PACOTE_<X>: PacoteEdital = {
     slug: '<slug>', // o concursos.slug
     cargos: CARGOS_<X>,
     areaDoCargo: AREA_DO_CARGO_<X>,
     profissoesDoCargo: PROFISSOES_DO_CARGO_<X>,
     assuntosAutorais: ASSUNTOS_AUTORAIS_<X>,
     unidadeLeisLocais: { prefixo: '<cidade>-', chave: 'trilha:leis-<cidade>', titulo: 'Leis de <Cidade>', area: 'administrativo', ordem: 19 },
     temasDoEdital: TEMAS_DO_EDITAL_<X>, // D54, passo 6b
     bancasDoConcurso: ['<Banca>'], // D58: as bancas cujas provas alimentam o concurso
   };
   ```

3. Crie `index.ts` com `export *` dos arquivos e registre o pacote em `packages/shared/src/editais/index.ts`, com `EDITAIS = [PACOTE_PALMITAL_2026, PACOTE_<X>]`. Se o web for usar os dados do concurso, crie também um subpath em `packages/shared/package.json`, como `./palmital2026`.
4. Copie o teste `palmital2026/autorais.test.ts`. Ele confere que os cargos das regras existem no edital e que todo slug novo é igual à chave.

O município da lei local **não** fica no pacote: é o `municipio` e a `uf` do concurso no banco. Com isso, a regra de "lei municipal de outra cidade" funciona sozinha. A seção sai quando não tem questão de prova do município do concurso.

O que o registro faz sozinho:

- o foco, a trilha e o simulado do concurso usam as profissões e os assuntos autorais dele;
- os assuntos novos de Palmital, como as "Leis de Palmital", somem da trilha do concurso novo;
- os assuntos novos do concurso novo somem da trilha de Palmital;
- o aluno do concurso só vê as questões de prova das bancas de `bancasDoConcurso` e da banca do próprio concurso (D58); as de Palmital (FAU) só aparecem se a FAU estiver na lista;
- o acesso pago é deste concurso: pagar Palmital não libera o concurso novo, e o contrário também vale (D21, D59).

## 6b. Alinhar as trilhas ao edital (D54)

Faça como em `docs/plano-conteudo/05-trilhas-x-edital.md`:

1. **Leia o edital inteiro e os anexos.** Anote, por cargo:
   - o nível;
   - as fases (objetiva, títulos, prática, redação);
   - as questões e o peso de cada disciplina;
   - a nota mínima e o desempate;
   - o conteúdo programático.

   Responda também se o edital indica bibliografia. Distribuição e pesos ficam em `cargos.ts` (`MATERIAS_POR_NIVEL`), e o simulado já os usa.
2. **Crie `editais/<concurso>/trilhas.ts`**, como o `palmital2026/trilhas.ts`:
   - `TEMAS_COMUNS_<X>[nivel]`: os slugs de assunto que o edital pede em Português, Matemática e Gerais;
   - `TEMAS_ESPECIFICOS_<X>[codigo]`: os slugs dos específicos de cada cargo;
   - `TEMAS_DO_EDITAL_<X>`: a junção dos dois.

   Use os slugs das seções do banco (consulta só de leitura) e os das autorais. Documente no comentário o que o edital tem de estranho: cargo sem conteúdo, conteúdo trocado, lei sem tema.
3. **Ligue ao pacote:** ponha `temasDoEdital: TEMAS_DO_EDITAL_<X>` no `PacoteEdital` e copie o `palmital2026/trilhas.test.ts`. O teste confere que todo cargo tem temas e que não há temas repetidos.
4. **Meça antes e depois:**
   - Com uma leitura da produção, compare para cada cargo os temas do edital na trilha, os que faltam na área e os que o foco tirava.
   - Para cada aluno, compare a lição atual antes e depois. Na produção, use o relatório `cli foco:cargo`, que só lê.
   - Registre o resultado no relatório do concurso.

O que o pacote faz sozinho:

- na trilha, os temas do edital vêm primeiro e nada sai;
- o simulado sorteia dos temas do edital quando bastam.

Tema do edital que não existe na área do cargo é pauta de conteúdo (passos 3 e 5).

## 7. O concurso no banco

**Caminho atual (D74):** crie `editais/<concurso>/montagem.ts`, como o de Itapema, registre em `editais/montagens.ts` e rode `pnpm --filter @fuse/api cli concurso:montar --concurso <slug>` (simula) e depois com `--confirmar`. Ele substitui os passos 1 e 2 abaixo.

1. No painel, em `/admin/concursos`, use **Clonar** a partir de Palmital (`adminConcursoClonar`).
   - Informe o slug, o nome, a banca, o órgão, o município e a UF. O `<slug>` tem de ser igual ao do pacote.
   - O clone copia a trilha: unidades, seções e lições apontando para os mesmos assuntos.
   - O clone nasce inativo e `aguardando_edital`.
   - A unidade "Leis de Palmital" vem junto, mas fica fora da trilha: as seções dela são assuntos de outro pacote, e a unidade vazia sai. Se quiser, apague a unidade em `/admin/trilhas`.
2. Cargos do edital:
   - Hoje `pnpm --filter @fuse/api cli edital:palmital` só serve a Palmital (veja a seção 10).
   - Até generalizar, cadastre os cargos em `/admin/cargos` com a área, a distribuição e o conteúdo de `cargosApp<X>()`, e use "Publicar edital" no painel (`publicarEdital`), a mesma regra da CLI.
3. Migração: o importador do passo 8 cria os assuntos, a unidade de leis locais e as seções sozinho (`garantirEstruturaAutoral`). Uma migração de dados como a `packages/db/drizzle/0023_autorais_palmital.sql` só é necessária se a estrutura tiver de existir antes da importação. Nesse caso:
   - use os mesmos ids de `garantirEstruturaAutoral`;
   - acrescente um teste que confira os ids, como o de `apps/api/test/autorais.test.ts`.

## 8. Importar

```bash
# Conferir (não grava nada):
pnpm --filter @fuse/api cli autorais:importar dados/autorais/<concurso> --concurso <slug>
# Gravar como rascunho:
pnpm --filter @fuse/api cli autorais:importar dados/autorais/<concurso> --concurso <slug> --confirmar
# Pacote de questões de provas (D15) na trilha do concurso:
pnpm --filter @fuse/db conteudo:aplicar <pacote.json> --concurso <slug> --simular
```

- Tudo entra como `rascunho`. O dono revisa e publica em `/admin/questoes` (origem autoral).
- O assunto só aparece na trilha com 5 questões publicadas ou mais, e só para os cargos da regra.
- Na produção, rode no container (`docker compose exec api ...`), depois do backup e do OK do dono.
- Depois, rode o relatório `pnpm --filter @fuse/api cli foco:cargo`. Ele mostra, por aluno, as profissões do cargo e se o foco vale, além das questões de lei de outra cidade que saem.

## 9. Videoaulas

Os vídeos servem a qualquer concurso: o vídeo ensina o conceito e não cita a cidade. A exceção são os de legislação e história local, marcados com `"concurso"` na fila (`docs/plano-conteudo/FABRICA-VIDEOS.md`).

1. **Mapear o que já existe:**
   - Rode `python docs/plano-conteudo/gera_mapa_videos.py <pasta-da-exportação>` sobre a exportação só de leitura descrita no topo do script.
   - Inclua no `prof.json` os cargos e as profissões do pacote novo. Hoje o script lê `CARGOS_PALMITAL` e `PROFISSOES_DO_CARGO_PALMITAL`.
   - O mapa `mapa-questao-video.csv` mostra quais questões do concurso novo já têm vídeo (`no-ar`). Basta ligar essas questões ao vídeo, numa migração que troca `questoes.videoaula`, como a B0 do `PLANO.md`.
2. **Gerar a fila dos que faltam:**
   - Os temas sem vídeo e as lacunas do passo 3 (`lacuna-edital`) entram em `fila-videos.json`.
   - Os vídeos de lei local levam `"concurso": "<slug>"`.
   - A prioridade usa os cargos e os alunos do concurso. O peso está na seção "Cobertura de 100%" da `FABRICA-VIDEOS.md`.
   - Depois de escrever roteiros, rode `python docs/plano-conteudo/atualiza_fila.py`.
3. Vídeo só vai para o app depois da aprovação do dono.

## 10. O que ainda é só de Palmital (generalizar quando o segundo concurso chegar)

- **`edital:palmital`** (`apps/api/src/servicos/editalPalmital.ts` e `apps/api/src/cli.ts`):
  - plano, aplicar, publicar e desfazer dos cargos;
  - lê `cargosAppPalmital()`, o slug, a data da prova e os links fixos.
  - Para generalizar, receba o pacote, com `cargosApp`, data e links no pacote, e troque o comando por `edital:aplicar --concurso <slug>`.
- **"Descubra seu cargo" e "Como se inscrever"** (`apps/web/src/telas/edital/`):
  - usam `CARGOS_PALMITAL`, `EDITAL_PALMITAL` e as regras de requisitos;
  - aparecem quando o nome do concurso contém "palmital" (`Aprender.tsx`, `Perfil.tsx`).
  - Para outro concurso, crie as regras no pacote e escolha a tela pelo slug.
- **IA do edital:** `apps/api/src/servicos/edital/ia.ts` e `corpus.gerado.ts`.
- **Redação:** `packages/shared/src/redacao.ts` e `apps/api/src/servicos/redacao/` seguem a Tabela 10.1 de Palmital.
- **Seed e coletor:**
  - `CONCURSO_PALMITAL` em `packages/db/src/seed/dados-base.ts` (só desenvolvimento);
  - `provas_origem.relevancia_palmital` e `relevanciaPalmital` no crawler, a prioridade de importação de provas do PR desde 2022.
- **Lei municipal por assunto inteiro:** se o município do concurso tiver questões em "Realidade municipal" e nos assuntos parecidos, as de outras cidades vêm junto. Nesse caso, passe a filtrar por questão (o `shortcut` está em `ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO`).
