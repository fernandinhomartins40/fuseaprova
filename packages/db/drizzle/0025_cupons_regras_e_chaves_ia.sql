CREATE TABLE "chaves_ia" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nome" text NOT NULL,
	"prefixo" text NOT NULL,
	"hash" text NOT NULL,
	"permissoes" text[] NOT NULL,
	"criado_por" uuid NOT NULL,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL,
	"ultimo_uso_em" timestamp with time zone,
	"revogada_em" timestamp with time zone,
	CONSTRAINT "chaves_ia_hash_unique" UNIQUE("hash")
);
--> statement-breakpoint
ALTER TABLE "cupons" ADD COLUMN "valido_de" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "cupons" ADD COLUMN "vale_pix" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "cupons" ADD COLUMN "vale_cartao" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "cupons" ADD COLUMN "valor_cartao" integer;--> statement-breakpoint
ALTER TABLE "cupons" ADD COLUMN "um_por_aluno" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "cupons" ADD COLUMN "emails" text[];--> statement-breakpoint
ALTER TABLE "chaves_ia" ADD CONSTRAINT "chaves_ia_criado_por_usuarios_id_fk" FOREIGN KEY ("criado_por") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;