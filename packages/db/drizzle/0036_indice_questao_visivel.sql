-- Índice de cobertura para "questão visível" (status + prova) com as colunas que a trilha, o simulado e a
-- auditoria leem. Com as 590 mil questões da Quest, a busca das candidatas de um cargo lia 2,6 GB do
-- disco (146 s); com o índice, só o índice (1,1 s). Criado antes na produção com CONCURRENTLY.
CREATE INDEX IF NOT EXISTS "questoes_visivel_cobertura_idx" ON "questoes" ("status", "prova_origem_id") INCLUDE ("disciplina_id", "assunto_id", "areas", "id");
