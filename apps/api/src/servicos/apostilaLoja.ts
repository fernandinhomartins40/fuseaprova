/**
 * D72: extras da apostila online, comprados no Pix dentro do site. Pacotes de 10, 20 e 30 simulados
 * (podem ser comprados de novo; os créditos somam), Intensivão e combo (uma vez). Cada simulado
 * começado gasta 1 crédito; o simulado aberto é devolvido sem gastar.
 */
import { and, count, eq, inArray, isNull } from 'drizzle-orm';
import { schema } from '@fuse/db';
import type { ModoSimulado } from '@fuse/shared';
import {
  CATALOGO_EXTRAS_APOSTILA,
  PRODUTOS_EXTRAS_APOSTILA,
  type ApostilaLojaResposta,
  type ProdutoExtraApostila,
  type SimuladoAndamento,
} from '@fuse/shared/api';
import type { Deps, Usuario } from '../contexto.js';
import { falha } from '../http/erros.js';
import type { Db } from '../util.js';
import { idsDaApostila } from './apostilaOnline.js';
import { precoDoProduto } from './apostilas.js';
import { criarSimulado } from './simulado.js';

const { pedidos, simulados } = schema;

/**
 * Extras à venda agora. shortcut: o Intensivão e o combo entram quando o intensivão da apostila
 * estiver pronto (até 22/01/2027, plano em docs/PLANO-APOSTILA-PRODUTOS.md).
 */
export const EXTRAS_A_VENDA: readonly ProdutoExtraApostila[] = PRODUTOS_EXTRAS_APOSTILA.filter(
  (p) => !CATALOGO_EXTRAS_APOSTILA[p].intensivo,
);

/** Créditos pagos (pacotes e combo) menos os simulados já começados (o refeito não gasta). */
export async function creditosDeSimulado(db: Db, usuarioId: string): Promise<{ creditos: number; intensivo: boolean; pagos: ProdutoExtraApostila[] }> {
  const pagos = (
    await db
      .select({ produto: pedidos.produto })
      .from(pedidos)
      .where(and(eq(pedidos.usuarioId, usuarioId), eq(pedidos.status, 'pago'), inArray(pedidos.produto, [...PRODUTOS_EXTRAS_APOSTILA])))
  ).map((p) => p.produto as ProdutoExtraApostila);
  const [usados] = await db
    .select({ n: count() })
    .from(simulados)
    .where(and(eq(simulados.usuarioId, usuarioId), isNull(simulados.refazDe)));
  const total = pagos.reduce((s, p) => s + CATALOGO_EXTRAS_APOSTILA[p].creditos, 0);
  return {
    creditos: Math.max(0, total - Number(usados?.n ?? 0)),
    intensivo: pagos.some((p) => CATALOGO_EXTRAS_APOSTILA[p].intensivo),
    pagos,
  };
}

export async function lojaApostila(db: Db, u: Usuario): Promise<ApostilaLojaResposta> {
  const { creditos, intensivo, pagos } = await creditosDeSimulado(db, u.id);
  const produtos = await Promise.all(
    EXTRAS_A_VENDA.map(async (produto) => {
      const { nome, descricao } = CATALOGO_EXTRAS_APOSTILA[produto];
      return { produto, nome, descricao, precoCentavos: await precoDoProduto(db, produto), comprado: pagos.includes(produto) };
    }),
  );
  return { creditos, intensivo, produtos };
}

export function exigirAVenda(produto: ProdutoExtraApostila): void {
  if (!EXTRAS_A_VENDA.includes(produto)) throw falha('conflito', 'Este produto ainda não está à venda.');
}

/**
 * POST /apostila/simulados: começa um simulado do cargo do aluno, de preferência fora das questões
 * que a apostila já mostra (cargo com poucas questões completa com elas).
 */
export async function criarSimuladoApostila(deps: Deps, u: Usuario, agora: Date, modo: ModoSimulado | undefined): Promise<SimuladoAndamento> {
  if (!u.cargoId) throw falha('validacao', 'Escolha o seu cargo antes de fazer um simulado.');
  const gastar = async (tx: Db) => {
    if ((await creditosDeSimulado(tx, u.id)).creditos < 1) {
      throw falha('sem_creditos');
    }
  };
  const evitar = new Set(await idsDaApostila(deps.db, u));
  return criarSimulado(deps, u, u.cargoId, agora, modo, { antes: gastar, evitar });
}
