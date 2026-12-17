# Plano: vários concursos no app, sem confundir o aluno

Pedido do dono em 17/12/2026. Fluxo visual: artefato "Fuse Aprova: fluxo com vários concursos" (6 telas de celular).

## 1. Regras que não mudam

| Regra | O que quer dizer |
|---|---|
| Uma compra = um concurso | O aluno paga cada concurso. O acesso vale até a homologação daquele concurso ou 24 meses (D21, D33). Não existe plano anual. |
| Uma banca por concurso | O concurso da banca X só mostra questões de provas da banca X (D58 e regra do dono de 16/12). |
| Cargo certo | No conteúdo específico, o aluno só vê questões de provas da profissão do cargo dele (D46, D64). Médico generalista não vê dentista nem especialista. |
| Palmital não muda | Quem já pagou Palmital continua igual. O teste de não regressão (D57) nunca é apagado. |
| Concurso só vende pronto | Um concurso só abre para venda depois de passar na auditoria de cargos (seção 5). |
| Quest só no Fuse Aprova | Questões da Quest não vão para a Apostila Certa e não ganham explicação de IA até o suporte da Quest confirmar. |

## 2. Experiência do aluno (as 6 telas)

| Tela | O que mostra | Para não confundir |
|---|---|---|
| 1. Escolha seu concurso | Cartões com brasão, "Prefeitura de X – UF", banca, data da prova e prazo das inscrições. Busca por cidade e filtro por estado. | Nome sempre completo (Prefeitura ou Câmara, cidade e UF). Concurso sem material suficiente aparece como "Em preparação · avise-me" e não vende. |
| 2. Página do concurso | Brasão grande, número do edital, banca, data da prova, quantidade de cargos, o que o aluno recebe e o preço. | Nada de outro concurso nessa tela. |
| 3. Qual é o seu cargo? | Só os cargos do edital daquele concurso, separados por nível, com quantas questões da profissão temos. | Ao tocar no cargo, sobe a caixa "Você vai estudar para Enfermeiro no concurso da Prefeitura de Itapema". Cargo com pouco material fica "Em preparação". |
| 4. Pagamento | Caixa laranja "Você está comprando": brasão, concurso, cargo, banca e data da prova. | O aluno marca "Conferi: é o concurso de Itapema" para liberar o Pix. A cobrança e o e-mail saem com o nome do concurso. |
| 5. Início | Faixa fixa no topo com brasão, concurso, cargo e dias até a prova, e o botão "Trocar". | Em toda tela de estudo o aluno vê para qual concurso está estudando. |
| 6. Meus concursos | Os concursos comprados, com o cargo e a validade. "Adicionar outro concurso" com preço de aluno. | Trocar de concurso pede confirmação. XP e ofensiva continuam; trilha, simulado e revisão passam a ser do outro concurso. |

**Brasão:** o brasão é símbolo oficial do município. Para não parecer curso oficial:
- usar só o brasão, nunca a logo de gestão da prefeitura;
- manter em todas as telas de venda o aviso "Curso preparatório independente, sem vínculo com a prefeitura ou com a banca";
- seguir a regra das campanhas: "curso preparatório pra você passar no concurso da Prefeitura de X", nunca "curso da Prefeitura".

A Apple costuma recusar apps que parecem oficiais. Por isso, no app nativo o aviso aparece também nas telas 5 e 6. O dono deve confirmar com o jurídico o uso do brasão.

## 3. Compra e acesso

O que **já existe** e continua:
- compra por concurso, com preço cheio no primeiro e preço de aluno nos outros (`precoDoConcurso`, D21);
- validade até a homologação ou 24 meses (D33);
- conteúdo só do concurso ativo e pago (D59);
- app nativo que não vende (D20).

O que **muda**:

| Mudança | Como |
|---|---|
| Situação de venda por concurso | Campo novo no concurso: `em_preparacao`, `vendendo`, `vendas_encerradas` ou `homologado`. A vitrine e o Pix leem dele. A venda fecha na data que o dono definir. |
| Brasão do concurso | Campo novo `brasao` (arquivo em `ARQUIVOS_DIR/brasoes`), cadastrado no painel junto com o concurso. |
| Conferência antes do Pix | Caixa "Você está comprando" e a confirmação obrigatória (tela 4). A descrição da cobrança no Asaas já leva o nome do concurso. |
| Compra no concurso errado | Ação nova no /super: **transferir a compra para outro concurso** em até 7 dias, sem estorno. Fica na auditoria. |
| Trocar de cargo no mesmo concurso | Livre, com confirmação. O preço é do concurso, não do cargo. |
| Faixa do concurso no topo | Componente novo `FaixaConcurso` em todas as telas de estudo. |
| Concurso encerrado | Na homologação o acesso termina (D33); o progresso fica guardado. |

## 4. Como as questões da Quest entram no banco

As 431 mil questões estão no banco privado (`C:\FuseDev\quest-privado\quest.db`). Elas não vão para nenhum repositório.

