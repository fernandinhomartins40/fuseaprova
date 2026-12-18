CREATE TABLE "incidencia_assunto" (
	"banca" text NOT NULL,
	"assunto_id" uuid NOT NULL,
	"area" text DEFAULT '' NOT NULL,
	"aparicoes" integer NOT NULL,
	"provas" integer NOT NULL,
	"percentil" real NOT NULL,
	CONSTRAINT "incidencia_assunto_banca_assunto_id_area_pk" PRIMARY KEY("banca","assunto_id","area")
);
--> statement-breakpoint
CREATE TABLE "incidencia_questao" (
	"questao_id" uuid NOT NULL,
	"banca" text NOT NULL,
	"provas" integer NOT NULL,
	"por_profissao" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"ultimo_ano" integer,
	CONSTRAINT "incidencia_questao_questao_id_banca_pk" PRIMARY KEY("questao_id","banca")
);
--> statement-breakpoint
ALTER TABLE "incidencia_assunto" ADD CONSTRAINT "incidencia_assunto_assunto_id_assuntos_id_fk" FOREIGN KEY ("assunto_id") REFERENCES "public"."assuntos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "incidencia_questao" ADD CONSTRAINT "incidencia_questao_questao_id_questoes_id_fk" FOREIGN KEY ("questao_id") REFERENCES "public"."questoes"("id") ON DELETE cascade ON UPDATE no action;