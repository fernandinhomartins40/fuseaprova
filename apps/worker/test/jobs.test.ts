import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { criarBancoTeste, type BancoTeste } from '@fuse/db/teste';
import { completarCpf } from '@fuse/shared';
import { JOBS_WORKER } from '@fuse/shared/api';
import { definirJobs } from '../src/agenda.js';
import {
  enviarComunicacoes,
  enviarLembretes,
  enviarPushIntensivo,
  enviarEmailsVolta,
  executarBackup,
  expirarPix,
  fecharLiga,
  semanaAFechar,
  horariosDaRodada,
  limparSessoes,
  limpezaLegal,
  resetarVidas,
  verificarOfensivas,
  type EnviadorPush,
} from '../src/jobs/index.js';
import { comTrava, executarRegistrado, logMudo, type Log } from '../src/util.js';

let b: BancoTeste;
let concursoId: string;
let n = 0;
const { usuarios, ligasGrupos, ligasMembros, pedidos, sessoes, pushInscricoes, sessoesEstudo, conquistasUsuario, comunicacoes, comunicacoesEnvios } = schema;

beforeAll(async () => {
  b = await criarBancoTeste({ seed: { semCatalogo: true } });
  concursoId = b.seed!.concursoId;
}, 60_000);
afterAll(() => b.fechar());

async function aluno(extra: Partial<typeof usuarios.$inferInsert> = {}) {
  n++;
  const [u] = await b.db
    .insert(usuarios)
    .values({ nome: `Aluno ${n} Teste`, email: `w${n}@teste.com`, cpf: completarCpf(String(300000000 + n)), acesso: true, concursoId, ...extra })
    .returning();
  return u!;
}

async function u(id: string) {
  return (await b.db.select().from(usuarios).where(eq(usuarios.id, id)))[0]!;
}

describe('fechar liga (domingo 23:59)', () => {
  it('3 primeiros sobem (+50 gemas), 3 últimos descem, cria grupos novos', async () => {
    const semana = '2026-11-02';
    const [g] = await b.db.insert(ligasGrupos).values({ semana, divisao: 'prata', concursoId }).returning();
    const membros = [];
    for (let i = 0; i < 12; i++) {
      const a = await aluno({ divisao: 'prata', gemas: 0 });
      membros.push(a);
      await b.db.insert(ligasMembros).values({
        grupoId: g!.id,
        usuarioId: a.id,
        semana,
        xpSemana: 1000 - i * 10,
        alcancadoEm: new Date(`2026-11-03T1${i % 10}:00:00Z`),
      });
    }
    const agora = new Date('2026-11-08T23:59:00-03:00');
    const r = await fecharLiga(b.db, agora);
    expect(r).toMatchObject({ grupos: 1, subiram: 3, desceram: 3 });
    expect((await u(membros[0]!.id))).toMatchObject({ divisao: 'ouro', gemas: 50 });
    expect((await u(membros[3]!.id)).divisao).toBe('prata');
    expect((await u(membros[11]!.id)).divisao).toBe('bronze');
    const [m] = await b.db.select().from(ligasMembros).where(eq(ligasMembros.usuarioId, membros[0]!.id));
    expect(m).toMatchObject({ resultado: 'subiu', posicaoFinal: 1 });
    const ouro = await b.db.select().from(conquistasUsuario).where(eq(conquistasUsuario.usuarioId, membros[0]!.id));
    expect(ouro.map((c) => c.codigo)).toContain('liga_ouro');
    const novos = await b.db.select().from(ligasGrupos).where(eq(ligasGrupos.semana, '2026-11-09'));
    expect(novos.map((x) => x.divisao).sort()).toEqual(['bronze', 'ouro', 'prata']);
    // rodar de novo não fecha duas vezes
    expect((await fecharLiga(b.db, agora)).grupos).toBe(0);
  });

  it('semana a fechar: a corrente só no último minuto do domingo (auditoria PIE R3-05)', () => {
    expect(semanaAFechar(new Date('2026-11-08T23:59:00-03:00'))).toBe('2026-11-02');
    expect(semanaAFechar(new Date('2026-11-08T22:59:00-03:00'))).toBe('2026-10-26');
    // worker fora no domingo: na segunda fecha a semana que acabou, não a nova
    expect(semanaAFechar(new Date('2026-11-09T00:59:00-03:00'))).toBe('2026-11-02');
  });

  it('empate: vence quem chegou primeiro; grupo pequeno não rebaixa; bronze não desce', async () => {
    const semana = '2026-11-16';
    const [g] = await b.db.insert(ligasGrupos).values({ semana, divisao: 'bronze', concursoId }).returning();
    const a1 = await aluno();
    const a2 = await aluno();
    const a3 = await aluno();
    const a4 = await aluno();
    await b.db.insert(ligasMembros).values([
      { grupoId: g!.id, usuarioId: a1.id, semana, xpSemana: 50, alcancadoEm: new Date('2026-11-17T12:00:00Z') },
      { grupoId: g!.id, usuarioId: a2.id, semana, xpSemana: 50, alcancadoEm: new Date('2026-11-17T10:00:00Z') },
      { grupoId: g!.id, usuarioId: a3.id, semana, xpSemana: 40, alcancadoEm: new Date('2026-11-17T10:00:00Z') },
      { grupoId: g!.id, usuarioId: a4.id, semana, xpSemana: 10, alcancadoEm: new Date('2026-11-17T10:00:00Z') },
    ]);
    await fecharLiga(b.db, new Date('2026-11-22T23:59:00-03:00'));
    const pos = async (id: string) => (await b.db.select().from(ligasMembros).where(eq(ligasMembros.usuarioId, id)))[0]!;
    expect((await pos(a2.id)).posicaoFinal).toBe(1);
    expect((await pos(a1.id)).posicaoFinal).toBe(2);
    expect((await pos(a4.id)).resultado).toBe('ficou');
    expect((await u(a3.id)).divisao).toBe('prata');
  });
});

