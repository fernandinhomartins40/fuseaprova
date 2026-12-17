/**
 * Etapa 3 do `docs/PROMPT-DUET-PUBLICACAO.md` (D59): o acesso pago é por concurso e a situação
 * de quem só está em Palmital não muda por causa de outro concurso.
 */
import { and, eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { criarAmbienteTeste, type AmbienteTeste, type Aluno } from '../src/teste/index.js';
import { fazerLicao, usuario } from './ajuda.js';

let t: AmbienteTeste;
let palmitalId: string;
let outroId: string;

beforeAll(async () => {
  t = await criarAmbienteTeste({ inicio: '2026-12-01T08:00:00-03:00' });
  const adm = await t.admin();
  const [c] = await t.db.select().from(schema.concursos).orderBy(schema.concursos.criadoEm).limit(1);
  palmitalId = c!.id;
  const clone = await t.chamar('adminConcursoClonar', {
    cookie: adm.cookie,
    params: { id: palmitalId },
    corpo: {
      nome: 'Concurso de Teste do Acesso 2026',
      slug: 'teste-acesso-por-concurso-2026',
      banca: 'FAU-Unicentro',
      orgao: 'Prefeitura de Teste',
      municipio: 'Teste',
      uf: 'PR',
      ano: 2026,
      dataProva: '2027-03-20',
    },
  });
  expect(clone.statusCode, clone.body).toBe(200);
  outroId = clone.json().concurso.id;
  // D77: só vende o concurso `vendendo` (decisão do superadmin).
  await t.db.update(schema.concursos).set({ venda: 'vendendo' }).where(eq(schema.concursos.id, outroId));
  const ativo = await t.chamar('adminConcursoAtualizar', {
    cookie: adm.cookie,
    params: { id: outroId },
    corpo: { ativo: true },
  });
  expect(ativo.statusCode, ativo.body).toBe(200);
}, 120_000);
afterAll(() => t?.fechar());

/** Aluno que pagou só o outro concurso e estuda nele. */
async function alunoDoOutro(): Promise<Aluno> {
  const a = await t.cadastrar();
  const [cargo] = await t.db
    .select()
    .from(schema.cargos)
    .where(and(eq(schema.cargos.concursoId, outroId), eq(schema.cargos.nome, 'Agente Administrativo')));
  const seg = await t.chamar('meuConcursoSeguir', {
    cookie: a.cookie,
    corpo: { concursoId: outroId, cargoId: cargo!.id },
  });
  expect(seg.statusCode, seg.body).toBe(200);
  const pix = await t.chamar('pagamentoPix', { cookie: a.cookie, corpo: { concursoId: outroId } });
  expect(pix.statusCode, pix.body).toBe(200);
  const [p] = await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, pix.json().pedidoId));
  await t.webhook('PAYMENT_CONFIRMED', p!.asaasPaymentId!);
  await t.app.deps.aguardarTarefas();
  const at = await t.chamar('meuConcursoAtivar', { cookie: a.cookie, params: { id: outroId } });
  expect(at.statusCode, at.body).toBe(200);
  await t.chamar('meAtualizar', { cookie: a.cookie, corpo: { cargoId: cargo!.id, onboardingConcluido: true } });
  expect(await usuario(t, a.id)).toMatchObject({ concursoId: outroId, acesso: true });
  return a;
}

/** Rotas de conteúdo com a guarda de acesso (402 sem pagamento). */
const ROTAS_PAGAS = ['offlinePacote', 'revisao', 'simuladosListar', 'liga'] as const;

