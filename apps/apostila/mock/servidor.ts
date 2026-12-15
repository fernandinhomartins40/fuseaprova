/**
 * API simulada em memória (um aluno só) para `pnpm --filter @fuse/apostila dev:mock` e para os
 * testes. Segue os contratos de ROTAS: cada resposta é conferida com o schema da rota.
 * Atalhos: GET /api/__mock/pagar confirma o Pix; GET /api/__mock/reset volta ao começo.
 * Não é usada em produção.
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import { PREFIXO_API, ROTAS, type NomeRota } from '@fuse/shared/api';

const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const CARGOS = [
  { id: id(1), nome: 'Auxiliar Administrativo', area: 'administrativo' as const },
  { id: id(2), nome: 'Professor', area: 'educacao' as const },
];
const DISC = { id: id(10), slug: 'portugues' as const, nome: 'Português', cor: '#1d4ed8' };
const MATERIAS = [
  { id: id(20), nome: 'Concordância verbal', disciplina: DISC },
  { id: id(21), nome: 'Crase', disciplina: DISC },
];
const introducao = (nome: string) => ({
  titulo: nome,
  texto: 'O verbo concorda em **número e pessoa** com o sujeito da oração.',
  exemplos: ['Os alunos chegaram cedo.'],
  macete: 'Ache o sujeito antes de olhar o verbo.',
  atencao: null,
});
type QuestaoMock = { id: string; enunciado: string; gabarito: 'A' | 'B'; explicacao: string };
const QUESTOES: QuestaoMock[] = [
  {
    id: id(30),
    enunciado: 'Assinale a frase com a concordância correta.',
    gabarito: 'B',
    explicacao: 'O sujeito "os alunos" é plural, então o verbo vai para o plural.',
  },
  {
    id: id(31),
    enunciado: 'Qual alternativa completa: "Houve muitos problemas"?',
    gabarito: 'A',
    explicacao: '"Haver" no sentido de existir fica no singular.',
  },
];
const ALTERNATIVAS = [
  { letra: 'A' as const, texto: 'Primeira alternativa' },
  { letra: 'B' as const, texto: 'Segunda alternativa' },
];

const novoEstado = () => ({
  logado: false,
  comprado: false,
  cargo: null as (typeof CARGOS)[number] | null,
  pixEm: null as number | null,
  marcas: new Map<string, 'acertou' | 'errou'>(),
});
let estado = novoEstado();
export const reiniciar = () => (estado = novoEstado());

const imagemPng =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
const agora = () => new Date().toISOString();
const erro = (status: number, mensagem: string, codigo: string) => ({
  status,
  corpo: { erro: mensagem, codigo },
});

function materia(mid: string) {
  const m = MATERIAS.find((x) => x.id === mid);
  if (!m) return null;
  return {
    materia: m,
    introducao: introducao(m.nome),
    questoes: QUESTOES.map((q) => ({
      id: q.id,
      origem: 'autoral' as const,
      ano: null,
      textoApoio: null,
      enunciado: q.enunciado,
      alternativas: ALTERNATIVAS,
      marcacao: estado.marcas.get(q.id) ?? null,
      aula: {
        titulo: `Aula da questão ${q.id.slice(-2)}`,
        texto: `Explicação do tema antes da pergunta: ${q.enunciado}`,
        exemplos: [],
      },
    })),
  };
}

function corrigir(corpo: { questaoId: string; letra: string }) {
  const q = QUESTOES.find((x) => x.id === corpo.questaoId);
  if (!q) return erro(404, 'Questão não encontrada.', 'nao_encontrado');
  const acertou = q.gabarito === corpo.letra;
  estado.marcas.set(q.id, acertou ? 'acertou' : 'errou');
  return ok('apostilaResponder', { acertou, gabarito: q.gabarito, explicacao: q.explicacao });
}

/** Confere a resposta com o schema da rota (desvio de contrato vira erro). */
function ok(nome: NomeRota, corpo: unknown) {
  const def = ROTAS[nome];
  if (def.resposta) def.resposta.parse(corpo);
  return { status: 200, corpo };
}

function pixPendente() {
  return !estado.comprado && estado.pixEm !== null;
}

