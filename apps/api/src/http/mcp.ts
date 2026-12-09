/**
 * MCP (Model Context Protocol) em POST /api/mcp, no transporte HTTP sem sessão: JSON-RPC 2.0 com
 * resposta JSON. Cada ferramenta é uma rota do painel (ROTAS), chamada por dentro com a mesma chave:
 * passa pela mesma guarda, validação, rate limit e auditoria do painel. A chave define os grupos.
 */
import type { FastifyInstance, FastifyRequest } from 'fastify';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { grupoDaRotaIa, NOMES_GRUPOS_IA, PREFIXO_API, ROTAS, type DefinicaoRota } from '@fuse/shared/api';
import type { Deps, UsuarioSessao } from '../contexto.js';
import { auditar } from '../rotas/admin/comum.js';

type JsonSchema = { type?: string; properties?: Record<string, unknown>; required?: string[] };
type Ferramenta = { name: string; description: string; inputSchema: JsonSchema; def: DefinicaoRota; confirmacao: boolean };

const VERSAO_PROTOCOLO = '2025-06-18';
const MAX_RESPOSTA = 200_000;

const INSTRUCOES = [
  'Você gerencia o Fuse Aprova (preparatório para concursos) pelas mesmas operações do painel superadmin.',
  'Dinheiro sempre em centavos (R$ 197,00 = 19700). Datas em ISO 8601 com fuso (ex.: 2026-12-31T23:59:00-03:00).',
  'Operações que mudam algo pedem "motivo" (texto curto): escreva o pedido do dono. A reconfirmação de senha é dispensada para a chave.',
  'Cupom: superCupomCriar. tipo "percentual" (valor 1 a 90) ou "fixo" (centavos). Para um aluno só, use emails: ["email@do.aluno"] e umPorAluno: true.',
  'validoDe/validoAte limitam o período; limiteUsos limita o total; valePix/valeCartao escolhem a forma; valorCartao dá outro desconto no cartão.',
  'A resposta do cupom traz "link": mande esse link ao aluno, ele abre o pagamento com o cupom aplicado. O cupom no cartão libera o cartão mesmo fora da campanha.',
  'Para achar um aluno use superUsuariosListar (busca por nome ou e-mail). Responda ao dono em português do Brasil.',
].join('\n');

let todas: Ferramenta[] | null = null;

function esquema(schema: unknown): JsonSchema {
  const j = zodToJsonSchema(schema as never, { target: 'jsonSchema7', $refStrategy: 'none' }) as JsonSchema & { $schema?: string };
  delete j.$schema;
  return j;
}

/** Todas as rotas que a IA pode alcançar, com o schema de entrada (calculado uma vez). */
function ferramentas(): Ferramenta[] {
  if (todas) return todas;
  todas = [];
  for (const [nome, d] of Object.entries(ROTAS) as [string, DefinicaoRota][]) {
    if (!grupoDaRotaIa(nome, d)) continue;
    const properties: Record<string, unknown> = {};
    const required: string[] = [];
    let confirmacao = false;
    for (const parte of ['params', 'query', 'corpo'] as const) {
      const s = d[parte];
      if (!s) continue;
      const j = esquema(s);
      if (parte === 'corpo' && j.properties && 'confirmacao' in j.properties) {
        confirmacao = true;
        delete j.properties.confirmacao;
        j.required = j.required?.filter((c) => c !== 'confirmacao');
      }
      properties[parte] = j;
      if (parte !== 'query') required.push(parte);
    }
    todas.push({
      name: nome,
      description: `${d.descricao} (${d.metodo} ${d.caminho}; grupo: ${NOMES_GRUPOS_IA[grupoDaRotaIa(nome, d)!]})`,
      inputSchema: { type: 'object', properties, required },
      def: d,
      confirmacao,
    });
  }
  return todas;
}

function liberadas(u: UsuarioSessao): Ferramenta[] {
  const grupos = u.chaveIa?.permissoes ?? [];
  return ferramentas().filter((f) => {
    const g = grupoDaRotaIa(f.name, f.def);
    return g === 'leitura' || (g !== null && grupos.includes(g));
  });
}

type Args = { params?: Record<string, unknown>; query?: Record<string, unknown>; corpo?: Record<string, unknown> };

