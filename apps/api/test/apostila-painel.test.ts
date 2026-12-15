import type { LightMyRequestResponse } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { NOME_COOKIE_APOSTILA, NOME_COOKIE_SESSAO } from '@fuse/shared/api';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { criarAlunoTeste, criarConvitePainel } from '../src/servicos/apostilaPainelCli.js';
import { gerarCodigoTotp } from '../src/servicos/totp.js';

/** D70: o painel do dono da Apostila Certa. */
let t: AmbienteTeste;
beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 60_000);
afterAll(() => t.fechar());

const cookieApostila = (r: LightMyRequestResponse) => {
  const c = r.cookies.find((x) => x.name === NOME_COOKIE_APOSTILA);
  return c ? `${NOME_COOKIE_APOSTILA}=${c.value}` : undefined;
};
const tokenDo = (link: string) => link.split('/painel/convite/')[1]!;

/** Convite → conta → login → 2FA ativado nesta sessão. */
async function dono(email = `dono${Date.now()}@apostila.com`) {
  const { link } = await criarConvitePainel(t.db, 'https://apostilacerta.com', t.relogio.agora());
  const aceite = await t.chamar('apostilaPainelConvite', {
    corpo: { token: tokenDo(link), nome: 'Dono da Apostila', email, senha: 'senha-do-dono-123' },
  });
  expect(aceite.statusCode, aceite.body).toBe(200);
  const login = await t.chamar('apostilaPainelEntrar', { corpo: { email, senha: 'senha-do-dono-123' } });
  expect(login.statusCode, login.body).toBe(200);
  expect(login.json()).toEqual({ proximo: 'configurar_2fa' });
  const cookie = cookieApostila(login)!;
  return { cookie, email, link };
}

describe('painel da apostila: convite, login e 2FA', () => {
  it('o convite vale uma vez e o painel só abre com o 2FA confirmado', async () => {
    const d = await dono();
    // O mesmo link não vale de novo.
    const outra = await t.chamar('apostilaPainelConvite', {
      corpo: { token: tokenDo(d.link), nome: 'Outra Pessoa', email: 'outra@x.com', senha: 'senha-qualquer-123' },
    });
    expect(outra.statusCode).toBe(400);

    expect((await t.chamar('apostilaPainelResumo', { cookie: d.cookie })).json().codigo).toBe('dois_fatores_necessario');
    const ini = await t.chamar('apostilaPainel2faIniciar', { cookie: d.cookie });
    expect(ini.statusCode, ini.body).toBe(200);
    expect(ini.json().emissor).toBe('Apostila Certa');
    const segredo = (ini.json().chaveManual as string).replace(/\s+/g, '');
    const at = await t.chamar('apostilaPainel2faAtivar', { cookie: d.cookie, corpo: { codigo: gerarCodigoTotp(segredo, t.relogio.agora()) } });
    expect(at.statusCode, at.body).toBe(200);
    expect(at.json().codigos).toHaveLength(10);
    expect((await t.chamar('apostilaPainelResumo', { cookie: d.cookie })).statusCode).toBe(200);

    // Novo login: pede o código de novo.
    t.relogio.avancar(30_000);
    const login = await t.chamar('apostilaPainelEntrar', { corpo: { email: d.email, senha: 'senha-do-dono-123' } });
    expect(login.json()).toEqual({ proximo: 'confirmar_2fa' });
    const c2 = cookieApostila(login)!;
    expect((await t.chamar('apostilaPainelAlunos', { cookie: c2 })).json().codigo).toBe('dois_fatores_pendente');
    const v = await t.chamar('apostilaPainel2faVerificar', { cookie: c2, corpo: { codigo: gerarCodigoTotp(segredo, t.relogio.agora()) } });
    expect(v.statusCode, v.body).toBe(200);
    expect((await t.chamar('apostilaPainelAlunos', { cookie: c2 })).statusCode).toBe(200);
    expect((await t.chamar('apostilaPainelSair', { cookie: c2 })).statusCode).toBe(200);
    expect((await t.chamar('apostilaPainelAlunos', { cookie: c2 })).statusCode).toBe(401);
    const login2 = await t.chamar('apostilaPainelEntrar', { corpo: { email: d.email, senha: 'senha-do-dono-123' } });
    const c3 = cookieApostila(login2)!;
    t.relogio.avancar(30_000);
    const v3 = await t.chamar('apostilaPainel2faVerificar', { cookie: c3, corpo: { codigo: gerarCodigoTotp(segredo, t.relogio.agora()) } });
    expect(v3.statusCode, v3.body).toBe(200);

    // O dono da apostila não entra no Fuse Aprova, nem como aluno da apostila.
    const token = c3.split('=').slice(1).join('=');
    expect((await t.chamar('super2faStatus', { cookie: `${NOME_COOKIE_SESSAO}=${token}` })).statusCode).toBe(403);
    expect((await t.chamar('apostilaMaterias', { cookie: c3 })).statusCode).toBe(403);
    expect((await t.chamar('apostilaLogin', { corpo: { email: d.email, senha: 'senha-do-dono-123' } })).statusCode).toBe(401);
  });

  it('aluno e superadmin do Fuse Aprova não entram no painel', async () => {
    const s = await t.superadmin();
    expect((await t.chamar('apostilaPainelEntrar', { corpo: { email: s.email, senha: s.senha } })).statusCode).toBe(401);
    const a = await criarAlunoTeste(t.db, `teste${Date.now()}@apostila.com`);
    expect((await t.chamar('apostilaPainelEntrar', { corpo: { email: a.email, senha: a.senha } })).statusCode).toBe(401);
    const login = await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: a.senha } });
    expect((await t.chamar('apostilaPainelResumo', { cookie: cookieApostila(login)! })).statusCode).toBe(403);
  });
});

