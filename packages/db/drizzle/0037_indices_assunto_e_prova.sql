-- Índices de cobertura para o foco do cargo e a auditoria com as 590 mil questões da Quest: a contagem
-- por tema (status + assunto) e as questões de uma lista de provas (questoes_provas) liam o heap do
-- disco (62 s e 4 s num cargo de Itapema); com estes índices, só o índice (1,3 s e 0,2 s).
-- Criados antes na produção com CONCURRENTLY.
CREATE INDEX IF NOT EXISTS "questoes_assunto_cobertura_idx" ON "questoes" ("status", "assunto_id") INCLUDE ("prova_origem_id", "areas", "disciplina_id", "id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "questoes_provas_prova_questao_idx" ON "questoes_provas" ("prova_origem_id", "questao_id");