describe('jobs diários', () => {
  it('00:00 vidas voltam para 5', async () => {
    const a = await aluno({ vidas: 1 });
    expect(await resetarVidas(b.db, new Date('2026-11-10T00:00:00-03:00'))).toBeGreaterThanOrEqual(1);
    expect((await u(a.id)).vidas).toBe(5);
  });

  it('00:05 ofensiva zera sem protetor e consome protetor quando há', async () => {
    const agora = new Date('2026-11-10T00:05:00-03:00');
    const sem = await aluno({ ofensiva: 4, ofensivaRecorde: 4, ultimoDiaEstudo: '2026-11-08' });
    const com = await aluno({ ofensiva: 6, ofensivaRecorde: 6, ultimoDiaEstudo: '2026-11-08', protetores: 2 });
    const ok = await aluno({ ofensiva: 3, ofensivaRecorde: 3, ultimoDiaEstudo: '2026-11-09' });
    const r = await verificarOfensivas(b.db, agora);
    expect(r.zeradas).toBeGreaterThanOrEqual(1);
    expect((await u(sem.id)).ofensiva).toBe(0);
    expect(await u(com.id)).toMatchObject({ ofensiva: 6, protetores: 1, ultimoDiaEstudo: '2026-11-09' });
    expect((await u(ok.id)).ofensiva).toBe(3);
  });

  it('expira Pix vencidos e limpa sessões expiradas', async () => {
    const a = await aluno();
    const agora = new Date('2026-11-10T12:00:00-03:00');
    const [p1] = await b.db.insert(pedidos).values({ usuarioId: a.id, valorCentavos: 39700, pixExpiraEm: new Date(agora.getTime() - 1000) }).returning();
    const [p2] = await b.db.insert(pedidos).values({ usuarioId: a.id, valorCentavos: 39700, pixExpiraEm: new Date(agora.getTime() + 60_000) }).returning();
    expect(await expirarPix(b.db, agora)).toBe(1);
    const st = async (id: string) => (await b.db.select().from(pedidos).where(eq(pedidos.id, id)))[0]!.status;
    expect(await st(p1!.id)).toBe('vencido');
    expect(await st(p2!.id)).toBe('pendente');
    await b.db.insert(sessoes).values([
      { usuarioId: a.id, tokenHash: `h${n}a`, expiraEm: new Date(agora.getTime() - 1) },
      { usuarioId: a.id, tokenHash: `h${n}b`, expiraEm: new Date(agora.getTime() + 1e6) },
    ]);
    expect((await limparSessoes(b.db, agora)).sessoes).toBe(1);
  });

  it('D26: apaga só o que passou do prazo legal (acesso 6 meses; auditoria e webhooks 5 anos)', async () => {
    const a = await aluno();
    const agora = new Date('2026-11-10T12:00:00-03:00');
    const dias = (d: number) => new Date(agora.getTime() - d * 86_400_000);
    await b.db.insert(schema.registrosAcesso).values([
      { usuarioId: a.id, evento: 'login', ip: '200.1.1.1', criadoEm: dias(190) },
      { usuarioId: a.id, evento: 'login', ip: '200.1.1.2', criadoEm: dias(170) },
    ]);
    await b.db.insert(schema.auditoria).values([
      { acao: 'teste.velho', alvo: `usuario:${a.id}`, criadoEm: dias(5 * 366) },
      { acao: 'teste.novo', alvo: `usuario:${a.id}`, criadoEm: dias(30) },
    ]);
    await b.db.insert(schema.webhookEventos).values([
      { id: `evt_velho_${n}`, evento: 'PAYMENT_RECEIVED', corpo: {}, recebidoEm: dias(5 * 366) },
      { id: `evt_novo_${n}`, evento: 'PAYMENT_RECEIVED', corpo: {}, recebidoEm: dias(30) },
    ]);
    expect(await limpezaLegal(b.db, agora)).toEqual({ acessos: 1, auditoria: 1, webhooks: 1, testes: 0 });
    const ips = (await b.db.select().from(schema.registrosAcesso).where(eq(schema.registrosAcesso.usuarioId, a.id))).map((r) => r.ip);
    expect(ips).toEqual(['200.1.1.2']);
  });
});

