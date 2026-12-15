/** Cliente HTTP do painel, tipado pelos contratos de ROTAS. Sessão no cookie httpOnly da apostila. */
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

type Destino = '/entrar' | '/2fa';
const ouvintes = new Set<(d: Destino) => void>();
/** O App registra aqui a navegação para 401 (entrar) e 403 de 2FA. */
export function aoRedirecionar(fn: (d: Destino) => void): () => void {
  ouvintes.add(fn);
  return () => ouvintes.delete(fn);
}

type Opcoes<N extends NomeRota> = {
  params?: Record<string, string>;
  query?: Record<string, string | undefined>;
} & ([CorpoDe<N>] extends [never] ? { corpo?: never } : { corpo?: CorpoDe<N> });

export async function api<N extends NomeRota>(
  nome: N,
  opcoes: Opcoes<N> = {} as Opcoes<N>,
): Promise<RespostaDe<N>> {
  const def = ROTAS[nome];
  const qs = new URLSearchParams(
    Object.entries(opcoes.query ?? {}).filter((x): x is [string, string] => !!x[1]),
  ).toString();
  const url = `${PREFIXO_API}${montarCaminho(def.caminho, opcoes.params ?? {})}${qs ? `?${qs}` : ''}`;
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
    throw new ErroApi('Sem conexão com a internet. Verifique sua rede e tente de novo.', 0);
  }
  if (!res.ok) {
    let c: { erro?: string; codigo?: string; campos?: Record<string, string> } = {};
    try {
      c = (await res.json()) as typeof c;
    } catch {
      /* sem corpo JSON */
    }
    const erro = new ErroApi(
      c.erro ?? MENSAGENS_ERRO.interno,
      res.status,
      c.codigo,
      c.campos ?? {},
    );
    if (def.guarda !== 'nenhuma') {
      if (res.status === 401) for (const fn of ouvintes) fn('/entrar');
      if (c.codigo === 'dois_fatores_necessario' || c.codigo === 'dois_fatores_pendente')
        for (const fn of ouvintes) fn('/2fa');
    }
    throw erro;
  }
  return (await res.json()) as RespostaDe<N>;
}

const ZONA = { timeZone: 'America/Sao_Paulo' } as const;
export const dataHora = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString('pt-BR', { ...ZONA, dateStyle: 'short', timeStyle: 'short' })
    : '—';
export const data = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('pt-BR', ZONA) : '—';
export const reais = (centavos: number) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const pct = (parte: number, total: number) =>
  total ? `${Math.round((parte / total) * 100)}%` : '—';