describe('acesso por concurso (D59)', () => {
  it('o aluno de Palmital recebe 402 ao ativar o outro concurso e continua em Palmital', async () => {
    const a = await t.alunoPago();
    const seg = await t.chamar('meuConcursoSeguir', { cookie: a.cookie, corpo: { concursoId: outroId } });
    expect(seg.statusCode, seg.body).toBe(200);
    const at = await t.chamar('meuConcursoAtivar', { cookie: a.cookie, params: { id: outroId } });
    expect(at.statusCode).toBe(402);
    expect((await t.chamar('concurso', { cookie: a.cookie })).json().id).toBe(palmitalId);
    for (const r of ROTAS_PAGAS) expect((await t.chamar(r, { cookie: a.cookie })).statusCode, r).toBe(200);
  });

  it('se o concurso ativo não é um dos pagos, o conteúdo responde 402, sem mudar o banco', async () => {
    const a = await t.alunoPago();
    await t.db.update(schema.usuarios).set({ concursoId: outroId }).where(eq(schema.usuarios.id, a.id));
    for (const r of ROTAS_PAGAS) {
      const res = await t.chamar(r, { cookie: a.cookie });
      expect(res.statusCode, r).toBe(402);
      expect(res.json().codigo).toBe('sem_acesso');
    }
    expect(await usuario(t, a.id)).toMatchObject({ concursoId: outroId, acesso: true });
    await t.db.update(schema.usuarios).set({ concursoId: palmitalId }).where(eq(schema.usuarios.id, a.id));
    for (const r of ROTAS_PAGAS) expect((await t.chamar(r, { cookie: a.cookie })).statusCode, r).toBe(200);
  });

  it('sem concurso ativo gravado, o aluno pago de Palmital continua com acesso', async () => {
    const a = await t.alunoPago();
    await t.db.update(schema.usuarios).set({ concursoId: null }).where(eq(schema.usuarios.id, a.id));
    for (const r of ROTAS_PAGAS) expect((await t.chamar(r, { cookie: a.cookie })).statusCode, r).toBe(200);
  });

  it('o aluno que pagou só o outro concurso não abre o de Palmital (402)', async () => {
    const b = await alunoDoOutro();
    const seg = await t.chamar('meuConcursoSeguir', { cookie: b.cookie, corpo: { concursoId: palmitalId } });
    expect(seg.statusCode, seg.body).toBe(200);
    const at = await t.chamar('meuConcursoAtivar', { cookie: b.cookie, params: { id: palmitalId } });
    expect(at.statusCode).toBe(402);
    expect((await t.chamar('concurso', { cookie: b.cookie })).json().id).toBe(outroId);
  });

  it('a liga e o XP de quem estuda no outro concurso não mexem com o aluno de Palmital', async () => {
    const a = await t.alunoPago();
    await fazerLicao(t, a.cookie);
    const antes = await usuario(t, a.id);

    const b = await alunoDoOutro();
    await fazerLicao(t, b.cookie);
    await fazerLicao(t, b.cookie);

    const depois = await usuario(t, a.id);
    expect({ xp: depois.xpTotal, vidas: depois.vidas, gemas: depois.gemas, ofensiva: depois.ofensiva }).toEqual({
      xp: antes.xpTotal,
      vidas: antes.vidas,
      gemas: antes.gemas,
      ofensiva: antes.ofensiva,
    });

    const grupoDe = async (id: string) => {
      const [m] = await t.db
        .select({ grupoId: schema.ligasMembros.grupoId, concursoId: schema.ligasGrupos.concursoId })
        .from(schema.ligasMembros)
        .innerJoin(schema.ligasGrupos, eq(schema.ligasGrupos.id, schema.ligasMembros.grupoId))
        .where(eq(schema.ligasMembros.usuarioId, id));
      return m!;
    };
    const ga = await grupoDe(a.id);
    const gb = await grupoDe(b.id);
    expect(ga.concursoId).toBe(palmitalId);
    expect(gb.concursoId).toBe(outroId);
    const membrosA = await t.db
      .select({ u: schema.ligasMembros.usuarioId })
      .from(schema.ligasMembros)
      .where(eq(schema.ligasMembros.grupoId, ga.grupoId));
    expect(membrosA.map((m) => m.u)).not.toContain(b.id);
  });
});