describe('lembretes (a cada 5 min)', () => {
  function enviadorFalso(expirar = false) {
    const enviados: { endpoint: string; payload: string }[] = [];
    const e: EnviadorPush = {
      async enviar(i, payload) {
        enviados.push({ endpoint: i.endpoint, payload });
        return expirar ? { ok: false, expirada: true } : { ok: true };
      },
    };
    return { e, enviados };
  }
  beforeEach(async () => {
    await b.db.update(usuarios).set({ lembreteHora: null });
  });

  it('cobre os 5 minutos da rodada', () => {
    expect(horariosDaRodada(new Date('2026-11-10T19:05:00-03:00'))).toEqual(['19:05', '19:04', '19:03', '19:02', '19:01']);
  });

  it('só quem tem lembrete no horário, meta não cumprida e máximo 1 por dia', async () => {
    const agora = new Date('2026-11-10T19:05:00-03:00');
    const alvo = await aluno({ lembreteHora: '19:03', ofensiva: 8, ofensivaRecorde: 8, ultimoDiaEstudo: '2026-11-09' });
    const outroHorario = await aluno({ lembreteHora: '20:00' });
    const cumpriu = await aluno({ lembreteHora: '19:05' });
    const desligado = await aluno({ lembreteHora: '19:05', notificacoes: false });
    const apostila = await aluno({ lembreteHora: '19:03', marca: 'apostila' }); // D68
    for (const x of [alvo, outroHorario, cumpriu, desligado, apostila]) {
      await b.db.insert(pushInscricoes).values({ usuarioId: x.id, endpoint: `https://push.exemplo.com/${x.id}`, p256dh: 'k', auth: 'a' });
    }
    await b.db.insert(sessoesEstudo).values({ usuarioId: cumpriu.id, tipo: 'licao', concluidaEm: new Date('2026-11-10T08:00:00-03:00') });
    const { e, enviados } = enviadorFalso();
    const r = await enviarLembretes(b.db, e, agora);
    expect(r.enviados).toBe(1);
    expect(enviados).toHaveLength(1);
    expect(enviados[0]!.endpoint).toContain(alvo.id);
    // D30: texto e tela da mesma regra do app (escolherLembrete); todo push leva uma rota válida
    expect(JSON.parse(enviados[0]!.payload)).toMatchObject({ titulo: 'Ofensiva de 8 dias: não pare agora', url: '/aprender', tipo: 'trilha' });
    expect((await enviarLembretes(b.db, e, new Date('2026-11-10T19:05:30-03:00'))).enviados).toBe(0);
  });

  it('D30: erros vencidos e tema fraco abrem a tela certa', async () => {
    const a = await aluno({ lembreteHora: '07:00' });
    await b.db.insert(pushInscricoes).values({ usuarioId: a.id, endpoint: `https://push.exemplo.com/r${a.id}`, p256dh: 'k', auth: 'a' });
    const [q] = await b.db.select().from(schema.questoes).limit(1);
    await b.db.update(schema.questoes).set({ status: 'publicada' }).where(eq(schema.questoes.id, q!.id));
    // 5 erros no mesmo assunto: tema fraco
    for (let i = 0; i < 5; i++)
      await b.db.insert(schema.tentativas).values({ usuarioId: a.id, questaoId: q!.id, resposta: 'A', acertou: false } as typeof schema.tentativas.$inferInsert);
    await b.db
      .insert(schema.revisoes)
      .values({ usuarioId: a.id, questaoId: q!.id, venceEm: new Date('2026-11-12T06:00:00-03:00') });
    const { e, enviados } = enviadorFalso();
    await enviarLembretes(b.db, e, new Date('2026-11-12T07:00:00-03:00'));
    expect(JSON.parse(enviados[0]!.payload)).toMatchObject({
      titulo: '1 erro esperando revisão',
      url: '/revisar/praticar',
      tipo: 'revisao_vencida',
    });
    // sem revisão vencida, o tema fraco vira o reforço do assunto
    await b.db.delete(schema.revisoes).where(eq(schema.revisoes.usuarioId, a.id));
    enviados.length = 0;
    await enviarLembretes(b.db, e, new Date('2026-11-13T07:00:00-03:00'));
    const p = JSON.parse(enviados[0]!.payload) as { tipo: string; url: string };
    expect(p.tipo).toBe('tema_fraco');
    expect(p.url).toBe(`/reforco/praticar?assunto=${q!.assuntoId}`);
  });

  it('texto padrão sem ofensiva e remove inscrições expiradas', async () => {
    const a = await aluno({ lembreteHora: '08:00' });
    await b.db.insert(pushInscricoes).values({ usuarioId: a.id, endpoint: `https://push.exemplo.com/x${a.id}`, p256dh: 'k', auth: 'a' });
    const { e, enviados } = enviadorFalso(true);
    const r = await enviarLembretes(b.db, e, new Date('2026-11-11T08:00:00-03:00'));
    expect(JSON.parse(enviados[0]!.payload)).toMatchObject({ titulo: 'Hora de estudar', url: '/aprender' });
    expect(r.inscricoesRemovidas).toBe(1);
    expect(await b.db.select().from(pushInscricoes).where(eq(pushInscricoes.usuarioId, a.id))).toHaveLength(0);
  });
  it('sentimos sua falta: 2 dias sem estudar recebe o texto de volta; 4 dias, nada', async () => {
    const a = await aluno({ lembreteHora: '18:00', ultimoDiaEstudo: '2026-11-18' });
    await b.db.insert(pushInscricoes).values({ usuarioId: a.id, endpoint: `https://push.exemplo.com/v${a.id}`, p256dh: 'k', auth: 'a' });
    const { e, enviados } = enviadorFalso();
    await enviarLembretes(b.db, e, new Date('2026-11-20T18:00:00-03:00'));
    expect(JSON.parse(enviados[0]!.payload)).toMatchObject({ titulo: 'A Capi sentiu sua falta', url: '/aprender' });
    enviados.length = 0;
    const r = await enviarLembretes(b.db, e, new Date('2026-11-22T18:00:00-03:00'));
    expect(r.candidatos).toBe(1);
    expect(enviados).toHaveLength(0);
  });
});

