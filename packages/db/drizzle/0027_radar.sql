CREATE TABLE "radar_concursos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"chave" text NOT NULL,
	"fonte_id" uuid,
	"url" text NOT NULL,
	"titulo" text NOT NULL,
	"orgao" text,
	"municipio" text,
	"uf" varchar(2),
	"banca" text,
	"edital_url" text,
	"cargos" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"vagas" integer,
	"salario_max_centavos" integer,
	"inscricoes_ate" date,
	"data_prova" date,
	"disciplinas" text[] DEFAULT '{}'::text[] NOT NULL,
	"cobertura" smallint,
	"nota" smallint,
	"nota_partes" jsonb,
	"status" text DEFAULT 'novo' NOT NULL,
	"concurso_id" uuid,
	"extraido_em" timestamp with time zone,
	"semana" date NOT NULL,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "radar_concursos_chave_unique" UNIQUE("chave"),
	CONSTRAINT "radar_concursos_status_ck" CHECK ("radar_concursos"."status" in ('novo', 'na_fila', 'aberto_no_app', 'descartado')),
	CONSTRAINT "radar_concursos_nota_ck" CHECK ("radar_concursos"."nota" is null or "radar_concursos"."nota" between 0 and 100),
	CONSTRAINT "radar_concursos_cobertura_ck" CHECK ("radar_concursos"."cobertura" is null or "radar_concursos"."cobertura" between 0 and 100)
);
--> statement-breakpoint
CREATE TABLE "radar_fontes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"tipo" text NOT NULL,
	"nome" text NOT NULL,
	"url" text NOT NULL,
	"banca" text,
	"ativa" boolean DEFAULT true NOT NULL,
	"ultima_coleta_em" timestamp with time zone,
	"ultimo_resultado" text,
	"ultimo_erro" text,
	"itens_ultima_coleta" integer DEFAULT 0 NOT NULL,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "radar_fontes_slug_unique" UNIQUE("slug"),
	CONSTRAINT "radar_fontes_tipo_ck" CHECK ("radar_fontes"."tipo" in ('agregador', 'banca', 'pncp', 'diario_oficial')),
	CONSTRAINT "radar_fontes_resultado_ck" CHECK ("radar_fontes"."ultimo_resultado" is null or "radar_fontes"."ultimo_resultado" in ('ok', 'erro', 'bloqueada'))
);
--> statement-breakpoint
ALTER TABLE "radar_concursos" ADD CONSTRAINT "radar_concursos_fonte_id_radar_fontes_id_fk" FOREIGN KEY ("fonte_id") REFERENCES "public"."radar_fontes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "radar_concursos" ADD CONSTRAINT "radar_concursos_concurso_id_concursos_id_fk" FOREIGN KEY ("concurso_id") REFERENCES "public"."concursos"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "radar_concursos_semana_nota_idx" ON "radar_concursos" USING btree ("semana","nota");--> statement-breakpoint
CREATE INDEX "radar_concursos_status_idx" ON "radar_concursos" USING btree ("status");