/** Monta a URL da rota com os params e a query. */
export function urlDaRota(caminho: string, a: Args): string {
  const path = caminho.replace(/:(\w+)/g, (_, k: string) => encodeURIComponent(String(a.params?.[k] ?? '')));
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(a.query ?? {})) {
    if (v === undefined || v === null) continue;
    for (const item of Array.isArray(v) ? v : [v]) q.append(k, String(item));
  }
  const qs = q.toString();
  return PREFIXO_API + path + (qs ? `?${qs}` : '');
}

async function chamarFerramenta(app: FastifyInstance, deps: Deps, req: FastifyRequest, u: UsuarioSessao, nome: string, a: Args) {
  const f = liberadas(u).find((x) => x.name === nome);
  if (!f) return { content: [{ type: 'text', text: `Ferramenta "${nome}" não existe ou esta chave não tem permissão.` }], isError: true };
  const temCorpo = f.def.metodo !== 'GET' && f.def.metodo !== 'DELETE';
  const corpo = temCorpo ? { ...(a.corpo ?? {}), ...(f.confirmacao ? { confirmacao: { senha: 'chave-ia' } } : {}) } : undefined;
  const r = await app.inject({
    method: f.def.metodo,
    url: urlDaRota(f.def.caminho, a),
    headers: { authorization: req.headers.authorization ?? '', 'content-type': 'application/json' },
    ...(corpo ? { payload: JSON.stringify(corpo) } : {}),
  });
  if (f.def.metodo !== 'GET') {
    await auditar(deps.db, u.id, 'ia.operacao', `chave_ia:${u.chaveIa!.id}`, { rota: nome, params: a.params ?? null, status: r.statusCode, viaIa: u.chaveIa!.nome }, deps.relogio.agora(), { ip: req.ip });
  }
  const texto = r.body.length > MAX_RESPOSTA ? `${r.body.slice(0, MAX_RESPOSTA)}\n… (resposta cortada; use filtros ou paginação)` : r.body;
  return { content: [{ type: 'text', text: texto || `(${r.statusCode}, sem corpo)` }], isError: r.statusCode >= 400 };
}

type Pedido = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

async function responder(app: FastifyInstance, deps: Deps, req: FastifyRequest, u: UsuarioSessao, p: Pedido) {
  const ok = (result: unknown) => ({ jsonrpc: '2.0', id: p.id ?? null, result });
  const erro = (code: number, message: string) => ({ jsonrpc: '2.0', id: p.id ?? null, error: { code, message } });
  switch (p.method) {
    case 'initialize':
      return ok({
        protocolVersion: typeof p.params?.protocolVersion === 'string' ? p.params.protocolVersion : VERSAO_PROTOCOLO,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'fuseaprova', version: deps.config.versao },
        instructions: INSTRUCOES,
      });
    case 'ping':
      return ok({});
    case 'tools/list':
      return ok({ tools: liberadas(u).map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) });
    case 'tools/call': {
      const nome = String(p.params?.name ?? '');
      return ok(await chamarFerramenta(app, deps, req, u, nome, (p.params?.arguments ?? {}) as Args));
    }
    default:
      return erro(-32601, `Método não suportado: ${p.method}`);
  }
}

export function registrarMcp(app: FastifyInstance, deps: Deps): void {
  app.post('/api/mcp', async (req, reply) => {
    const u = req.usuario;
    if (!u?.chaveIa) {
      return reply
        .status(401)
        .header('www-authenticate', 'Bearer')
        .send({ jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Chave da IA ausente, inválida ou revogada. Crie uma em /super/ia.' } });
    }
    const corpo = req.body as Pedido | Pedido[] | undefined;
    const lista = Array.isArray(corpo) ? corpo : corpo ? [corpo] : [];
    // Notificações (sem id) não têm resposta.
    const respostas = [];
    for (const p of lista) if (p.id !== undefined && p.id !== null) respostas.push(await responder(app, deps, req, u, p));
    if (!respostas.length) return reply.status(202).send();
    return reply.send(Array.isArray(corpo) ? respostas : respostas[0]);
  });
  app.get('/api/mcp', async (_req, reply) => reply.status(405).header('allow', 'POST').send());
  app.delete('/api/mcp', async (_req, reply) => reply.status(405).header('allow', 'POST').send());
}