describe('push do Intensivão (7h e 20h)', () => {
  const enviados: { endpoint: string; payload: string }[] = [];
  const e: EnviadorPush = {
    async enviar(i, payload) {
      enviados.push({ endpoint: i.endpoint, payload });
      return { ok: true };
    },
  };
  const manha = new Date('2027-02-02T07:00:00-03:00'); // 19 dias para a prova de 21/02
  const noite = new Date('2027-02-02T20:00:00-03:00');

  async function comPush(extra: Partial<typeof usuarios.$inferInsert> = {}) {
    const a = await aluno({ lembreteHora: '19:00', ...extra });
    await b.db.insert(pushInscricoes).values({ usuarioId: a.id, endpoint: `https://push.exemplo.com/i${a.id}`, p256dh: 'k', auth: 'a' });
    return a;
  }

  it('dentro da janela: 7h manda a meta; 20h só para quem não fechou o dia', async () => {
    await b.db.update(schema.concursos).set({ dataProva: '2027-02-21' }).where(eq(schema.concursos.id, concursoId));
    await b.db.update(usuarios).set({ lembreteHora: null });
    const aberto = await comPush();
    const fechado = await comPush();
    const semOptIn = await comPush({ notificacoes: false });
    const semAcesso = await comPush({ acesso: false });
    const excluido = await comPush({ excluidoEm: new Date('2027-01-01') });
    const bloqueado = await comPush({ bloqueadoEm: new Date('2027-01-01') });
    const outraMarca = await comPush({ marca: 'apostila' });
    await b.db.insert(schema.intensivoDias).values({ usuarioId: fechado.id, dia: '2027-02-02', blocosFeitos: [], fechadoEm: noite });
    void [semOptIn, semAcesso, excluido, bloqueado, outraMarca];

    enviados.length = 0;
    const m = await enviarPushIntensivo(b.db, e, 'manha', manha);
    expect(m.enviados).toBe(2);
    expect(enviados.map((x) => x.endpoint).sort()).toEqual(
      [`https://push.exemplo.com/i${aberto.id}`, `https://push.exemplo.com/i${fechado.id}`].sort(),
    );
    const p = JSON.parse(enviados[0]!.payload) as { corpo: string; url: string };
    expect(p.url).toBe('/intensivao');
    expect(p.corpo).toMatch(/^Seu plano de hoje: \d+ questões$/);

    enviados.length = 0;
    expect((await enviarPushIntensivo(b.db, e, 'noite', noite)).enviados).toBe(1);
    expect(enviados[0]!.endpoint).toContain(aberto.id);
    expect(JSON.parse(enviados[0]!.payload)).toMatchObject({ corpo: 'Falta pouco para fechar o dia do Intensivão', url: '/intensivao' });
  });

  it('fora da janela, na véspera, no dia da prova ou desligado: nada', async () => {
    const dia = (d: string) => new Date(`${d}T07:00:00-03:00`);
    enviados.length = 0;
    for (const d of ['2027-01-21', '2027-02-20', '2027-02-21', '2027-02-22']) {
      expect((await enviarPushIntensivo(b.db, e, 'manha', dia(d))).enviados, d).toBe(0);
    }
    await b.db.update(schema.concursos).set({ intensivoLigado: false }).where(eq(schema.concursos.id, concursoId));
    expect((await enviarPushIntensivo(b.db, e, 'manha', manha)).enviados).toBe(0);
    await b.db.update(schema.concursos).set({ intensivoLigado: true }).where(eq(schema.concursos.id, concursoId));
    expect((await enviarPushIntensivo(b.db, e, 'manha', dia('2027-01-22'))).enviados).toBeGreaterThan(0);
    expect(enviados.length).toBeGreaterThan(0);
  });
});

