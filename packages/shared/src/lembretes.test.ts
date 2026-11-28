import { describe, expect, it } from 'vitest';
import {
  avisoOfensiva,
  DIAS_VOLTA,
  escolherLembrete,
  lembreteDoDia,
  normalizarRotaNotificacao,
  planejarLembretes,
  ROTA_DO_TIPO,
  ROTAS_NOTIFICACAO,
  rotaNotificacaoValida,
  rotaReforcoDoTema,
  textoVolta,
  TIPOS_LEMBRETE,
  type ContextoLembrete,
  type EntradaPlanoLembretes,
} from './lembretes.js';
import { ItemLembrete, LembretesResposta } from './api/lembretes.js';

const ID = '3f1c2b9a-6d4e-4f1a-9b2c-1a2b3c4d5e6f';
const ID2 = '9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d';

const ctx = (o: Partial<ContextoLembrete> = {}): ContextoLembrete => ({
  revisoes: 0,
  ofensiva: 0,
  diasParaProva: null,
  tema: null,
  temaMaisFraco: false,
  trilhaConcluida: false,
  diaSemana: 2,
  indice: 1,
  ...o,
});

// 10:00 de terça, 03/11/2026, em São Paulo
const AGORA = new Date('2026-11-03T10:00:00-03:00');
const base = (o: Partial<EntradaPlanoLembretes> = {}): EntradaPlanoLembretes => ({
  agora: AGORA,
  notificacoes: true,
  hora: '19:00',
  acesso: true,
  metaCumpridaHoje: false,
  estudouHoje: false,
  ofensiva: 0,
  revisoesVencidas: 0,
  revisoesPorDia: {},
  temasFracos: [],
  trilhaConcluida: false,
  dataProva: null,
  ...o,
});

describe('rotas das notificações (D30)', () => {
  it('lista fechada e reforço de tema com uuid', () => {
    for (const r of ROTAS_NOTIFICACAO) expect(rotaNotificacaoValida(r)).toBe(true);
    expect(rotaNotificacaoValida(rotaReforcoDoTema(ID))).toBe(true);
    expect(rotaNotificacaoValida('/reforco/praticar?assunto=abc')).toBe(false);
    expect(rotaNotificacaoValida('/admin')).toBe(false);
    expect(rotaNotificacaoValida('https://exemplo.com/aprender')).toBe(false);
    expect(rotaNotificacaoValida('//exemplo.com')).toBe(false);
    expect(rotaNotificacaoValida(undefined)).toBe(false);
    expect(rotaNotificacaoValida(42)).toBe(false);
  });

  it('rota inválida vira a trilha', () => {
    expect(normalizarRotaNotificacao('/revisar')).toBe('/revisar');
    expect(normalizarRotaNotificacao('/super')).toBe('/aprender');
    expect(normalizarRotaNotificacao(null)).toBe('/aprender');
  });

  it('todo tipo de notificação tem uma rota válida', () => {
    for (const tipo of TIPOS_LEMBRETE) {
      expect(rotaNotificacaoValida(ROTA_DO_TIPO[tipo]({ tema: null })), tipo).toBe(true);
      expect(
        rotaNotificacaoValida(ROTA_DO_TIPO[tipo]({ tema: { assuntoId: ID, nome: 'Crase' } })),
        tipo,
      ).toBe(true);
    }
    expect(ROTA_DO_TIPO.tema_fraco({ tema: null })).toBe('/desempenho');
  });
});

