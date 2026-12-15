ALTER TYPE "public"."tipo_sessao_estudo" ADD VALUE 'intensivo';--> statement-breakpoint
CREATE TABLE "intensivo_dias" (
	"usuario_id" uuid NOT NULL,
	"dia" date NOT NULL,
	"blocos_feitos" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"fechado_em" timestamp with time zone,
	CONSTRAINT "intensivo_dias_usuario_id_dia_pk" PRIMARY KEY("usuario_id","dia")
);
--> statement-breakpoint
ALTER TABLE "concursos" ADD COLUMN "intensivo_inicio" date;--> statement-breakpoint
ALTER TABLE "concursos" ADD COLUMN "intensivo_ligado" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "intensivo_dias" ADD CONSTRAINT "intensivo_dias_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;