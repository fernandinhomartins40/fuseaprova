/**
 * Radar de concursos (D61, D62): carga do `fontes.json` do acervo em `radar_fontes`. Usada pelo
 * worker (RADAR_FONTES_ARQUIVO) e pela aba "Fontes" do super admin.
 */
import { and, eq, notInArray, sql } from 'drizzle-orm';
import { FonteRadarArquivo, fonteRadarLegivel } from '@fuse/shared';
import type { BancoDados, Transacao } from '../cliente.js';
import { radarFontes } from '../schema/index.js';

export interface ResumoFontesRadar {
  total: number;
  ativas: number;
  desligadas: number;
}

/**
 * Carrega o `fontes.json` (pelo `id` da fonte). Fonte nova entra ativa se o radar sabe lê-la
 * (lista em HTML de agregador ou banca); PNCP e Diário Oficial entram desligadas. Uma fonte que
 * o super admin desligou continua desligada. Fonte que saiu do arquivo é desligada (o histórico fica).
 */
export async function sincronizarFontesRadar(
  db: BancoDados | Transacao,
  arquivo: unknown,
  agora: Date,
): Promise<ResumoFontesRadar> {
  const lista = FonteRadarArquivo.array().max(500).parse(arquivo);
  const slugs = [...new Set(lista.map((f) => f.id))];
  if (slugs.length !== lista.length) throw new Error('O fontes.json tem ids repetidos.');
  let ativas = 0;
  for (const f of lista) {
    const legivel = fonteRadarLegivel(f);
    const dados = { tipo: f.tipo, nome: f.nome, url: f.url, banca: f.banca ?? null, atualizadoEm: agora };
    const [r] = await db
      .insert(radarFontes)
      .values({ slug: f.id, ...dados, ativa: legivel })
      .onConflictDoUpdate({
        target: radarFontes.slug,
        set: { ...dados, ativa: legivel ? sql`${radarFontes.ativa}` : false },
      })
      .returning({ ativa: radarFontes.ativa });
    if (r?.ativa) ativas++;
  }
  const fora = await db
    .update(radarFontes)
    .set({ ativa: false, atualizadoEm: agora })
    .where(and(eq(radarFontes.ativa, true), notInArray(radarFontes.slug, slugs)))
    .returning({ id: radarFontes.id });
  return { total: lista.length, ativas, desligadas: fora.length };
}
