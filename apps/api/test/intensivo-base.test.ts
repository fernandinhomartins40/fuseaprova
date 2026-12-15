import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { intensivoDoConcurso } from '../src/servicos/concursos.js';

/** Intensivão I2: janela na resposta do concurso, edição pelo superadmin e versão do app. */
let t: AmbienteTeste;
let adm: Awaited<ReturnType<AmbienteTeste['admin']>>;
let sup: Awaited<ReturnType<AmbienteTeste['superadmin']>>;
let aluno: Awaited<ReturnType<AmbienteTeste['cadastrar']>>;
let concursoId: string;

beforeAll(async () => {
  t = await criarAmbienteTeste({ inicio: '2026-12-15T12:00:00-03:00' });
  adm = await t.admin();
  sup = await t.superadmin();
  aluno = await t.cadastrar();
  concursoId = (await t.chamar('adminConcursosListar', { cookie: adm.cookie })).json().itens[0].id;
  await t.db.update(schema.concursos).set({ dataProva: '2027-02-21' }).where(eq(schema.concursos.id, concursoId));
}, 90_000);
afterAll(() => t.fechar());

const em = (dia: string) => new Date(`${dia}T12:00:00-03:00`);
const prova = { dataProva: '2027-02-21', intensivoInicio: null, intensivoLigado: true };

describe('janela do intensivo', () => {
  it('antes da janela e sem data: fora', () => {
    expect(intensivoDoConcurso(prova, em('2027-01-21'))).toEqual({ ativo: false, fase: 'fora', diaDoPlano: null, diasParaProva: 31 });
    expect(intensivoDoConcurso({ ...prova, dataProva: null }, em('2027-01-21'))).toEqual({ ativo: false, fase: 'fora', diaDoPlano: null, diasParaProva: null });
  });
  it('dentro: dia 1 em 22/01, normal, leve, véspera e prova', () => {
    expect(intensivoDoConcurso(prova, em('2027-01-22'))).toEqual({ ativo: true, fase: 'normal', diaDoPlano: 1, diasParaProva: 30 });
    expect(intensivoDoConcurso(prova, em('2027-02-10'))).toMatchObject({ fase: 'normal', diaDoPlano: 20, diasParaProva: 11 });
    expect(intensivoDoConcurso(prova, em('2027-02-17'))).toMatchObject({ fase: 'leve', diasParaProva: 4 });
    expect(intensivoDoConcurso(prova, em('2027-02-20'))).toMatchObject({ fase: 'vespera', diaDoPlano: 30 });
    expect(intensivoDoConcurso(prova, em('2027-02-21'))).toMatchObject({ ativo: true, fase: 'prova', diaDoPlano: 31, diasParaProva: 0 });
  });
  it('depois da prova: fora', () => {
    expect(intensivoDoConcurso(prova, em('2027-02-22'))).toEqual({ ativo: false, fase: 'fora', diaDoPlano: null, diasParaProva: null });
  });
  it('desligado: fora mesmo dentro da janela', () => {
    expect(intensivoDoConcurso({ ...prova, intensivoLigado: false }, em('2027-02-10'))).toMatchObject({ ativo: false, fase: 'fora', diasParaProva: 11 });
  });
  it('início antecipado alarga a janela', () => {
    const c = { ...prova, intensivoInicio: '2027-01-01' };
    expect(intensivoDoConcurso(c, em('2027-01-05'))).toMatchObject({ ativo: true, fase: 'normal', diaDoPlano: 5 });
    expect(intensivoDoConcurso(c, em('2026-12-31'))).toMatchObject({ ativo: false });
  });
});

describe('GET /concurso', () => {
  it('traz o intensivo; fora da janela e ligado vira ativo false', async () => {
    const fora = (await t.chamar('concurso', { cookie: aluno.cookie })).json();
    expect(fora.intensivo).toMatchObject({ ativo: false, fase: 'fora' });
    await t.db.update(schema.concursos).set({ dataProva: '2026-12-25' }).where(eq(schema.concursos.id, concursoId));
    const dentro = (await t.chamar('concurso', { cookie: aluno.cookie })).json();
    expect(dentro.intensivo).toMatchObject({ ativo: true, fase: 'normal', diasParaProva: 10 });
  });
});

describe('edição pelo superadmin', () => {
  it('admin comum não muda o intensivo; superadmin muda e a resposta acompanha', async () => {
    const proibido = await t.chamar('adminConcursoAtualizar', { cookie: adm.cookie, params: { id: concursoId }, corpo: { intensivoLigado: false } });
    expect(proibido.statusCode).toBe(403);
    const ok = await t.chamar('adminConcursoAtualizar', { cookie: sup.cookie, params: { id: concursoId }, corpo: { intensivoLigado: false } });
    expect(ok.statusCode, ok.body).toBe(200);
    expect(ok.json()).toMatchObject({ intensivoLigado: false, intensivoInicio: null });
    expect((await t.chamar('concurso', { cookie: aluno.cookie })).json().intensivo.ativo).toBe(false);
    const volta = await t.chamar('adminConcursoAtualizar', { cookie: sup.cookie, params: { id: concursoId }, corpo: { intensivoLigado: true, intensivoInicio: '2026-12-10' } });
    expect(volta.json()).toMatchObject({ intensivoLigado: true, intensivoInicio: '2026-12-10' });
    expect((await t.chamar('concurso', { cookie: aluno.cookie })).json().intensivo).toMatchObject({ ativo: true, diaDoPlano: 6 });
  });
});

describe('GET /app/versao', () => {
  it('padrão 0.0.0, público, e o superadmin edita', async () => {
    expect((await t.chamar('appVersao')).json()).toEqual({ minima: '0.0.0', atual: '0.0.0' });
    const atual = (await t.chamar('superConfiguracoes', { cookie: sup.cookie })).json().valores;
    const corpo = { ...atual, appVersaoMinima: '1.4.0', appVersaoAtual: '1.5.2', motivo: 'Exigir o Intensivão', confirmacao: { senha: sup.senha } };
    expect((await t.chamar('superConfiguracoesSalvar', { cookie: aluno.cookie, corpo })).statusCode).toBe(403);
    const r = await t.chamar('superConfiguracoesSalvar', { cookie: sup.cookie, corpo });
    expect(r.statusCode, r.body).toBe(200);
    expect((await t.chamar('appVersao')).json()).toEqual({ minima: '1.4.0', atual: '1.5.2' });
    const ruim = await t.chamar('superConfiguracoesSalvar', { cookie: sup.cookie, corpo: { ...corpo, appVersaoMinima: 'abc' } });
    expect(ruim.statusCode).toBe(400);
  });
});
