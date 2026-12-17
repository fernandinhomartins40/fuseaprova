CREATE TYPE "public"."venda_concurso" AS ENUM('em_preparacao', 'vendendo', 'vendas_encerradas');--> statement-breakpoint
ALTER TYPE "public"."fonte_coleta" ADD VALUE 'quest';--> statement-breakpoint
CREATE TABLE "questoes_provas" (
	"questao_id" uuid NOT NULL,
	"prova_origem_id" uuid NOT NULL,
	"numero" integer,
	CONSTRAINT "questoes_provas_questao_id_prova_origem_id_pk" PRIMARY KEY("questao_id","prova_origem_id")
);
--> statement-breakpoint
ALTER TABLE "concursos" ADD COLUMN "venda" "venda_concurso" DEFAULT 'em_preparacao' NOT NULL;--> statement-breakpoint
ALTER TABLE "concursos" ADD COLUMN "brasao" text;--> statement-breakpoint
ALTER TABLE "concursos" ADD COLUMN "edital" jsonb;--> statement-breakpoint
ALTER TABLE "questoes" ADD COLUMN "hash_texto" text;--> statement-breakpoint
ALTER TABLE "questoes_provas" ADD CONSTRAINT "questoes_provas_questao_id_questoes_id_fk" FOREIGN KEY ("questao_id") REFERENCES "public"."questoes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "questoes_provas" ADD CONSTRAINT "questoes_provas_prova_origem_id_provas_origem_id_fk" FOREIGN KEY ("prova_origem_id") REFERENCES "public"."provas_origem"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "questoes_provas_prova_idx" ON "questoes_provas" USING btree ("prova_origem_id");--> statement-breakpoint
CREATE INDEX "questoes_hash_texto_idx" ON "questoes" USING btree ("hash_texto");--> statement-breakpoint
-- D77: Palmital já está à venda.
UPDATE "concursos" SET "venda" = 'vendendo' WHERE "slug" = 'palmital-pr-2026';