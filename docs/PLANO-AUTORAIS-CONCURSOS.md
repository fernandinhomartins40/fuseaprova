# Plano: autorais no estilo da banca para os concursos fechados (D82)

Decisão do dono em 18/12/2026: cargo que não alcança 200 questões da profissão só com provas da banca é completado com questões **autorais do Fuse Aprova**, no estilo da banca e com fontes reais. Ordem: concursos com prova mais próxima primeiro.

## Fila (prova mais próxima primeiro)
1. Sete Barras-SP (INDEPAC, 10/01), Irapuã-SP PS (INDEPAC, 17/01), Imbuia-SC (SC Treinamentos, 17/01), Braço do Trombudo-SC (Actio, 17/01)
2. Paraíso-SP (GL Consultoria, 17/01), União do Oeste-SC (Fucap, 17/01), Sengés-PR Guarda (UniFil, 17/01)
3. Penápolis-SP, Paiçandu-PR, Itaguajé-PR, Costa Rica-MS, Borborema-SP, Curitibanos-SC, Câmara de Pinhão-PR, Riqueza-SC, Divinolândia-SP, CIM-AMFRI, Nova Aliança do Ivaí, Salto do Lontra (até 31/01)
4. Os demais (fevereiro em diante): Balneário Camboriú, Sapucaia do Sul, Itu, Cláudio, Birigui, Santa Teresa, Cachoeiro, Defensoria DF, Mesópolis, Piranguinho, CONISCA, Piratini, São Gonçalo

## Passos por concurso
1. **Temas do edital por cargo** (`temasDoEdital` no pacote): ligar cada tema do conteúdo programático aos slugs de assunto do app. Corrige o aviso D81.
2. **Quanto falta**: `concurso:auditar` dá as questões da profissão de cada cargo; a meta é 200. Priorizar os cargos com mais vagas.
3. **Fontes**: só confiáveis e citadas em cada questão (lei e artigo no site oficial, Planalto, diário oficial do município, normas técnicas, manuais do Ministério da Saúde/Educação, o próprio edital). Nunca copiar nem adaptar questão de banca nenhuma.
4. **Estilo da banca**: imitar formato (4 ou 5 alternativas), extensão do enunciado e tipo de cobrança das questões reais da banca que já estão no banco.
5. **Arquivos**: `dados/autorais/<slug>/<assunto>.json` no formato de `dados/autorais/comuns/*.json` (enunciado, alternativas, gabarito, explicação, aula, dica, dicaBolso, fonte, `origem: autoral`, `status: rascunho`), com `cargos` = códigos dos cargos do edital; `assuntosAutorais` no pacote do concurso.
6. **Conferência**: um só gabarito certo, alternativas plausíveis, fonte conferida, tema dentro do edital; testes do shared.
7. **Produção** (coordenador): `autorais:importar dados/autorais/<slug> --concurso <slug> --confirmar`, revisão por amostra, publicar, `concurso:auditar` e abrir a venda dos cargos que passarem.

## Lote 1 (18/12): o que foi feito e como importar
- `temasDoEdital` dos 4 concursos do grupo 1 sai de `dados/editais/gerar_temas.py` (palavra-chave → slug, filtrado pela área do cargo) e fica em `packages/shared/src/editais/<pasta>/temas.ts`; os geradores de pacote importam `temas.ts` e `autorais.ts` quando existem.
- As autorais reaproveitam assuntos que já existem (LDB, ECA, BNCC, SUAS...), com chaves iguais em todos os pacotes (`packages/shared/src/editais/autoraisEducacao.ts`). Importar a mesma pasta com outro `--concurso` só cria a seção na trilha daquele concurso, sem duplicar questão.
- Importação (rascunho, revisar e publicar):
  - `dados/autorais/sete-barras-sp-2026` (educacao + suas): `--concurso sete-barras-sp-2026` e `--concurso irapua-sp-2026`
  - `dados/autorais/sete-barras-sp-2026/educacao`: `--concurso braco-do-trombudo-sc-2026`
  - `dados/autorais/sete-barras-sp-2026/suas`: `--concurso imbuia-sc-2026`