describe('e-mail de volta (3, 7 e 14 dias sem estudar)', () => {
  it('só quem ligou os lembretes e está num dos marcos; falha de um não para os outros', async () => {
    await b.db.update(usuarios).set({ lembreteHora: null });
    const agora = new Date('2026-11-25T10:00:00-03:00');
    const tres = await aluno({ lembreteHora: '19:00', ultimoDiaEstudo: '2026-11-22' });
    const sete = await aluno({ lembreteHora: '19:00', ultimoDiaEstudo: '2026-11-18' });
    await aluno({ lembreteHora: '19:00', ultimoDiaEstudo: '2026-11-21' }); // 4 dias
    await aluno({ lembreteHora: null, ultimoDiaEstudo: '2026-11-22' }); // sem lembrete
    await aluno({ lembreteHora: '19:00', notificacoes: false, ultimoDiaEstudo: '2026-11-22' });
    await aluno({ lembreteHora: '19:00', acesso: false, ultimoDiaEstudo: '2026-11-22' });
    await aluno({ lembreteHora: '19:00', marca: 'apostila', ultimoDiaEstudo: '2026-11-22' }); // D68
    const enviados: { para: string; assunto: string; texto: string }[] = [];
    const email = {
      async enviar(m: { para: string; assunto: string; html: string; texto: string }) {
        if (m.para === sete.email) throw new Error('caixa cheia');
        enviados.push(m);
      },
    };
    const r = await enviarEmailsVolta(b.db, { email, appUrl: 'https://app.x' }, agora);
    expect(r).toEqual({ candidatos: 2, enviados: 1, falhas: 1 });
    expect(enviados[0]).toMatchObject({ para: tres.email, assunto: 'Faz 3 dias que você não estuda' });
    expect(enviados[0]!.texto).toContain('https://app.x/configuracoes');
    expect(await enviarEmailsVolta(b.db, { email: null, appUrl: 'x' }, agora)).toEqual({ desligado: 'e-mail não configurado' });
  });
});