describe('escolherLembrete', () => {
  it('reta final da prova vem antes de tudo', () => {
    const t = escolherLembrete(ctx({ diasParaProva: 1, revisoes: 5 }));
    expect(t).toMatchObject({
      tipo: 'prova_perto',
      titulo: 'A prova é amanhã',
      rota: '/reforco/praticar',
    });
    expect(escolherLembrete(ctx({ diasParaProva: 3 })).titulo).toBe('Faltam 3 dias para a prova');
  });

  it('revisão vencida hoje e revisões que voltam num dia seguinte', () => {
    expect(escolherLembrete(ctx({ revisoes: 3, indice: 0 }))).toMatchObject({
      tipo: 'revisao_vencida',
      titulo: '3 erros esperando revisão',
      rota: '/revisar/praticar',
    });
    expect(escolherLembrete(ctx({ revisoes: 1, indice: 0 })).titulo).toBe(
      '1 erro esperando revisão',
    );
    expect(escolherLembrete(ctx({ revisoes: 2, indice: 2 }))).toMatchObject({
      tipo: 'revisao_agendada',
      titulo: '2 questões voltam hoje',
    });
    expect(escolherLembrete(ctx({ revisoes: 1, indice: 2 })).titulo).toBe('1 questão volta hoje');
  });

  it('prova em até 30 dias: simulado no sábado e treino dia sim, dia não', () => {
    expect(escolherLembrete(ctx({ diasParaProva: 12, diaSemana: 6 }))).toMatchObject({
      tipo: 'simulado',
      titulo: 'Faltam 12 dias para a prova: que tal um simulado?',
      rota: '/simulado',
    });
    expect(escolherLembrete(ctx({ diasParaProva: 5, diaSemana: 6, indice: 2 })).tipo).toBe(
      'prova_perto',
    );
    expect(escolherLembrete(ctx({ diasParaProva: 12, indice: 2 })).titulo).toBe(
      'Faltam 12 dias para a prova',
    );
    expect(escolherLembrete(ctx({ diasParaProva: 12, indice: 1 })).tipo).toBe('trilha');
    expect(escolherLembrete(ctx({ diasParaProva: 40, indice: 2 })).tipo).toBe('trilha');
  });

  it('tema fraco, resumo do domingo, treino e trilha', () => {
    expect(
      escolherLembrete(ctx({ tema: { assuntoId: ID, nome: 'Crase' }, temaMaisFraco: true })),
    ).toMatchObject({
      tipo: 'tema_fraco',
      titulo: 'Reforce Crase: seu ponto mais fraco',
      rota: `/reforco/praticar?assunto=${ID}`,
    });
    expect(escolherLembrete(ctx({ tema: { assuntoId: ID, nome: 'Crase' } })).titulo).toBe(
      'Reforce Crase',
    );
    expect(escolherLembrete(ctx({ diaSemana: 0 }))).toMatchObject({
      tipo: 'resumo_semana',
      rota: '/desempenho',
    });
    expect(escolherLembrete(ctx({ trilhaConcluida: true }))).toMatchObject({
      tipo: 'treino',
      rota: '/reforco/praticar',
    });
    expect(escolherLembrete(ctx({ ofensiva: 5 })).titulo).toBe(
      'Ofensiva de 5 dias: não pare agora',
    );
    const t0 = escolherLembrete(ctx({ indice: 0 }));
    const t1 = escolherLembrete(ctx({ indice: 1 }));
    expect(t0).toMatchObject({ tipo: 'trilha', titulo: 'Hora de estudar', rota: '/aprender' });
    expect(t0.corpo).not.toBe(t1.corpo);
  });

  it('aviso da ofensiva abre a trilha', () => {
    expect(avisoOfensiva(4)).toMatchObject({
      tipo: 'ofensiva_risco',
      titulo: 'Sua ofensiva de 4 dias está em risco',
      rota: '/aprender',
    });
  });
});