describe('painel da apostila: números', () => {
  it('a conta de teste entra liberada e fica fora da receita', async () => {
    const d = await dono(`dono-num${Date.now()}@apostila.com`);
    const ini = await t.chamar('apostilaPainel2faIniciar', { cookie: d.cookie });
    const segredo = (ini.json().chaveManual as string).replace(/\s+/g, '');
    await t.chamar('apostilaPainel2faAtivar', { cookie: d.cookie, corpo: { codigo: gerarCodigoTotp(segredo, t.relogio.agora()) } });

    const antes = (await t.chamar('apostilaPainelResumo', { cookie: d.cookie })).json();
    const a = await criarAlunoTeste(t.db, `teste-num${Date.now()}@apostila.com`);
    const login = await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: a.senha } });
    expect(login.json().comprado).toBe(true);
    expect((await t.chamar('apostilaMaterias', { cookie: cookieApostila(login)! })).statusCode).toBe(200);

    const depois = (await t.chamar('apostilaPainelResumo', { cookie: d.cookie })).json();
    expect(depois.alunos).toBe(antes.alunos + 1);
    expect(depois.contasTeste).toBe(antes.contasTeste + 1);
    expect(depois.receitaCentavos).toBe(antes.receitaCentavos);
    expect(depois.dias).toHaveLength(14);

    const lista = (await t.chamar('apostilaPainelAlunos', { cookie: d.cookie, query: { busca: a.email } })).json();
    expect(lista.alunos).toHaveLength(1);
    expect(lista.alunos[0]).toMatchObject({ email: a.email, situacao: 'teste' });
    // O próprio dono (superadmin) não aparece como aluno.
    expect((await t.chamar('apostilaPainelAlunos', { cookie: d.cookie, query: { busca: d.email } })).json().total).toBe(0);

    const ficha = await t.chamar('apostilaPainelAluno', { cookie: d.cookie, params: { id: lista.alunos[0].id } });
    expect(ficha.statusCode, ficha.body).toBe(200);
    expect(ficha.json().pedidos[0]).toMatchObject({ valorCentavos: 0, status: 'pago', metodo: 'manual' });
    const pags = (await t.chamar('apostilaPainelPagamentos', { cookie: d.cookie })).json();
    expect(pags.pagamentos.some((p: { email: string }) => p.email === a.email)).toBe(true);
  });
});