describe('backup e agendamento', () => {
  const erros: string[] = [];
  const log: Log = { info: () => {}, warn: () => {}, error: (_o, m) => erros.push(m ?? '') };

  it('roda o script e registra a falha', async () => {
    const pasta = mkdtempSync(join(tmpdir(), 'fuse-bkp-'));
    const ok = join(pasta, 'ok.sh');
    const falha = join(pasta, 'falha.sh');
    // Recursos de bash que o dash (sh do Debian) recusa, como no infra/backup/backup.sh (R5-01).
    writeFileSync(ok, 'set -Eeuo pipefail\nmapfile -t x < <(echo a)\n[[ -n "${x[0]}" ]]\necho feito\nexit 0\n');
    writeFileSync(falha, 'echo erro >&2\nexit 3\n');
    expect((await executarBackup(ok, log)).ok).toBe(true);
    const r = await executarBackup(falha, log);
    expect(r).toMatchObject({ ok: false, codigo: 3 });
    expect(erros).toContain('backup falhou');
    expect((await executarBackup(join(pasta, 'nao-existe.sh'), log)).ok).toBe(false);
  });

  it('trava: o mesmo job não roda em paralelo', async () => {
    let solta!: () => void;
    const lento = comTrava('x', () => new Promise<number>((res) => (solta = () => res(1))), logMudo);
    expect(await comTrava('x', async () => 2, logMudo)).toBeNull();
    solta();
    expect(await lento).toBe(1);
    expect(await comTrava('x', async () => 3, logMudo)).toBe(3);
  });

  it('todos os jobs da seção 8.7 com os horários certos', () => {
    const jobs = definirJobs({ db: b.db, push: null, log: logMudo });
    expect(Object.fromEntries(jobs.map((j) => [j.nome, j.cron]))).toEqual({
      'fechar-liga': '59 * * * *',
      'intensivo-manha': '0 7 * * *',
      'intensivo-noite': '0 20 * * *',
      'resetar-vidas': '0 0 * * *',
      'verificar-ofensivas': '5 0 * * *',
      'enviar-lembretes': '*/5 * * * *',
      'expirar-pix': '*/10 * * * *',
      'limpar-sessoes': '0 3 * * *',
      backup: '30 3 * * *',
      'enviar-comunicacoes': '* * * * *',
      'email-volta': '0 10 * * *',
      alertas: '*/15 * * * *',
      radar: '0 4 * * 1',
      incidencia: '45 4 * * *',
    });
    expect(jobs.map((j) => j.nome)).toEqual(JOBS_WORKER.map((j) => j.nome));
  });

  it('D78: o job incidencia recalcula a chance de cair e fica registrado', async () => {
    const jobs = definirJobs({ db: b.db, push: null, log: logMudo });
    const r = (await jobs.find((j) => j.nome === 'incidencia')!.executar()) as { provas: number };
    expect(r.provas).toBeGreaterThanOrEqual(0);
    const [ex] = await b.db.select().from(schema.jobsExecucoes).where(eq(schema.jobsExecucoes.job, 'incidencia'));
    expect(ex).toMatchObject({ ok: true });
  });
});

