CREATE TABLE "amostras_cpf" (
	"cpf_hmac" text PRIMARY KEY NOT NULL,
	"questoes" integer NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "usuarios" ADD COLUMN "amostra_herdada" integer DEFAULT 0 NOT NULL;