describe('planejarLembretes', () => {
  it('opt-out, sem horário ou sem acesso: nada', () => {
    expect(planejarLembretes(base({ notificacoes: false }))).toEqual([]);
    expect(planejarLembretes(base({ hora: null }))).toEqual([]);
    expect(planejarLembretes(base({ acesso: false }))).toEqual([]);
  });

  it('rotina hoje e amanhã e, sem estudo, a sequência de volta até 30 dias; rotas válidas', () => {
    const p = planejarLembretes(base());
    expect(p.map((i) => i.quando.toISOString().slice(0, 10))).toEqual([
      '2026-11-03',
      '2026-11-04',
      '2026-11-05', // 2 dias sem estudar
      '2026-11-06', // 3
      '2026-11-08', // 5
      '2026-11-10', // 7
      '2026-11-17', // 14
      '2026-12-03', // 30
    ]);
    expect(p[0]!.quando.toISOString()).toBe('2026-11-03T22:00:00.000Z');
    expect(p[2]!.titulo).toBe('A Capi sentiu sua falta');
    expect(p[5]!.titulo).toBe('Faz uma semana que você não estuda');
    expect(p[7]!.titulo).toBe('Ainda dá tempo de voltar');
    for (const i of p) {
      expect(rotaNotificacaoValida(i.rota)).toBe(true);
      expect(ItemLembrete.parse({ ...i, quando: i.quando.toISOString() })).toBeTruthy();
    }
    expect(
      LembretesResposta.safeParse({
        ativo: true,
        itens: [{ ...p[0]!, quando: 'x' }],
        geradoEm: AGORA.toISOString(),
      }).success,
    ).toBe(false);
    expect(
      ItemLembrete.safeParse({ ...p[0]!, quando: AGORA.toISOString(), rota: '/admin' }).success,
    ).toBe(false);
  });

  it('ausência conta do último dia de estudo; depois de 30 dias, nada', () => {
    // estudou em 30/10: hoje (03/11) são 4 dias, sem lembrete
    const p = planejarLembretes(base({ ultimoDiaEstudo: '2026-10-30' }));
    expect(p.map((i) => [i.quando.toISOString().slice(0, 10), i.titulo])).toEqual([
      ['2026-11-04', 'Faz 5 dias sem estudar'],
      ['2026-11-06', 'Faz uma semana que você não estuda'],
      ['2026-11-13', 'Faz 2 semanas sem estudar'],
      ['2026-11-29', 'Ainda dá tempo de voltar'],
    ]);
    expect(planejarLembretes(base({ ultimoDiaEstudo: '2026-09-01' }))).toEqual([]);
    // estudou hoje: a rotina de hoje e de amanhã continua
    expect(planejarLembretes(base({ ultimoDiaEstudo: '2026-11-03', dias: 2 }))).toHaveLength(2);
  });

  it('hoje fica de fora se a meta foi cumprida ou o horário passou', () => {
    expect(planejarLembretes(base({ metaCumpridaHoje: true }))[0]!.quando.toISOString()).toBe(
      '2026-11-04T22:00:00.000Z',
    );
    expect(planejarLembretes(base({ hora: '08:30' }))[0]!.quando.toISOString()).toBe(
      '2026-11-04T11:30:00.000Z',
    );
  });

  it('revisões de hoje e dos próximos dias, temas fracos em rodízio', () => {
    const entrada = base({
      revisoesVencidas: 3,
      revisoesPorDia: { '2026-11-05': 2 },
      temasFracos: [
        { assuntoId: ID, nome: 'Crase' },
        { assuntoId: ID2, nome: 'Regra de três' },
      ],
    });
    const p = planejarLembretes(entrada);
    expect(p.slice(0, 4).map((i) => i.tipo)).toEqual([
      'revisao_vencida',
      'tema_fraco',
      'trilha', // 2 dias sem estudar: volta
      'revisao_vencida', // 3 dias: as revisões acumuladas (3 + 2)
    ]);
    expect(p[1]!.titulo).toBe('Reforce Crase: seu ponto mais fraco');
    expect(p[3]!.corpo).toBe('5 erros estão esperando revisão. Bora rever?');
    expect(p[3]!.rota).toBe('/revisar/praticar');
    // quem estuda todo dia: o rodízio dos temas segue (o plano é refeito a cada abertura)
    const amanha = planejarLembretes({
      ...entrada,
      agora: new Date('2026-11-04T10:00:00-03:00'),
      ultimoDiaEstudo: '2026-11-04',
      revisoesVencidas: 0,
      temasFracos: [{ assuntoId: ID2, nome: 'Regra de três' }],
      dias: 1,
    });
    expect(amanha[0]!.rota).toBe(`/reforco/praticar?assunto=${ID2}`);
  });

  it('dia da prova sem lembrete; contagem regressiva antes', () => {
    const p = planejarLembretes(base({ dataProva: '2026-11-05' }));
    expect(p.slice(0, 3).map((i) => i.quando.toISOString().slice(0, 10))).toEqual([
      '2026-11-03',
      '2026-11-04',
      '2026-11-06',
    ]);
    expect(p[0]!.titulo).toBe('Faltam 2 dias para a prova');
    expect(p[1]!.titulo).toBe('A prova é amanhã');
    expect(p[2]!.tipo).not.toBe('prova_perto');
    // reta final vale mesmo na ausência (estudou há 10 dias)
    const r = planejarLembretes(base({ dataProva: '2026-11-05', ultimoDiaEstudo: '2026-10-24' }));
    expect(r.map((i) => i.titulo)).toEqual([
      'Faltam 2 dias para a prova',
      'A prova é amanhã',
      'Faz 2 semanas sem estudar',
      'Ainda dá tempo de voltar',
    ]);
  });

  it('aviso da ofensiva às 21:00, só hoje e só se não estudou (máximo 2 por dia)', () => {
    const p = planejarLembretes(base({ ofensiva: 6 }));
    expect(p).toHaveLength(9);
    expect(p[0]!.titulo).toBe('Ofensiva de 6 dias: não pare agora');
    expect(p[1]).toMatchObject({ tipo: 'ofensiva_risco' });
    expect(p[1]!.quando.toISOString()).toBe('2026-11-04T00:00:00.000Z');
    const porDia = new Map<string, number>();
    for (const i of p) {
      const d = i.quando.toISOString().slice(0, 10);
      porDia.set(d, (porDia.get(d) ?? 0) + 1);
    }
    expect(Math.max(...porDia.values())).toBeLessThanOrEqual(2);
    // já estudou, ofensiva pequena, lembrete tarde demais ou aviso já passou: sem aviso
    expect(planejarLembretes(base({ ofensiva: 6, estudouHoje: true }))).toHaveLength(8);
    expect(planejarLembretes(base({ ofensiva: 1 }))).toHaveLength(8);
    expect(planejarLembretes(base({ ofensiva: 6, hora: '20:30' }))).toHaveLength(8);
    expect(
      planejarLembretes(base({ ofensiva: 6, agora: new Date('2026-11-03T21:30:00-03:00') })),
    ).toHaveLength(7);
    // meta cumprida, mas a ofensiva ainda não contou hoje: só o aviso hoje
    const s = planejarLembretes(base({ ofensiva: 6, metaCumpridaHoje: true }));
    expect(s[0]).toMatchObject({ tipo: 'ofensiva_risco' });
  });

  it('respeita o número de dias pedido', () => {
    expect(planejarLembretes(base({ dias: 2 }))).toHaveLength(2);
  });
});