| Passo | O que faz | Quem faz |
|---|---|---|
| 1. Marcar a origem | `provas_origem.fonte` ganha o valor `quest`. Assim dá para tirar tudo do ar com um comando se a assinatura acabar (termos da Quest). | migração |
| 2. Ligar a questão a todas as provas | Na Quest, a mesma questão aparece em provas de vários cargos. Tabela nova `questoes_provas` (questão × prova), para o foco do cargo enxergar todas as profissões em que ela caiu. | migração |
| 3. Tirar as repetidas | Texto normalizado (sem HTML, acento e espaço) vira uma impressão digital. Questão que já está no app (acervo da FURB, FEPESE, AMEOSC e FAU) não entra de novo. | script local |
| 4. Classificar matéria e assunto | A Quest traz `materia` e `assunto` próprios. Monta-se uma tabela de tradução **por par (matéria, assunto)**, não por questão, para os nossos assuntos. Par sem tradução vai para revisão. | Codex monta, Claude revisa |
| 5. Questões com imagem | Vão para revisão até as imagens serem baixadas e conferidas (D19). | script |
| 6. Gerar o pacote | Pacote no formato do `conteudo:aplicar`, um por banca, gerado no PC do dono, copiado direto para o container e apagado depois. | script local |
| 7. Aplicar em quarentena | A prova entra em `quarentena` (D57): nenhum aluno vê. Sempre `--simular` antes, backup e conferência do hash de Palmital. | Claude, com OK do dono |
| 8. Liberar | Só depois da auditoria do concurso (seção 5), a prova passa para `ativa`. | dono decide |

Sem explicação de IA, a questão aparece com o gabarito oficial e a dica do assunto, até o suporte da Quest confirmar.

## 5. O cargo certo: edital e auditoria

**Para cada concurso, o mesmo trabalho feito em Palmital:**
1. ler o edital: cargos, nível, vagas, conteúdo programático e quantidade de questões por matéria;
2. montar o pacote do edital (`packages/shared/src/editais/<concurso>/`): cargos, área e **profissões de cada cargo**, temas do edital e banca;
3. criar profissões novas quando o cargo pedir (ex.: médico auditor, musicoterapeuta, biomédico). Toda profissão nova tem teste.

**Auditoria automática** (comando novo `concurso:auditar --concurso <slug>`), por cargo:

| Conferência | Para passar |
|---|---|
| Questões da profissão no específico | pelo menos 200, ou o cargo fica "em preparação" |
| Questões de outra profissão no específico | zero (ex.: nenhuma de dentista no médico) |
| Temas do edital cobertos | pelo menos 70% dos temas com 5 ou mais questões |
| Simulado | dá para montar a prova inteira no formato do edital |
| Banca | 100% das questões vêm da banca do concurso |

Depois do comando, Claude confere à mão 20 questões sorteadas de cada cargo. Só então o concurso passa de `em_preparacao` para `vendendo`.

**Como os editais são lidos:** o Codex lê o PDF de cada edital e escreve o rascunho do pacote, seguindo o roteiro `docs/NOVO-CONCURSO.md`. Claude revisa, roda os testes e a auditoria.

## 6. Ordem do trabalho (fila contínua)

| Ordem | O que | Por quê |
|---|---|---|
| 1 | Fazer as mudanças de banco e de tela das seções 3 e 4, com os testes de não regressão de Palmital | Base para todo concurso novo |
| 2 | Importar a FURB e a FAU e auditar Itapema e Palmital | Palmital já vende; Itapema é o mais promissor |
| 3 | Concursos com prova a partir de 31/01, pelo tamanho: Barra do Garças (Selecon), Pinhais (FAFIPA), Tijucas (Univali), Piraquara (Univida), Chapecó e Pareci Novo (Objetiva), Sede Nova e Três Arroios (Fundatec), Quatro Barras (Consulpam), Saudades (Unioeste), Legalle (4 concursos) | Prova mais perto |
| 4 | Fevereiro: BC Guarda, IMA-SC, Lucas do Rio Verde, Guiratinga, Santa Luzia-PB, Simões Filho, Paranaguá, São Jorge do Ivaí, Riqueza, Vitória das Missões, Jesuítas, Brochier | |
| 5 | Março e abril: Santa Luzia-MG (COTEC), Pinhais (14/03), Itu, São José dos Pinhais (AOCP), Extrema (Consulplan), Cláudio e Lagoa Santa (IBGP) | Mais tempo de venda |

Cada concurso só entra na vitrine depois de passar na auditoria. Os de prova em 17/01 ficam de fora, porque não sobra tempo de venda.

## 7. Decisões do dono

| Pergunta | Recomendação |
|---|---|
| Pode usar o brasão (com o aviso de independente)? | Sim, só o brasão, com o aviso, depois de confirmar com o jurídico |
| Até quando cada concurso vende? | Até a véspera da prova |
| Preço por concurso (cheio e de aluno) | Manter o modelo da D21, com os valores da campanha vigente |
| Cargo "em preparação": mostra ou esconde? | Mostra com "avise-me", sem vender |
| Transferir compra feita no concurso errado | Sim, em até 7 dias, pelo /super |

## 8. Riscos

| Risco | Como evitar |
|---|---|
| Questão de outra profissão no cargo | Auditoria por cargo e conferência manual antes de vender |
| Aluno compra o concurso errado | Conferência antes do Pix e transferência pelo /super |
| Questão da Quest sem explicação | Gabarito oficial e dica do assunto; IA só depois da resposta do suporte |
| Fim da assinatura da Quest | `fonte = quest` tira tudo do ar com um comando; apagar em até 30 dias |
| Palmital mudar sem querer | Teste de não regressão (D57), `--simular` e hash de Palmital antes de cada aplicação |
| App nativo parecer oficial | Aviso de independente também no app e nas fichas das lojas |
