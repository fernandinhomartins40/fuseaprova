# Biblioteca de autorais por profissão (D82, D86)

Questões **autorais** que servem à mesma profissão em vários concursos. Um arquivo por assunto: `<chave>.json`, com a chave começando em `bib-`. Quem estuda cada assunto está em `packages/shared/src/editais/biblioteca.ts` (por profissão), não no arquivo.

## Regras do conteúdo
1. **Autoral de verdade.** Nunca copiar nem adaptar questão de banca, e nunca dizer que caiu em prova.
2. **Fonte real e conferida** em cada questão: lei com artigo (Planalto), norma (NR, RDC, NBC, MCASP), manual do Ministério ou do conselho. Conferir na internet o artigo, o número e o prazo que não forem certeza. Lei alterada: usar o texto em vigor em dezembro de 2026. Na dúvida, trocar a questão.
3. **Um só gabarito certo**; as outras quatro erradas por motivo claro e plausíveis. Nada de "todas as anteriores". Alternativas de tamanho parecido: a certa não pode ser sempre a maior.
4. **Nada de município, estado ou banca no texto**: a questão vale para qualquer cidade. Sem lei municipal.
5. **Dentro do que os editais pedem** (`dados/editais/<slug>/edital.json`, campo `especificos` dos cargos da profissão). Dar mais questões aos temas que mais se repetem.
6. Português do Brasil, com acentos. Enunciado direto, no estilo de prova municipal: conceito, aplicação em situação do dia a dia, "assinale a correta/incorreta", itens I, II e III. Sem repetir a mesma ideia com outras palavras.
7. Dificuldade: cerca de 35% nível 1, 45% nível 2 e 20% nível 3. Gabaritos espalhados entre A e E.

## Formato
```json
{
  "assunto": "bib-contabil-lei-4320",
  "nome": "Contabilidade pública: Lei 4.320/1964",
  "cargos": "todos",
  "status": "rascunho",
  "origem": "autoral",
  "questoes": [
    {
      "enunciado": "...",
      "alternativas": [{"letra": "A", "texto": "..."}, {"letra": "B", "texto": "..."}, {"letra": "C", "texto": "..."}, {"letra": "D", "texto": "..."}, {"letra": "E", "texto": "..."}],
      "gabarito": "C",
      "explicacao": "Por que a certa é certa e onde as outras erram (2 a 4 frases).",
      "aula": {"titulo": "...", "texto": "2 a 4 frases com **destaques**", "exemplos": [], "macete": "...", "atencao": "..."},
      "dica": "Ajuda sem entregar a resposta.",
      "dicaBolso": "Frase curta para decorar.",
      "fonte": "Lei nº 4.320/1964, art. 35 (planalto.gov.br).",
      "dificuldade": 2
    }
  ]
}
```
`nome` é o título que o aluno vê na trilha: curto e claro. De 20 a 45 questões por arquivo.

## Conferência
`python -I -X utf8 dados/autorais/biblioteca/conferir.py [chave...]` tem de terminar com `OK`. Depois, reler cada questão sem olhar o gabarito, responder e comparar.