describe('D13: execuções registradas e fila de comunicação', () => {
  it('cada execução vai para jobs_execucoes, com sucesso, falha e { ok: false }', async () => {
    const agora = () => new Date('2026-11-10T12:00:00-03:00');
    await executarRegistrado(b.db, 'teste-ok', async () => ({ n: 1 }), logMudo, agora);
    await executarRegistrado(b.db, 'teste-erro', async () => {
      throw new Error('explodiu');
    }, logMudo, agora);
    await executarRegistrado(b.db, 'teste-backup', async () => ({ ok: false, erro: 'código de saída 1' }), logMudo, agora);
    const linhas = await b.db.select().from(schema.jobsExecucoes);
    const por = (j: string) => linhas.find((l) => l.job === j)!;
    expect(por('teste-ok')).toMatchObject({ ok: true, resultado: { n: 1 }, erro: null });
    expect(por('teste-ok').terminadoEm).not.toBeNull();
    expect(por('teste-erro')).toMatchObject({ ok: false, erro: 'explodiu' });
    expect(por('teste-backup')).toMatchObject({ ok: false, erro: 'código de saída 1' });
  });

  it('envia só para quem tem opt-in, respeita 1 por aluno em 24 h e conclui', async () => {
    const agora = new Date('2026-11-10T12:00:00-03:00');
    const com = await aluno({ marketing: true });
    const sem = await aluno({ marketing: false });
    const [c] = await b.db
      .insert(comunicacoes)
      .values({ canal: 'email', segmento: 'pagos', assunto: 'Novidade', mensagem: 'Questões novas!', link: '/aprender', total: 2, criadoEm: agora })
      .returning();
    await b.db.insert(comunicacoesEnvios).values([
      { comunicacaoId: c!.id, usuarioId: com.id },
      { comunicacaoId: c!.id, usuarioId: sem.id },
    ]);
    const enviados: { para: string; assunto: string; html: string }[] = [];
    const email = { enviar: async (m: { para: string; assunto: string; html: string }) => void enviados.push(m) };
    const r = await enviarComunicacoes(b.db, { email, push: null, appUrl: 'https://app.teste' }, agora);
    expect(r).toMatchObject({ enviados: 1, ignorados: 1, concluidas: 1 });
    expect(enviados[0]).toMatchObject({ para: com.email, assunto: 'Novidade' });
    expect(enviados[0]!.html).toContain('https://app.teste/configuracoes');
    const [fim] = await b.db.select().from(comunicacoes).where(eq(comunicacoes.id, c!.id));
    expect(fim!.status).toBe('concluida');

    // Outra comunicação no mesmo dia: o aluno já recebeu uma, fica de fora.
    const [c2] = await b.db.insert(comunicacoes).values({ canal: 'email', segmento: 'pagos', assunto: 'Outra', mensagem: 'Mais uma', total: 1, criadoEm: agora }).returning();
    await b.db.insert(comunicacoesEnvios).values({ comunicacaoId: c2!.id, usuarioId: com.id });
    const r2 = await enviarComunicacoes(b.db, { email, push: null, appUrl: 'https://app.teste' }, new Date(agora.getTime() + 60_000));
    expect(r2).toMatchObject({ enviados: 0, ignorados: 1 });
    // Sem SMTP a comunicação é pausada (S-17): nada vira falha nem "concluída".
    const [c3] = await b.db.insert(comunicacoes).values({ canal: 'email', segmento: 'todos', assunto: 'Sem SMTP', mensagem: 'x', total: 1, criadoEm: agora }).returning();
    const outro = await aluno({ marketing: true });
    await b.db.insert(comunicacoesEnvios).values({ comunicacaoId: c3!.id, usuarioId: outro.id });
    const r3 = await enviarComunicacoes(b.db, { email: null, push: null, appUrl: 'https://app.teste' }, agora);
    expect(r3).toMatchObject({ falhas: 0, pausadas: 1, ok: false });
    expect((await b.db.select().from(comunicacoes).where(eq(comunicacoes.id, c3!.id)))[0]!.status).toBe('pausada');
  });
});
