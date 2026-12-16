# Plano: Apostila Certa enxuta + produtos dentro do app

Escrito em 15/12/2026, a pedido do dono. Ele quer que a Apostila Certa cubra todo o conteúdo FAU do Fuse Aprova, mas não seja tão completa quanto ele, e que dentro dela haja produtos extras para o aluno ir comprando conforme precisa.

## Por que mudar o que vendemos por R$ 97
Medido na produção em 15/12, com a conta de teste:

| Cargo | Assuntos | Questões que a apostila mostra hoje |
|---|---|---|
| Auxiliar Administrativo | 54 | 2.763 (de 5 a 241 por assunto; mediana 33) |
| Enfermeiro | 63 | 2.686 (de 4 a 241; mediana 28) |

Hoje a apostila mostra praticamente o banco inteiro do Fuse Aprova por R$ 97. Isso canibaliza o plano de R$ 297 e não deixa nada para vender como extra.

## A escada de produtos
Cada degrau custa pouco e resolve uma necessidade que aparece com o estudo. Quem quer tudo vai para o Fuse Aprova.

| Degrau | O que tem | Preço sugerido |
|---|---|---|
| **Apostila do cargo** (base) | Todos os assuntos do edital do cargo, cada um com a aula e **até 8 questões** escolhidas (primeiro as da FAU com fonte, depois as inéditas que têm aula) | R$ 97 |
| **Simulados 10** | 10 provas no formato FAU do cargo, cronometradas, com nota, gabarito comentado e "refazer só os erros" | R$ 29 |
| **Simulados 20** | Igual, 20 provas | R$ 49 |
| **Simulados 30** | Igual, 30 provas | R$ 67 |
| **Intensivão Palmital** | Reta final de 30 dias (abre em 22/01/2027): plano do dia com a meta de questões, foco nos assuntos que mais caem para o cargo, caderno de erros e um simulado por semana. Usa questões **além das 8 da apostila** | R$ 67 |
| **Combo reta final** | Intensivão + Simulados 20 | R$ 97 |

Por que dá para vender sem esvaziar a base: as questões que passam das 8 por assunto ficam para os simulados e para o intensivão. Assim, o que o aluno compra a mais é conteúdo novo de verdade, não repetição.

## Regras
- Cada produto é um pedido Pix próprio no Asaas (`pedidos.produto` novo: `apostila_simulados_10`, `_20`, `_30`, `apostila_intensivo`, `apostila_combo`), com o mesmo webhook, recibo por e-mail e 7 dias de arrependimento.
- **Crédito de simulado:** cada simulado começado gasta 1 crédito. Os créditos não vencem até a prova. Os pacotes somam.
- Os preços ficam em `configuracoes` (como o `preco_apostila_online`). O dono troca pelo painel, sem deploy.
- Nada de assinatura e nada de cobrança automática.
- O Fuse Aprova não muda. Nenhum produto da apostila cita o Fuse.

## Onde a venda aparece (sem incomodar)
1. **Fim de cada matéria** (no placar): "Quer testar como na prova? Faça um simulado do seu cargo".
2. **Tela de matérias:** um cartão "Simulados" com os créditos (ou o botão de comprar) e um cartão "Intensivão" com a contagem para 22/01.
3. **Depois de 3 matérias erradas acima de 50%:** o convite para o intensivão, que trabalha os erros.
4. **E-mail** depois da compra da apostila (só o transacional já existente, com um link). Sem e-mail de marketing sem opt-in.
5. Na landing, uma seção curta "Quer ir além?" depois da oferta, com os extras e o preço.

## Implementação (reaproveitando o Fuse)
- **Base enxuta:** `montarMateria` passa a escolher até 8 questões por assunto, de forma estável (a mesma seleção para todos). As marcações antigas do aluno continuam valendo.
- **Simulados:** usar `servicos/simulado.ts` (montar, andamento, entregar, resultado, refazer) com o escopo da apostila. As questões vêm de fora das 8 do assunto. Telas novas na apostila: lista com os créditos, prova cronometrada e resultado.
- **Intensivão:** usar as regras puras do plano do Fuse (`docs/PLANO-INTENSIVAO.md`) numa versão simples na apostila: plano do dia, caderno de erros e o simulado semanal (que não gasta crédito).
- **Painel do dono (D70):** vendas por produto, créditos por aluno e troca dos preços.
- **Testes:** o 402 de cada produto sem pagamento, o webhook por produto, o crédito gasto uma vez só (dois cliques), o limite de 8 e o e-mail sem o nome Fuse.

## Ordem sugerida
1. Até 18/12, antes de vender: a base enxuta (até 8 por assunto).
2. Logo depois: os pacotes de simulados, a vitrine e a venda no Pix. **Feito (D72, etapa 2).**
3. Até 22/01/2027: o Intensivão e o combo.

## Decisões do dono (15/12/2026)
- Preços: os sugeridos acima, aprovados.
- Base: até 8 questões por assunto, aprovado. Feito no D72.
