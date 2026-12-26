-- Lista de questões do admin (ordem padrão: mais novas): lia as 590 mil questões para mostrar 50
-- (9 s com o cache quente, mais de 30 s sem ele).
CREATE INDEX IF NOT EXISTS "questoes_atualizado_idx" ON "questoes" USING btree ("atualizado_em" DESC NULLS FIRST);
