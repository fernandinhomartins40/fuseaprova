/**
 * Push do Intensivão (plano I5), uma vez por dia por tipo (o cron roda 1x ao dia, como o e-mail de volta):
 * - 7h  "Seu plano de hoje: N questões" (N = meta do dia);
 * - 20h "Falta pouco para fechar o dia do Intensivão", só para quem não fechou o dia.
 * Só quem tem acesso, notificações e lembrete ligados, inscrição de push, marca 'fuse', conta ativa e o
 * concurso dentro da janela do intensivão (a mesma regra de `intensivoDoConcurso`, da API). Leva a /intensivao.
 */
import { and, count, eq, inArray, isNotNull, isNull, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { diaSP, diferencaDias, faseIntensivo, JANELA_INTENSIVO, metaDoDia, somarDias } from '@fuse/shared';
import type { Db, Log } from '../util.js';
import { contarRevisoesVencidas, type EnviadorPush } from './lembretes.js';

const { usuarios, concursos, pushInscricoes, intensivoDias, questoes, secoes, unidades, tentativas } = schema;

export type TipoPushIntensivo = 'manha' | 'noite';

export interface ResultadoIntensivo {
  candidatos: number;
  enviados: number;
  inscricoesRemovidas: number;
}

/**
 * Meta de hoje. shortcut: a tela usa só os temas não fortes e o foco do cargo (API); aqui são as questões
 * novas da trilha do concurso + revisões vencidas. Quase sempre dá o mesmo teto/piso; unificar ao expor
 * a meta da API ao worker.
 */
async function metaDe(db: Db, u: { id: string; concursoId: string | null }, dias: number, agora: Date): Promise<number> {
  const [novas] = await db
    .select({ n: count() })
    .from(questoes)
    .where(
      and(
        eq(questoes.status, 'publicada'),
        inArray(
          questoes.assuntoId,
          db
            .select({ id: secoes.assuntoId })
            .from(secoes)
            .innerJoin(unidades, eq(unidades.id, secoes.unidadeId))
            .where(eq(unidades.concursoId, u.concursoId!)),
        ),
        sql`not exists (select 1 from ${tentativas} t where t.usuario_id = ${u.id} and t.questao_id = ${questoes.id})`,
      ),
    );
  return metaDoDia(Number(novas?.n ?? 0) + (await contarRevisoesVencidas(db, u.id, agora)), dias);
}

export async function enviarPushIntensivo(
  db: Db,
  enviador: EnviadorPush,
  tipo: TipoPushIntensivo,
  agora: Date,
  log?: Log,
): Promise<ResultadoIntensivo> {
  const hoje = diaSP(agora);
  const linhas = await db
    .select({
      id: usuarios.id,
      concursoId: usuarios.concursoId,
      dataProva: concursos.dataProva,
      inicio: concursos.intensivoInicio,
    })
    .from(usuarios)
    .innerJoin(concursos, eq(concursos.id, usuarios.concursoId))
    .where(
      and(
        eq(usuarios.marca, 'fuse'),
        eq(usuarios.acesso, true),
        eq(usuarios.notificacoes, true),
        isNotNull(usuarios.lembreteHora),
        isNull(usuarios.excluidoEm),
        isNull(usuarios.bloqueadoEm),
        eq(concursos.intensivoLigado, true),
        isNotNull(concursos.dataProva),
      ),
    );
  const fechados = new Set(
    tipo === 'noite' && linhas.length
      ? (
          await db
            .select({ id: intensivoDias.usuarioId })
            .from(intensivoDias)
            .where(and(eq(intensivoDias.dia, hoje), isNotNull(intensivoDias.fechadoEm)))
        ).map((f) => f.id)
      : [],
  );
  const r: ResultadoIntensivo = { candidatos: 0, enviados: 0, inscricoesRemovidas: 0 };
  for (const u of linhas) {
    const dias = diferencaDias(u.dataProva!, hoje);
    const janela = diferencaDias(u.dataProva!, u.inicio ?? somarDias(u.dataProva!, -JANELA_INTENSIVO));
    const fase = faseIntensivo(dias, janela);
    // Véspera e dia da prova não têm questões a cumprir: sem push.
    if (fase === 'fora' || fase === 'vespera' || fase === 'prova') continue;
    if (tipo === 'noite' && fechados.has(u.id)) continue;
    const inscricoes = await db.select().from(pushInscricoes).where(eq(pushInscricoes.usuarioId, u.id));
    if (!inscricoes.length) continue;
    r.candidatos++;
    const payload = JSON.stringify(
      tipo === 'manha'
        ? { titulo: 'Intensivão', corpo: `Seu plano de hoje: ${await metaDe(db, u, dias, agora)} questões`, url: '/intensivao', tag: 'intensivo-manha', tipo: 'intensivo' }
        : { titulo: 'Intensivão', corpo: 'Falta pouco para fechar o dia do Intensivão', url: '/intensivao', tag: 'intensivo-noite', tipo: 'intensivo' },
    );
    let algum = false;
    for (const i of inscricoes) {
      const res = await enviador.enviar(i, payload);
      if (res.ok) algum = true;
      else if (res.expirada) {
        await db.delete(pushInscricoes).where(eq(pushInscricoes.id, i.id));
        r.inscricoesRemovidas++;
      } else log?.warn({ usuarioId: u.id }, 'falha ao enviar push do intensivão');
    }
    if (algum) r.enviados++;
  }
  return r;
}