export function simular(metodo: string, caminhoCompleto: string, corpo: unknown) {
  const caminho = caminhoCompleto.replace(PREFIXO_API, '').split('?')[0] ?? '';
  const k = `${metodo} ${caminho}`;
  const login = () =>
    estado.logado ? null : erro(401, 'Entre na sua conta para continuar.', 'nao_autenticado');
  const acesso = () =>
    login() ??
    (estado.comprado ? null : erro(402, 'Libere a apostila para continuar.', 'sem_acesso'));
  const me = () => ({
    id: id(99),
    nome: 'Aluno Teste',
    email: 'aluno@exemplo.com.br',
    comprado: estado.comprado,
    cargo: estado.cargo,
    precoCentavos: 9700,
  });

  if (k === 'GET /__mock/pagar') {
    estado.comprado = true;
    return { status: 200, corpo: { ok: true } };
  }
  if (k === 'GET /__mock/reset') {
    reiniciar();
    return { status: 200, corpo: { ok: true } };
  }
  if (k === 'POST /apostila/auth/cadastro' || k === 'POST /apostila/auth/login') {
    estado.logado = true;
    return ok('apostilaLogin', {
      usuario: { id: id(99), nome: 'Aluno Teste', email: 'aluno@exemplo.com.br' },
      comprado: estado.comprado,
    });
  }
  if (k === 'POST /apostila/auth/recuperar') {
    return ok('apostilaRecuperar', {
      ok: true,
      mensagem: 'Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha.',
    });
  }
  if (k === 'POST /apostila/auth/redefinir') {
    estado.logado = true;
    return ok('apostilaRedefinir', {
      usuario: { id: id(99), nome: 'Aluno Teste', email: 'aluno@exemplo.com.br' },
      comprado: estado.comprado,
    });
  }
  if (k === 'POST /apostila/auth/sair') {
    estado.logado = false;
    return ok('apostilaSair', { ok: true });
  }
  if (k === 'GET /apostila/cargos') return ok('apostilaCargos', { cargos: CARGOS });
  const bloqueio = login();
  if (bloqueio) return bloqueio;
  if (k === 'GET /apostila/me') return ok('apostilaMe', me());
  if (k === 'POST /apostila/me/senha') {
    if ((corpo as { senhaAtual: string }).senhaAtual !== 'senha-atual-1')
      return { status: 400, corpo: { erro: 'A senha atual não confere.', codigo: 'validacao', campos: { senhaAtual: 'A senha atual não confere.' } } };
    return ok('apostilaSenha', { ok: true });
  }
  if (k === 'DELETE /apostila/me') {
    estado.logado = false;
    return ok('apostilaExcluir', { ok: true });
  }
  if (k === 'PATCH /apostila/me') {
    estado.cargo = CARGOS.find((c) => c.id === (corpo as { cargoId: string }).cargoId) ?? null;
    return ok('apostilaMeAtualizar', me());
  }
  if (k === 'POST /apostila/pix') {
    estado.pixEm ??= Date.now();
    return ok('apostilaPix', {
      pedidoId: id(50),
      valorCentavos: 9700,
      imagem: imagemPng,
      payload:
        '00020126580014br.gov.bcb.pix0136mock-apostila-online-97520400005303986540597.005802BR',
      expiraEm: new Date(Date.now() + 3600_000).toISOString(),
      status: 'pendente',
    });
  }
  if (k === 'GET /apostila/status') {
    return ok('apostilaStatus', {
      comprado: estado.comprado,
      status: estado.comprado ? 'pago' : pixPendente() ? 'pendente' : 'nenhum',
      pedidoId: estado.pixEm ? id(50) : null,
      expiraEm: pixPendente() ? new Date(Date.now() + 3600_000).toISOString() : null,
      pagoEm: estado.comprado ? agora() : null,
      expirado: false,
      valorCentavos: 9700,
    });
  }
  const semAcesso = acesso();
  if (semAcesso) return semAcesso;
  if (k === 'GET /apostila/materias')
    return ok('apostilaMaterias', { cargo: estado.cargo, materias: MATERIAS });
  const m = /^GET \/apostila\/materias\/(.+)$/.exec(k);
  if (m) {
    const r = materia(m[1]!);
    return r ? ok('apostilaMateria', r) : erro(404, 'Matéria não encontrada.', 'nao_encontrado');
  }
  if (k === 'POST /apostila/responder')
    return corrigir(corpo as { questaoId: string; letra: string });
  return erro(404, 'Rota não encontrada.', 'nao_encontrado');
}

/** Adaptador Node (middleware do Vite). */
export async function tratar(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const partes: Buffer[] = [];
  for await (const p of req) partes.push(p as Buffer);
  const texto = Buffer.concat(partes).toString();
  const r = simular(req.method ?? 'GET', req.url ?? '', texto ? JSON.parse(texto) : undefined);
  res.statusCode = r.status;
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify(r.corpo));
}
