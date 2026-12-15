/** Cliente HTTP tipado pelos contratos de ROTAS (@fuse/shared/api). Cookie httpOnly da sessão. */
import {
  erroDeValidacao,
  MENSAGENS_ERRO,
  montarCaminho,
  PREFIXO_API,
  ROTAS,
  type CorpoDe,
  type NomeRota,
  type RespostaDe,
} from '@fuse/shared/api';

export const MENSAGEM_SEM_CONEXAO = 'Sem conexão com a internet. Verifique sua rede e tente de novo.';

export class ErroApi extends Error {
  constructor(
    mensagem: string,
    readonly status: number,
    readonly codigo?: string,
    readonly campos: Record<string, string> = {},
  ) {
    super(mensagem);
    this.name = 'ErroApi';
  }
}

export const mensagemDeErro = (e: unknown): string =>
  e instanceof ErroApi ? e.message : MENSAGENS_ERRO.interno;

export type Redirecionamento = '/entrar' | '/pagamento';
const ouvintes = new Set<(d: Redirecionamento) => void>();
/** O App registra aqui a navegação para 401/402. Devolve a função de remoção. */
export function aoRedirecionar(fn: (d: Redirecionamento) => void): () => void {
  ouvintes.add(fn);
  return () => ouvintes.delete(fn);
}

async function lerErro(res: Response): Promise<ErroApi> {
  try {
    const c = (await res.json()) as { erro?: unknown; codigo?: unknown; campos?: unknown };
    if (c && typeof c.erro === 'string')
      return new ErroApi(
        c.erro,
        res.status,
        typeof c.codigo === 'string' ? c.codigo : undefined,
        c.campos && typeof c.campos === 'object' ? (c.campos as Record<string, string>) : {},
      );
  } catch {
    /* sem corpo JSON */
  }
  if (res.status === 401) return new ErroApi(MENSAGENS_ERRO.nao_autenticado, 401, 'nao_autenticado');
  if (res.status === 402) return new ErroApi(MENSAGENS_ERRO.sem_acesso, 402, 'sem_acesso');
  if (res.status === 429)
    return new ErroApi(MENSAGENS_ERRO.limite_requisicoes, 429, 'limite_requisicoes');
  return new ErroApi(MENSAGENS_ERRO.interno, res.status, 'interno');
}

type Opcoes<N extends NomeRota> = {
  params?: Record<string, string>;
  /** Não redirecionar em 401/402 (a página inicial só consulta a sessão). */
  semRedirecionar?: boolean;
} & ([CorpoDe<N>] extends [never] ? { corpo?: never } : { corpo?: CorpoDe<N> });

export async function chamar<N extends NomeRota>(
  nome: N,
  opcoes: Opcoes<N> = {} as Opcoes<N>,
): Promise<RespostaDe<N>> {
  const def = ROTAS[nome];
  const url = `${PREFIXO_API}${montarCaminho(def.caminho, opcoes.params ?? {})}`;
  const init: RequestInit = {
    method: def.metodo,
    credentials: 'include',
    headers: { accept: 'application/json' },
  };
  if ('corpo' in def && def.corpo) {
    const r = def.corpo.safeParse(opcoes.corpo ?? undefined);
    if (!r.success) {
      const e = erroDeValidacao(r.error);
      throw new ErroApi(e.erro, 400, 'validacao', e.campos ?? {});
    }
    init.body = JSON.stringify(r.data);
    init.headers = { ...init.headers, 'content-type': 'application/json' };
  }
  let res: Response;
  try {
    res = await fetch(url, init);
  } catch {
    throw new ErroApi(MENSAGEM_SEM_CONEXAO, 0, 'sem_conexao');
  }
  if (!res.ok) {
    const erro = await lerErro(res);
    if (!opcoes.semRedirecionar) {
      // 401 de um login com senha errada não redireciona: o formulário mostra o erro.
      if (res.status === 401 && def.guarda !== 'nenhuma')
        for (const fn of ouvintes) fn('/entrar');
      if (res.status === 402) for (const fn of ouvintes) fn('/pagamento');
    }
    throw erro;
  }
  if (res.status === 204 || def.resposta === null) return undefined as RespostaDe<N>;
  return (await res.json()) as RespostaDe<N>;
}
