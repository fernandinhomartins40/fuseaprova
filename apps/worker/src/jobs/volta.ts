/**
 * "Sentimos sua falta" por e-mail (28/11/2026, pedido do dono), todo dia às 10:00: quem ligou os
 * lembretes de estudo (notificações + horário), tem acesso e está há exatamente 3, 7 ou 14 dias
 * sem estudar recebe um e-mail. Como o job roda uma vez por dia, cada marco sai uma vez só.
 */
import { and, eq, inArray, isNotNull, isNull } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { DIAS_EMAIL_VOLTA, diaSP, diferencaDias, emailVolta, somarDias } from '@fuse/shared';
import type { Db, Log } from '../util.js';
import type { EnviadorEmail } from './comunicacoes.js';
import { contarRevisoesVencidas } from './lembretes.js';

const { usuarios, concursos } = schema;

export interface ResultadoEmailsVolta {
  candidatos: number;
  enviados: number;
  falhas: number;
}

export async function enviarEmailsVolta(
  db: Db,
  d: { email: EnviadorEmail | null; appUrl: string; log?: Log },
  agora: Date,
): Promise<ResultadoEmailsVolta | { desligado: string }> {
  if (!d.email) return { desligado: 'e-mail não configurado' };
  const hoje = diaSP(agora);
  const candidatos = await db
    .select({
      id: usuarios.id,
      nome: usuarios.nome,
      email: usuarios.email,
      ultimoDiaEstudo: usuarios.ultimoDiaEstudo,
      dataProva: concursos.dataProva,
    })
    .from(usuarios)
    .leftJoin(concursos, eq(concursos.id, usuarios.concursoId))
    .where(
      and(
        eq(usuarios.marca, 'fuse'), // D68: a apostila (segunda marca) não recebe nada do Fuse Aprova
        eq(usuarios.acesso, true),
        eq(usuarios.notificacoes, true),
        isNotNull(usuarios.lembreteHora),
        isNull(usuarios.excluidoEm),
        isNull(usuarios.bloqueadoEm),
        inArray(
          usuarios.ultimoDiaEstudo,
          DIAS_EMAIL_VOLTA.map((n) => somarDias(hoje, -n)),
        ),
      ),
    );
  const r: ResultadoEmailsVolta = { candidatos: candidatos.length, enviados: 0, falhas: 0 };
  for (const u of candidatos) {
    const diasParaProva = u.dataProva ? diferencaDias(u.dataProva, hoje) : null;
    const m = emailVolta({
      nome: u.nome,
      dias: diferencaDias(hoje, u.ultimoDiaEstudo!),
      revisoes: await contarRevisoesVencidas(db, u.id, agora),
      diasParaProva,
      appUrl: d.appUrl,
    });
    try {
      await d.email.enviar({ para: u.email, ...m });
      r.enviados++;
    } catch (e) {
      r.falhas++;
      d.log?.warn({ usuarioId: u.id, erro: (e as Error).message }, 'falha no e-mail de volta');
    }
  }
  return r;
}
