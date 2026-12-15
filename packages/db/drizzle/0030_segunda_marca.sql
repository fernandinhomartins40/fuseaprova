CREATE TYPE "public"."marca" AS ENUM('fuse', 'apostila');--> statement-breakpoint
ALTER TYPE "public"."produto_pedido" ADD VALUE 'apostila_online';--> statement-breakpoint
CREATE TABLE "apostila_respostas" (
	"usuario_id" uuid NOT NULL,
	"questao_id" uuid NOT NULL,
	"acertou" boolean NOT NULL,
	"respondida_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "apostila_respostas_usuario_id_questao_id_pk" PRIMARY KEY("usuario_id","questao_id")
);
--> statement-breakpoint
ALTER TABLE "usuarios" DROP CONSTRAINT "usuarios_email_unique";--> statement-breakpoint
ALTER TABLE "usuarios" DROP CONSTRAINT "usuarios_cpf_unique";--> statement-breakpoint
ALTER TABLE "usuarios" ADD COLUMN "marca" "marca" DEFAULT 'fuse' NOT NULL;--> statement-breakpoint
ALTER TABLE "apostila_respostas" ADD CONSTRAINT "apostila_respostas_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "apostila_respostas" ADD CONSTRAINT "apostila_respostas_questao_id_questoes_id_fk" FOREIGN KEY ("questao_id") REFERENCES "public"."questoes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "usuarios_marca_email_uq" ON "usuarios" USING btree ("marca","email");--> statement-breakpoint
CREATE UNIQUE INDEX "usuarios_marca_cpf_uq" ON "usuarios" USING btree ("marca","cpf");