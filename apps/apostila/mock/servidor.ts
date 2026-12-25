/**
 * API simulada em memória (um aluno só) para `pnpm --filter @fuse/apostila dev:mock` e para os
 * testes. Segue os contratos de ROTAS: cada resposta é conferida com o schema da rota.
 * Atalhos: GET /api/__mock/pagar confirma o Pix; /api/__mock/pagar-loja, o Pix do pacote de 10
 * simulados; GET /api/__mock/reset volta ao começo.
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
  dadosCompletos: true, // D91: o cadastro cria a conta provisória (false)
  cargo: null as (typeof CARGOS)[number] | null,
  pixEm: null as number | null,
  marcas: new Map<string, 'acertou' | 'errou'>(),
  // D72: loja e simulados
  creditos: 0,
  pixLojaEm: null as number | null,
  lojaPago: false,
  simulado: null as null | { modo: 'prova' | 'treino'; respostas: Record<string, 'A' | 'B' | null>; entregue: boolean },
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
    dadosCompletos: estado.dadosCompletos,
    cargo: estado.cargo,
    precoCentavos: 9700,
  });

  if (k === 'GET /__mock/pagar') {
    estado.comprado = true;
    return { status: 200, corpo: { ok: true } };
  }
  if (k === 'GET /__mock/pagar-loja') {
    estado.lojaPago = true;
    estado.creditos += 10;
    return { status: 200, corpo: { ok: true } };
  }
  if (k === 'GET /__mock/reset') {
    reiniciar();
    return { status: 200, corpo: { ok: true } };
  }
  if (k === 'POST /apostila/auth/cadastro' || k === 'POST /apostila/auth/login') {
    estado.logado = true;
    if (k.endsWith('cadastro')) estado.dadosCompletos = false;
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
  if (k === 'PUT /apostila/me/dados') {
    estado.dadosCompletos = true;
    return ok('apostilaDados', me());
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
  if (k === 'POST /apostila/cartao') {
    return ok('apostilaCartao', {
      pedidoId: id(52),
      valorCentavos: 9700,
      parcelas: (corpo as { parcelas: number }).parcelas,
      url: 'https://www.asaas.com/i/mock',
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
  const loja = lojaESimulados(k, corpo);
  if (loja) return loja;
  return erro(404, 'Rota não encontrada.', 'nao_encontrado');
}

const SIM_ID = id(60);
const questaoSimulado = (q: QuestaoMock) => ({
  id: q.id,
  origem: 'autoral' as const,
  chipOrigem: 'Questão autoral',
  provaOrigem: null,
  disciplina: DISC,
  assunto: { id: MATERIAS[0]!.id, nome: MATERIAS[0]!.nome },
  dificuldade: 1,
  textoApoio: null,
  enunciado: q.enunciado,
  alternativas: ALTERNATIVAS,
  temDica: false,
  aula: null,
  videoaula: null,
  revisao: false,
});
const DIST = { portugues: 2, matematica: 0, gerais: 0, especificos: 0 };

function simuladoAtual() {
  const s = estado.simulado!;
  const base = { id: SIM_ID, cargo: { id: CARGOS[0]!.id, nome: CARGOS[0]!.nome }, modo: s.modo, iniciadoEm: agora() };
  if (!s.entregue) {
    return {
      ...base,
      estado: 'andamento' as const,
      terminaEm: new Date(Date.now() + 4 * 3600_000).toISOString(),
      agora: agora(),
      msRestantes: 4 * 3600_000,
      distribuicao: DIST,
      questoes: QUESTOES.map((q, i) => ({ numero: i + 1, bloco: 'portugues' as const, questao: questaoSimulado(q) })),
      respostas: Object.fromEntries(Object.entries(s.respostas).map(([k, v]) => [k, { letra: v, revisarDepois: false }])),
    };
  }
  const corrigidas = QUESTOES.map((q, i) => {
    const resposta = s.respostas[q.id] ?? null;
    return {
      numero: i + 1,
      bloco: 'portugues' as const,
      questao: questaoSimulado(q),
      resposta,
      acertou: resposta === q.gabarito,
      anulada: false,
      gabarito: q.gabarito,
      explicacao: q.explicacao,
      dicaBolso: null,
    };
  });
  const acertos = corrigidas.filter((c) => c.acertou).length;
  return {
    ...base,
    estado: 'entregue' as const,
    situacao: 'corrigido' as const,
    respondidas: Object.values(s.respostas).filter(Boolean).length,
    recompensa: false,
    refeito: false,
    entregueEm: agora(),
    entregaAutomatica: false,
    tempoGastoMs: 600_000,
    pontos: acertos * 2,
    pontosMaximos: 4,
    percentual: acertos * 50,
    aprovado: acertos >= 1,
    selo: acertos >= 1 ? 'APROVADO' : 'ABAIXO DO MÍNIMO',
    acertos,
    totalQuestoes: 2,
    porBloco: [{ bloco: 'portugues' as const, nome: 'Português', questoes: 2, acertos, pontos: acertos * 2, pontosMaximos: 4 }],
    xpGanho: 0,
    questoes: corrigidas,
  };
}

/** D72: /apostila/loja/* e /apostila/simulados/* (o aluno já pagou a apostila). */
function lojaESimulados(k: string, corpo: unknown) {
  if (k === 'GET /apostila/loja') {
    return ok('apostilaLoja', {
      creditos: estado.creditos,
      intensivo: false,
      produtos: [
        { produto: 'apostila_simulados_10', nome: '10 simulados', descricao: 'Provas no formato da banca.', precoCentavos: 2900, comprado: estado.lojaPago },
        { produto: 'apostila_simulados_20', nome: '20 simulados', descricao: 'O dobro de provas.', precoCentavos: 4900, comprado: false },
        { produto: 'apostila_simulados_30', nome: '30 simulados', descricao: 'O melhor preço por simulado.', precoCentavos: 6700, comprado: false },
      ],
    });
  }
  if (/^POST \/apostila\/loja\/[a-z_0-9]+\/pix$/.test(k)) {
    estado.pixLojaEm ??= Date.now();
    return ok('apostilaLojaPix', {
      pedidoId: id(51),
      valorCentavos: 2900,
      imagem: imagemPng,
      payload: '00020126580014br.gov.bcb.pix0136mock-apostila-simulados-10520400005303986540529.005802BR',
      expiraEm: new Date(Date.now() + 3600_000).toISOString(),
      status: 'pendente',
    });
  }
  if (/^GET \/apostila\/loja\/[a-z_0-9]+\/status$/.test(k)) {
    return ok('apostilaLojaStatus', {
      comprado: estado.lojaPago,
      status: estado.lojaPago ? 'pago' : estado.pixLojaEm ? 'pendente' : 'nenhum',
      pedidoId: estado.pixLojaEm ? id(51) : null,
      expiraEm: null,
      pagoEm: estado.lojaPago ? agora() : null,
      expirado: false,
      valorCentavos: 2900,
    });
  }
  if (k === 'GET /apostila/simulados') {
    const s = estado.simulado;
    const atual = s ? simuladoAtual() : null;
    return ok('apostilaSimulados', {
      emAndamento:
        atual?.estado === 'andamento'
          ? { id: SIM_ID, terminaEm: atual.terminaEm, cargo: atual.cargo, modo: atual.modo, msRestantes: atual.msRestantes }
          : null,
      itens:
        atual?.estado === 'entregue'
          ? [
              {
                id: SIM_ID,
                cargo: atual.cargo,
                modo: atual.modo,
                situacao: 'corrigido',
                respondidas: atual.respondidas,
                iniciadoEm: atual.iniciadoEm,
                entregueEm: atual.entregueEm,
                pontos: atual.pontos,
                percentual: atual.percentual,
                aprovado: atual.aprovado,
                acertos: atual.acertos,
                totalQuestoes: 2,
                tempoGastoMs: atual.tempoGastoMs,
                refeito: false,
              },
            ]
          : [],
    });
  }
  if (k === 'POST /apostila/simulados') {
    if (estado.simulado && !estado.simulado.entregue) return ok('apostilaSimuladoCriar', simuladoAtual());
    if (estado.creditos < 1) return erro(409, 'Seus simulados acabaram. Compre um pacote para continuar treinando.', 'sem_creditos');
    estado.creditos -= 1;
    estado.simulado = { modo: (corpo as { modo?: 'prova' | 'treino' })?.modo ?? 'prova', respostas: {}, entregue: false };
    return ok('apostilaSimuladoCriar', simuladoAtual());
  }
  if (!estado.simulado || !k.includes(`/apostila/simulados/${SIM_ID}`)) return null;
  if (k === `GET /apostila/simulados/${SIM_ID}`) return ok('apostilaSimulado', simuladoAtual());
  if (k === `PUT /apostila/simulados/${SIM_ID}/resposta`) {
    const c = corpo as { questaoId: string; letra: 'A' | 'B' | null };
    estado.simulado.respostas[c.questaoId] = c.letra;
    const emBranco = QUESTOES.filter((q) => !estado.simulado!.respostas[q.id]).length;
    return ok('apostilaSimuladoResposta', { ok: true, msRestantes: 4 * 3600_000, emBranco });
  }
  if (k === `POST /apostila/simulados/${SIM_ID}/sinal`) return ok('apostilaSimuladoSinal', { msRestantes: 4 * 3600_000 });
  if (k === `POST /apostila/simulados/${SIM_ID}/entregar`) {
    estado.simulado.entregue = true;
    return ok('apostilaSimuladoEntregar', simuladoAtual());
  }
  return null;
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