describe('sentimos sua falta', () => {
  it('textos de volta por dias de ausência, sempre com rota válida', () => {
    const sem = { revisoes: 0, diasParaProva: null };
    const prova = { revisoes: 0, diasParaProva: 40 };
    expect(textoVolta(2, sem).titulo).toBe('A Capi sentiu sua falta');
    expect(textoVolta(3, sem)).toMatchObject({ tipo: 'trilha', rota: '/aprender' });
    expect(textoVolta(3, { revisoes: 1, diasParaProva: null })).toMatchObject({
      tipo: 'revisao_vencida',
      corpo: '1 erro está esperando revisão. Bora rever?',
    });
    expect(textoVolta(5, sem).corpo).toBe('Uma lição rápida hoje já faz diferença.');
    expect(textoVolta(5, prova).corpo).toBe(
      'Faltam 40 dias para a prova. Uma lição hoje já faz diferença.',
    );
    expect(textoVolta(7, sem).titulo).toBe('Faz uma semana que você não estuda');
    expect(textoVolta(14, sem).titulo).toBe('Faz 2 semanas sem estudar');
    expect(textoVolta(30, sem).corpo).toBe('Seu progresso continua aqui. Vamos recomeçar juntos?');
    expect(textoVolta(30, prova).corpo).toBe(
      'Faltam 40 dias para a prova. Vamos recomeçar juntos?',
    );
    for (const d of DIAS_VOLTA)
      for (const c of [sem, prova, { revisoes: 4, diasParaProva: null }])
        expect(rotaNotificacaoValida(textoVolta(d, c).rota)).toBe(true);
  });

  it('lembreteDoDia: rotina, dia de volta, dia sem nada e reta final', () => {
    expect(lembreteDoDia(ctx(), null)!.tipo).toBe('trilha');
    expect(lembreteDoDia(ctx({ revisoes: 2, indice: 0 }), 1)!.tipo).toBe('revisao_vencida');
    expect(lembreteDoDia(ctx(), 2)!.titulo).toBe('A Capi sentiu sua falta');
    expect(lembreteDoDia(ctx(), 4)).toBeNull();
    expect(lembreteDoDia(ctx(), 31)).toBeNull();
    expect(lembreteDoDia(ctx({ diasParaProva: 2 }), 9)!.tipo).toBe('prova_perto');
    expect(lembreteDoDia(ctx({ revisoes: 0 }), 3, 6)!.corpo).toBe(
      '6 erros estão esperando revisão. Bora rever?',
    );
  });
});
