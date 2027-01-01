// Fuse Aprova, Palmital: campanha de janeiro e fevereiro de 2027 (j01 a j17), no estilo "gigante".
// Preço de 04/01 em diante: R$ 247 no Pix ou R$ 297 em até 10x no cartão. O j01 é o aviso da virada (R$ 197 nos últimos dias).
import React from 'react';
import { Composition, Img, interpolate, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { Capi, Celular, type Cena, CL, criar, Fecho, type Fala, FPS, Gigante, K, mix, mola, montar, type Passo, type Som, Texto, vai } from '../fuse-gigante/pecas';
import M from './medidas.json';
import j01 from './j01.json'; import j02 from './j02.json'; import j03 from './j03.json'; import j04 from './j04.json'; import j05 from './j05.json'; import j06 from './j06.json';
import j07 from './j07.json'; import j08 from './j08.json'; import j09 from './j09.json'; import j10 from './j10.json'; import j11 from './j11.json'; import j12 from './j12.json';
import j13 from './j13.json'; import j14 from './j14.json'; import j15 from './j15.json'; import j16 from './j16.json'; import j17 from './j17.json';

/* Peças que se ajustam sozinhas à largura ------------------------------------------------------------------- */
const ADV = M.adv as Record<string, number>;
const largura = (linha: string) => linha.replaceAll('*', '').trim().split(' ').reduce((s, p, i) => s + (i ? 0.24 : 0) + [...p].reduce((a, c) => a + (ADV[c] ?? 0.55) - 0.03, 0), 0);
const cabe = (t: string, max: number, L = 915) => Math.floor(Math.min(max, L / Math.max(...t.split('/').map(largura))));
type TP = { t: string; em: number; y: number; max: number; cor: string; forte?: string; passo?: number; sai?: number };
const T: React.FC<TP> = ({ t, em, y, max, cor, forte, passo, sai }) => <Texto t={t} em={em} y={y} tam={cabe(t, max)} lh={0.96} cor={cor} forte={forte} passo={passo} sai={sai} />;
const CY = 945; // centro do número gigante (igual ao de scripts/janeiro_medidas.py)
const tinta = (fundo: string) => (fundo === K.creme ? { txt: K.escuro, forte: K.laranja } : fundo === K.ouro ? { txt: K.escuro, forte: K.petroleo } : fundo === K.laranja ? { txt: K.escuro, forte: K.creme } : { txt: K.creme, forte: K.ouro });
const NUM = M.nums as unknown as Record<string, { tam: number; ponto: [number, number]; topo: number; base: number }>;

/** Um número (ou palavra) enorme, com a frase em cima e embaixo. Bloco sempre com a mesma folga entre as partes. */
type NumP = { em: number; fundo: string; n: string; cn: string; topo?: string; base?: string; baseEm?: number; cheio?: boolean; corte?: boolean; merg?: boolean; passo?: number; extra?: React.ReactNode };
const num = ({ em, fundo, n, cn, topo, base, baseEm, cheio, corte, merg, passo, extra }: NumP): Cena => {
  const c = tinta(fundo); const m = NUM[n]; const q = corte ? em - 9 : em; // a câmera chega antes de a cena abrir
  const th = topo ? topo.split('/').length * cabe(topo, 150) * 0.96 : 0;
  return { em, cor: fundo, corte, mergulho: merg ? m.ponto : undefined, no: <>
    {topo ? <T t={topo} em={cheio ? -14 : q + 2} y={m.topo - 70 - th} max={150} cor={c.txt} forte={c.forte} /> : null}
    <Gigante t={n} cheio={cheio} em={cheio ? 0 : q + 1} y={CY} tam={m.tam} cor={cn} />
    {base ? <T t={base} em={baseEm ?? (cheio ? -8 : q + 7)} y={m.base + 62} max={170} cor={c.txt} forte={c.forte} passo={passo} /> : null}
    {extra}
  </> };
};
/** Só texto, grande, com a Capi embaixo (opcional). */
const frase = (em: number, fundo: string, t: string, pose?: string, passo = 4, cheio = false): Cena => {
  const c = tinta(fundo); const tam = cabe(t, 190); const h = t.split('/').length * tam * 0.96;
  return { em, cor: fundo, no: <>
    <T t={t} em={cheio ? -16 : em + 3} y={pose ? 330 : 900 - h / 2} max={190} cor={c.txt} forte={c.forte} passo={passo} />
    {pose ? <Capi pose={pose} em={em + 3} h={Math.min(1000, 1560 - h)} x={330} y={1920 - Math.min(1000, 1560 - h) + 60} /> : null}
  </> };
};
const fone = (em: number, fundo: string, t: string, passos: Passo[]): Cena => {
  const c = tinta(fundo); const l = t.split('/').length; const tam = cabe(t, 150); return { em, cor: fundo, no: <><T t={t} em={em + 3} y={320} max={150} cor={c.txt} forte={c.forte} passo={4} /><Celular em={em + 3} topo={320 + l * tam * 0.96 + 90} passos={passos} /></> };
};

/* Blocos que se repetem na campanha -------------------------------------------------------------------------- */
type F = ReturnType<typeof montar>['c'][string];
const curso = (em: number, w: number, pref = true): Cena => ({ em, cor: K.laranja, no: <>
  <Texto t="Curso preparatório/pra você" em={em + 4} y={300} tam={84} cor={K.escuro} />
  <Texto t={pref ? 'passar no/concurso da/Prefeitura/de Palmital.' : 'passar no/concurso/de Palmital.'} em={Math.min(w, em + 13)} passo={5} y={490} tam={168} lh={0.9} cor={K.creme} />
  <Capi pose="corpo_inteiro" em={em + 5} h={880} x={330} y={1150} />
</> });
const fecho = (x: F, chamada?: string): Cena => ({ em: x.ini - 8, cor: K.petroleo, no: <Fecho em={x.ini - 6} entra={x.ini + 6} chamada={chamada} /> });
const Preco: React.FC<{ em: number; n: string; cn: string; topo: string; linha1: string; linha2?: string; em2?: number; forte: string }> = ({ em, n, cn, topo, linha1, linha2, em2, forte }) => (
  <>
    <T t={topo} em={em + 1} y={NUM[n].topo - 230} max={170} cor={K.escuro} />
    <Gigante t={n} em={em + 1} y={CY} tam={NUM[n].tam} cor={cn} />
    <T t={linha1} em={em + 8} y={NUM[n].base + 62} max={170} cor={K.escuro} forte={forte} />
    {linha2 ? <T t={linha2} em={em2 ?? em + 14} y={NUM[n].base + 62 + cabe(linha1, 170) * 0.96 + 20} max={130} cor={K.escuro} forte={forte} /> : null}
  </>
);
const pix = (em: number): Cena => ({ em, cor: K.creme, no: <Preco em={em} n="247" cn={K.laranja} topo="R$" linha1="no *Pix.*" linha2="O curso completo." forte={K.petroleo} /> });
const cartao = (em: number, vezes: number): Cena => ({ em, cor: K.ouro, no: <Preco em={em} n="297" cn={K.petroleo} topo="ou R$" linha1="em até *10x*" linha2="sem juros no cartão." em2={vezes + 12} forte={K.petroleo} /> });
const oferta = (o: F, x: F): Cena[] => [curso(o.ini - 9, o.w('passar') - 6), pix(o.w('duzentos') - 9), cartao(o.w('duzentos', 1) - 9, o.w('dez')), fecho(x)];
const sonsOferta = (o: F, x: F): Som[] => [['baque', o.w('duzentos') - 1, 0.6], ['baque', o.w('duzentos', 1) - 1, 0.5], ['tique', o.w('dez') - 2, 0.35], ['acerto', x.ini, 0.4]];
const bancaFau = (b: F, merg = true): Cena => num({ em: b.ini - 8, fundo: K.laranja, n: 'FAU', cn: K.creme, topo: 'Quem faz a prova?', base: 'É a banca do/concurso de Palmital.', merg });
const quatorze = (b: F, corte = true): Cena => num({ em: b.ini - 5, corte, fundo: K.creme, n: '14', cn: K.petroleo, topo: 'Mais de', base: '*mil* *questões*/*com* *explicação.*' });

/* Questão real: enunciado igual ao da prova, alternativas lidas uma a uma e a certa crescendo no fim da pergunta. */
type QP = { selo: string; enun: string; tam: number; ops: string[]; certa: number; fim: number; ler: number };
const Questao: React.FC<QP> = ({ selo, enun, tam, ops, certa, fim, ler }) => {
  const f = useCurrentFrame(); const g = vai(f, fim, fim + 9); const linhas = enun.split('/').length; const y0 = Math.max(790, 376 + linhas * tam * 1.02 + 56); const ph = Math.min(176, (1735 - y0) / 5); const h = ph - 20; const passo = (fim - 8 - ler) / 5;
  return <>
    <Texto t={selo} em={-14} y={300} tam={50} fonte="Nunito" cor={K.ouro} />
    <Texto t={enun} em={-14} passo={0} y={376} tam={tam} lh={tam > 90 ? 0.88 : 1.02} cor={K.creme} />
    {ops.map((t, i) => {
      const m = mola(f, -14 + i * 6, 17, 150); const c = i === certa; const k = c ? g : 0; const v0 = ler + i * passo; const v = interpolate(f, [v0 - 3, v0 + 2, v0 + passo, v0 + passo + 6], [0, 1, 1, 0], CL);
      return (
        <div key={t} style={{ position: 'absolute', left: mix(80, 48, k), right: mix(80, 48, k), top: y0 + i * ph - k * 22, height: mix(h, h + 44, k), zIndex: c ? 2 : 1, borderRadius: mix(44, 58, k), display: 'flex', alignItems: 'center', gap: 34, padding: '0 34px', background: k > 0.4 ? K.creme : '#0B6670', color: k > 0.4 ? K.escuro : '#E4F3F1', opacity: c ? 1 : 1 - g * 0.6, transform: `translateX(${(1 - m) * 1100 + v * 22}px)`, boxShadow: `inset 0 0 0 ${v * 7}px ${K.ouro}`, fontFamily: 'Baloo', fontWeight: 800, fontSize: mix(h * 0.52, h * 0.74, k), letterSpacing: '-0.03em' }}>
          <span style={{ width: mix(h * 0.6, h * 0.8, k), height: mix(h * 0.6, h * 0.8, k), borderRadius: 99, background: k > 0.4 ? K.laranja : K.petroleo, color: '#fff', display: 'grid', placeItems: 'center', fontSize: mix(h * 0.35, h * 0.46, k), letterSpacing: 0, paddingTop: 6, boxSizing: 'border-box' }}>{'ABCDE'[i]}</span>{t}
        </div>
      );
    })}
  </>;
};
const legalQ = (fonte: string) => `Questão: FAU, ${fonte}. Curso sem vínculo com a Prefeitura nem com a banca.`;
const LEGAL = 'Curso independente, sem vínculo com a Prefeitura nem com a banca. Data da prova prevista no edital.';
const LEGAL_SAL = 'Salário e vagas: Edital nº 01/2026. Curso independente, sem vínculo com a Prefeitura nem com a banca.';

/** Lista de linhas enormes: cada uma acende quando a voz chega nela. */
const Lista: React.FC<{ it: { t: string; em: number; ico?: React.ReactNode }[]; em: number; y: number; passo: number; tam: number; on: string; off: string; acumula?: boolean }> = ({ it, em, y, passo, tam, on, off, acumula }) => {
  const f = useCurrentFrame(); const at = it.reduce((k, x, i) => (f >= x.em ? i : k), -1);
  return <>{it.map((x, i) => {
    const m = mola(f, em + i * 4, 17, 140); const a = mola(f, x.em, 15, 170) * (acumula || at === i ? 1 : 1 - mola(f, it[at]?.em ?? 0, 15, 170));
    return <div key={x.t} style={{ position: 'absolute', left: 80, top: y + i * passo, display: 'flex', alignItems: 'center', gap: 34, transformOrigin: '0 50%', transform: `translateX(${(1 - m) * -1100}px) scale(${1 + a * 0.05})`, opacity: 0.45 + 0.55 * a, fontFamily: 'Baloo', fontWeight: 800, fontSize: tam, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap', color: a > 0.5 ? on : off }}>{x.ico}{x.t}</div>;
  })}</>;
};
const Barras: React.FC<{ n: number; cor: string; h: number; vazia: string; em?: number }> = ({ n, cor, h, vazia, em = -99 }) => {
  const f = useCurrentFrame(); return <div style={{ display: 'flex', alignItems: 'flex-end', gap: h * 0.13, height: h }}>{[0.42, 0.7, 1].map((a, i) => <div key={i} style={{ width: h * 0.25, height: h * a * mix(0.3, 1, mola(f, em + i * 5, 12, 160)), borderRadius: h * 0.08, background: i < n ? cor : vazia }} />)}</div>;
};
const VERDE = '#1E9E4A'; const AMARELO = '#F2A900'; const VERMELHO = '#DB2B2B';
const Check: React.FC<{ n: number; em: number; passo: number; y: number; fundo: string }> = ({ n, em, passo, y, fundo }) => { const f = useCurrentFrame(); return <>{Array.from({ length: n }, (_, i) => { const m = mola(f, em + i * passo, 11, 200); return <div key={i} style={{ position: 'absolute', left: 80 + i * 191, top: y, width: 156, height: 156, borderRadius: 78, background: fundo }}><div style={{ width: '100%', height: '100%', borderRadius: 78, background: K.creme, transform: `scale(${m})`, display: 'grid', placeItems: 'center' }}><svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke={K.petroleo} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5l5 5L19.5 7" /></svg></div></div>; })}</>; };

const licaoPassos = (a: number, b: number, c: number, d: number): Passo[] => [{ em: 0, tex: 'jan-inicio', y0: 0, y1: 420, de: a, ate: b - 6 }, { em: b, tex: 'jan-questao', y0: 330, y1: 560, de: b, ate: c }, { em: c, tex: 'jan-marcada', y0: 560 }, { em: d, tex: 'jan-acerto', y0: 860 }];
const sonsLicao = (b: number, c: number, d: number): Som[] => [['tique', b, 0.3], ['tique', c, 0.4], ['acerto', d + 2, 0.45]];
type V = { l: ReturnType<typeof montar>; v: React.FC };
const V: Record<string, V> = {};
const TRI = ['f1', 'f2', 'f3', 'ja', 'jb', 'jc'];
const faz = (id: string, falas: unknown, tri: number, aviso: string, f: (c: ReturnType<typeof montar>['c']) => { cs: Cena[]; sons: Som[] }) => { const l = montar(falas as Fala[]); const { cs, sons } = f(l.c); V[id] = { l, v: criar(l, cs, `audio/${TRI[tri]}/trilha.wav`, sons, aviso) }; };

/* ---- j01 · o preço sobe neste fim de semana ---- */
faz('j01', j01, 0, 'Curso independente, sem vínculo com a Prefeitura nem com a banca.', (c) => ({ cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '197', cn: K.creme, topo: 'Hoje, por R$', base: 'o curso completo.', merg: true }),
  { ...frase(c.sobe.ini - 5, K.creme, 'Neste fim/de semana,/o preço/*sobe.*', undefined, 4), corte: true },
  num({ em: c.sobe.w('duzentos') - 9, fundo: K.petroleo, n: '247', cn: K.ouro, topo: 'Vai pra R$', base: 'no Pix' }),
  num({ em: c.sobe.w('duzentos', 1) - 9, fundo: K.creme, n: '297', cn: K.petroleo, topo: 'ou R$', base: 'no cartão.' }),
  curso(c.curso.ini - 9, c.curso.w('passar') - 6),
  num({ em: c.ainda.ini - 8, fundo: K.creme, n: '197', cn: K.laranja, topo: 'Ainda por R$', base: 'em até *6x*/sem juros.', baseEm: c.ainda.w('ate') - 4 }),
  fecho(c.fecho, 'Garanta o seu/acesso hoje.'),
], sons: [['baque', 3, 0.6], ['tique', c.sobe.w('sobe') - 2, 0.4], ['baque', c.sobe.w('duzentos') - 1, 0.55], ['baque', c.sobe.w('duzentos', 1) - 1, 0.5], ['baque', c.ainda.ini, 0.55], ['tique', c.ainda.w('seis') - 2, 0.35], ['acerto', c.fecho.ini, 0.4]] }));

/* ---- j02 · seis domingos ---- */
const Domingos: React.FC<{ em: number; prova: number }> = ({ em, prova }) => {
  const f = useCurrentFrame(); const p = mola(f, prova, 12, 150);
  return <>{[['10', 'jan'], ['17', 'jan'], ['24', 'jan'], ['31', 'jan'], ['7', 'fev'], ['14', 'fev']].map(([d, m], i) => { const s = mola(f, em + i * 4, 13, 190); return (
    <div key={d} style={{ position: 'absolute', left: 80 + (i % 3) * 315, top: 560 + Math.floor(i / 3) * 315, width: 290, height: 290, borderRadius: 145, background: K.petroleo, color: K.creme, transform: `scale(${s})`, display: 'grid', placeContent: 'center', textAlign: 'center', fontFamily: 'Baloo', fontWeight: 800 }}><div style={{ fontSize: 150, lineHeight: 0.9, letterSpacing: '-0.05em' }}>{d}</div><div style={{ fontSize: 56, lineHeight: 0.9 }}>{m}</div></div>); })}
    <div style={{ position: 'absolute', left: 80, width: 920, top: 1210, height: 340, borderRadius: 90, background: K.laranja, transform: `translateY(${(1 - p) * 900}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 44, color: K.creme, fontFamily: 'Baloo', fontWeight: 800 }}><span style={{ fontSize: 300, letterSpacing: '-0.06em', lineHeight: 1, paddingTop: 24 }}>21</span><span style={{ fontSize: 108, lineHeight: 0.95, color: K.escuro }}>fev: dia<br />da prova</span></div></>;
};
faz('j02', j02, 3, LEGAL, (c) => { const d = c.domingos.w('setimo') - 12; const a = c.licao.w('cinco') - 8; const b = c.licao.w('leva') - 2; const e = c.licao.w('minutos') - 6; return { cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '6', cn: K.creme, topo: 'Faltam só', base: 'domingos.', merg: true }),
  { em: d, corte: true, cor: K.creme, no: <><T t="No 7º domingo,/é a prova." em={d - 6} y={310} max={120} cor={K.escuro} /><Domingos em={d - 8} prova={c.domingos.w('prova') - 7} /></> },
  frase(c.inscrito.ini - 8, K.petroleo, 'A inscrição/você já fez./*Agora* *é*/*estudar.*', 'estudando', 5),
  fone(c.licao.ini - 8, K.creme, '*5* questões,/uns 5 minutos.', licaoPassos(c.licao.ini, a, b, e)),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 3, 0.6], ['soma', d, 0.3], ['baque', c.domingos.w('prova') - 2, 0.55], ['baque', c.inscrito.ini, 0.4], ...sonsLicao(a, b, e), ...sonsOferta(c.oferta, c.fecho)] }; });

/* ---- j03 e j12 · salário do cargo ---- */
const salario = (id: string, falas: unknown, tri: number, n: string, cargo: string, base: string, vagas: string) => faz(id, falas, tri, LEGAL_SAL, (c) => { const p = c.vagas.w('prova') - 10; return { cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n, cn: K.creme, topo: 'R$', base: 'por mês', extra: <><T t={cargo} em={c.salario.w('salario') - 8} y={1395} max={120} cor={K.escuro} passo={4} /><T t={base} em={c.salario.w('palmital') - 4} y={1395 + cargo.split('/').length * cabe(cargo, 120) * 0.96 + 24} max={74} cor={K.creme} /></> }),
  num({ em: c.vagas.ini - 8, fundo: K.creme, n: vagas, cn: K.petroleo, topo: 'São', base: '*vagas*' }),
  num({ em: p, fundo: K.petroleo, n: '21', cn: K.ouro, topo: 'A prova é dia', base: 'de fevereiro' }),
  bancaFau(c.banca), quatorze(c.numero),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 3, 0.6], ['tique', c.salario.w('salario') - 6, 0.35], ['baque', c.vagas.ini, 0.5], ['baque', p + 9, 0.5], ['baque', c.banca.ini, 0.5], ['baque', c.numero.ini + 3, 0.55], ...sonsOferta(c.oferta, c.fecho)] }; });
salario('j03', j03, 1, '2.936', 'Professor na Prefeitura/de Palmital', '20 horas por semana', '25');
salario('j12', j12, 4, '3.242', 'Agente comunitário/de saúde em Palmital', '40 horas por semana', '6');

/* ---- j04 · 60 pontos ---- */
faz('j04', j04, 4, 'Pontos: Edital nº 01/2026. Curso independente, sem vínculo com a Prefeitura nem com a banca.', (c) => ({ cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '60', cn: K.creme, topo: 'Seu cargo vale', base: 'dos *100* pontos/da prova.', baseEm: c.sessenta.w('quanto') - 6, merg: true }),
  { em: c.quarenta.ini - 5, corte: true, cor: K.creme, no: <><Gigante t="40" em={c.quarenta.ini - 14} y={700} tam={820} cor={K.petroleo} /><Lista em={c.quarenta.ini - 10} y={1120} passo={165} tam={138} on={K.laranja} off={K.petroleo} acumula it={[{ t: 'Português', em: c.quarenta.ini }, { t: 'Matemática', em: c.quarenta.w('matematica') - 5 }, { t: 'Gerais', em: c.quarenta.w('conhecimentos') - 5 }]} /></> },
  frase(c.metade.ini - 8, K.petroleo, 'Menos da/metade?/Está *fora.*', undefined, 8),
  fone(c.trilha.ini - 8, K.creme, 'A trilha do/*seu* *cargo.*', [{ em: 0, tex: 'jan-inicio', y0: 0, y1: 760, de: c.trilha.ini + 4, ate: c.trilha.fim - 6 }]),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 3, 0.6], ['baque', c.quarenta.ini + 2, 0.45], ['tique', c.quarenta.w('matematica') - 5, 0.3], ['tique', c.quarenta.w('conhecimentos') - 5, 0.3], ['baque', c.metade.w('fora') - 2, 0.55], ...sonsOferta(c.oferta, c.fecho)] }));

/* ---- j05, j09, j15, j16 · questões reais da FAU ---- */
const cenaQ = (q: Omit<QP, 'fim' | 'ler'>, p: F, ler: number): Cena => ({ em: 0, cor: K.petroleo, no: <Questao {...q} fim={p.fim + 1} ler={ler} /> });
const sonsQ = (p: F, r: F): Som[] => [['tique', 1, 0.4], ['tique', 5, 0.35], ['acerto', p.fim + 1, 0.5], ['baque', r.ini, 0.55]];
const app = (a: F, seq: boolean): Cena => { const s = seq ? '-seq' : ''; return fone(a.ini - 8, K.creme, 'Explicação/*na* *hora.*', [{ em: 0, tex: `jan-questao${s}`, y0: 330, y1: 700, de: a.ini, ate: a.w('questoes') - 6 }, { em: a.w('questoes') - 4, tex: `jan-marcada${s}`, y0: 700 }, { em: a.w('ve') - 4, tex: `jan-acerto${s}`, y0: 960 }]); };
const sonsApp = (a: F): Som[] => [['tique', a.w('questoes') - 3, 0.4], ['acerto', a.w('ve') - 2, 0.45]];
faz('j05', j05, 5, legalQ('Prefeitura de Ponta Grossa, 2022'), (c) => ({ cs: [
  cenaQ({ selo: 'Caiu numa prova da FAU em 2022', enun: 'A sequência (10, 12, 16, 24...) segue/um padrão lógico e desta forma o/próximo elemento da sequência é/igual a:', tam: 60, ops: ['30.', '32.', '36.', '40.', '44.'], certa: 3 }, c.pergunta, c.pergunta.w('qual')),
  num({ em: c.resposta.ini - 7, fundo: K.creme, n: '40', cn: K.laranja, topo: 'A resposta é', base: '+2  +4  +8  *+16*', baseEm: c.resposta.w('soma') - 5, passo: 12 }),
  bancaFau(c.banca, false), app(c.app, true), ...oferta(c.oferta, c.fecho),
], sons: [...sonsQ(c.pergunta, c.resposta), ...[0, 1, 2, 3].map((i): Som => ['tique', c.resposta.w('soma', i), 0.35]), ['baque', c.banca.ini, 0.5], ...sonsApp(c.app), ...sonsOferta(c.oferta, c.fecho)] }));
faz('j09', j09, 2, legalQ('Câmara de Imbituva, 2026'), (c) => ({ cs: [
  cenaQ({ selo: 'Caiu numa prova da FAU em 2026', enun: 'Dona Arlete vende doce de abóbora/caseiro em potes de 2,5 quilos. Se/o valor de cada pote é de R$ 45,00,/o valor do quilo do doce é vendido por:', tam: 54, ops: ['R$ 16,00.', 'R$ 17,00.', 'R$ 18,00.', 'R$ 19,00.', 'R$ 20,00.'], certa: 2 }, c.pergunta, c.pergunta.w('quanto') - 20),
  num({ em: c.resposta.ini - 7, fundo: K.creme, n: '18', cn: K.laranja, topo: 'R$', base: 'o quilo./*45* *÷* *2,5*', baseEm: c.resposta.ini + 6, passo: 9 }),
  bancaFau(c.banca, false), app(c.app, false), ...oferta(c.oferta, c.fecho),
], sons: [...sonsQ(c.pergunta, c.resposta), ['tique', c.resposta.w('dividir'), 0.35], ['baque', c.banca.ini, 0.5], ...sonsApp(c.app), ...sonsOferta(c.oferta, c.fecho)] }));
faz('j15', j15, 4, legalQ('Prefeitura de Janiópolis, 2024'), (c) => { const o = c.resposta.w('outras') - 10; return { cs: [
  cenaQ({ selo: 'Caiu numa prova da FAU em 2024', enun: 'Assinale a/alternativa cuja/palavra NÃO/possua dígrafo:', tam: 112, ops: ['Equipe.', 'Bloco.', 'Pessoas.', 'Terra.', 'Chuvas.'], certa: 1 }, c.pergunta, c.pergunta.ini),
  num({ em: c.resposta.ini - 7, fundo: K.creme, n: 'bl', cn: K.laranja, topo: 'Em bloco,', base: 'você ouve/as *duas* *letras.*', baseEm: c.resposta.w('ouve') - 5 }),
  { em: o, cor: K.petroleo, no: <><T t="Nas outras,/um som só." em={o + 3} y={320} max={150} cor={K.creme} /><Lista em={o + 2} y={740} passo={215} tam={170} on={K.ouro} off={K.creme} acumula it={['e-QU-ipe', 'pe-SS-oas', 'te-RR-a', 'CH-uvas'].map((t, i) => ({ t: t.replaceAll('-', ''), em: o + 12 + i * 7 }))} /></> },
  bancaFau(c.banca, false), app(c.app, false), ...oferta(c.oferta, c.fecho),
], sons: [...sonsQ(c.pergunta, c.resposta), ...[0, 1, 2, 3].map((i): Som => ['tique', o + 12 + i * 7, 0.3]), ['baque', c.banca.ini, 0.5], ...sonsApp(c.app), ...sonsOferta(c.oferta, c.fecho)] }; });
faz('j16', j16, 1, legalQ('Prefeitura de Pinhalão, 2025'), (c) => ({ cs: [
  cenaQ({ selo: 'Caiu numa prova da FAU em 2025', enun: 'Assinale a/alternativa cuja/palavra seja/oxítona:', tam: 112, ops: ['Cúpula.', 'Logísticas.', 'Intercâmbio.', 'Paraná.', 'Polícia.'], certa: 3 }, c.pergunta, c.pergunta.w('qual')),
  { em: c.resposta.ini - 7, cor: K.creme, no: <><Gigante t="Pa" em={c.resposta.ini - 4} x={380} y={530} tam={560} cor={K.petroleo} /><Gigante t="ra" em={c.resposta.ini + 1} x={360} y={890} tam={560} cor={K.petroleo} /><Gigante t="ná" em={c.resposta.ini + 7} x={560} y={1330} tam={800} cor={K.laranja} /><Texto t="A força está na última sílaba." em={c.resposta.w('forca') - 5} y={1655} tam={64} fonte="Nunito" cor={K.escuro} /></> },
  bancaFau(c.banca), quatorze(c.numero), ...oferta(c.oferta, c.fecho),
], sons: [...sonsQ(c.pergunta, c.resposta), ['baque', c.banca.ini, 0.5], ['baque', c.numero.ini + 3, 0.55], ...sonsOferta(c.oferta, c.fecho)] }));

/* ---- j06 · chance de cair ---- */
faz('j06', j06, 3, 'Probabilidade pelas provas anteriores, não garantia. Curso sem vínculo com a Prefeitura nem com a banca.', (c) => { const n = c.niveis; const nv = (k: number, cor: string) => <Barras n={k} cor={cor} h={190} vazia="#E6D6C2" />; return { cs: [
  { em: 0, cor: K.petroleo, no: <><T t="Vai cair/na prova?" em={-16} y={320} max={185} cor={K.creme} />
    {[[VERDE, 1, 'verde'], [AMARELO, 2, 'amarelo'], [VERMELHO, 3, 'vermelho']].map(([cor, k, w], i) => <Pulo key={i} em={c.cores.w(w as string) - 10} x={80 + i * 320} y={1010}><Barras n={k as number} cor={cor as string} h={278} vazia="#0B6670" /></Pulo>)}</> },
  { em: n.ini - 8, cor: K.creme, no: <><T t="O app mostra/em cada questão:" em={n.ini - 5} y={320} max={130} cor={K.escuro} /><Lista em={n.ini - 6} y={740} passo={300} tam={104} on={K.escuro} off={K.petroleo} acumula it={[{ t: 'Pouco provável', em: n.w('pouco') - 6, ico: nv(1, VERDE) }, { t: 'Provável', em: n.w('provavel', 1) - 6, ico: nv(2, AMARELO) }, { t: 'Muito provável', em: n.w('muito') - 6, ico: nv(3, VERMELHO) }]} /></> },
  fone(c.conta.ini - 8, K.laranja, 'O que a FAU/*mais* *repete.*', [{ em: 0, tex: 'jan-questao-selo', y0: 0, y1: 120, de: c.conta.ini, ate: c.conta.w('ninguem') - 10 }, { em: c.conta.w('ninguem') - 8, tex: 'jan-chance', y0: 1080 }]),
  { ...pix(0), em: c.oferta.w('duzentos') - 9 },
].flatMap((x, i) => (i === 3 ? oferta(c.oferta, c.fecho).map((y, k) => (k === 0 ? { ...y, cor: K.petroleo, no: <CursoEscuro em={y.em} w={c.oferta.w('passar') - 6} /> } : y)) : [x])), sons: [['tique', c.cores.w('verde') - 8, 0.4], ['tique', c.cores.w('amarelo') - 8, 0.4], ['baque', c.cores.w('vermelho') - 6, 0.5], ['tique', n.w('pouco') - 5, 0.3], ['tique', n.w('provavel', 1) - 5, 0.3], ['acerto', n.w('muito') - 5, 0.35], ['tique', c.conta.w('ninguem') - 8, 0.35], ...sonsOferta(c.oferta, c.fecho)] }; });
function Pulo({ em, x, y, children }: { em: number; x: number; y: number; children: React.ReactNode }) { const f = useCurrentFrame(); const m = mola(f, em, 12, 170); return <div style={{ position: 'absolute', left: x, top: y, transformOrigin: '50% 100%', transform: `scale(${mix(0.82, 1, m)})`, opacity: mix(0.28, 1, Math.min(1, m)) }}>{children}</div>; }
function CursoEscuro({ em, w }: { em: number; w: number }) { return <><Texto t="Curso preparatório/pra você" em={em + 4} y={300} tam={84} cor={K.creme} /><Texto t="passar no/concurso da/Prefeitura/de Palmital." em={Math.min(w, em + 13)} passo={5} y={490} tam={168} lh={0.9} cor={K.ouro} /><Capi pose="corpo_inteiro" em={em + 5} h={880} x={330} y={1150} /></>; }

/* ---- j07 · 29,70 por mês ---- */
faz('j07', j07, 2, 'R$ 297 no cartão, em 10x de R$ 29,70. Curso sem vínculo com a Prefeitura nem com a banca.', (c) => ({ cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '29,70', cn: K.creme, topo: 'R$', base: 'por mês.', extra: <T t="O curso completo pro/concurso de Palmital." em={c.parcela.w('parcela') - 6} y={1400} max={110} cor={K.escuro} passo={4} /> }),
  num({ em: c.vezes.ini - 8, fundo: K.creme, n: '10x', cn: K.petroleo, topo: 'São', base: '*sem* *juros*/no cartão.' }),
  num({ em: c.vezes.w('pix') - 10, fundo: K.ouro, n: '247', cn: K.petroleo, topo: 'No Pix, R$', base: 'uma vez só.', baseEm: c.vezes.w('uma') - 5 }),
  num({ em: c.dentro.ini - 8, fundo: K.creme, n: '14', cn: K.laranja, topo: 'Mais de', base: 'mil questões/com explicação.' }),
  fone(c.dentro.w('simulados') - 10, K.petroleo, 'Simulados e revisão/*dos* *seus* *erros.*', [{ em: 0, tex: 'jan-simulado', y0: 1120, y1: 1300, de: c.dentro.w('simulados') - 6, ate: c.dentro.w('revisao') - 8 }, { em: c.dentro.w('revisao') - 6, tex: 'jan-revisao', y0: 330, y1: 700, de: c.dentro.w('revisao'), ate: c.dentro.fim + 4 }]),
  curso(c.curso.ini - 9, c.curso.w('passar') - 6), fecho(c.fecho),
], sons: [['baque', 3, 0.6], ['tique', c.parcela.w('parcela') - 4, 0.35], ['baque', c.vezes.ini, 0.5], ['baque', c.vezes.w('pix') - 1, 0.55], ['baque', c.dentro.ini, 0.5], ['tique', c.dentro.w('revisao') - 5, 0.35], ['acerto', c.fecho.ini, 0.4]] }));

/* ---- j08 · quatro horas ---- */
const Relogio: React.FC<{ em: number; ate: number }> = ({ em, ate }) => { const f = useCurrentFrame(); const m = mola(f, em, 15, 130); const k = vai(f, em + 4, ate, (x) => x); const a = k * 2 * Math.PI; const R = 360; return (
  <svg width="920" height="920" viewBox="-460 -460 920 920" style={{ position: 'absolute', left: 80, top: 690, transform: `scale(${m})` }}>
    <circle r="430" fill={K.petroleo} /><path d={`M0 0 L0 ${-R} A${R} ${R} 0 ${k > 0.5 ? 1 : 0} 1 ${R * Math.sin(a)} ${-R * Math.cos(a)} Z`} fill={K.laranja} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x="-9" y="-412" width="18" height={i % 3 ? 34 : 60} rx="9" fill={K.creme} transform={`rotate(${i * 30})`} />)}
    <rect x="-17" y={-R + 20} width="34" height={R + 30} rx="17" fill={K.creme} transform={`rotate(${k * 360})`} /><circle r="46" fill={K.ouro} />
  </svg>); };
faz('j08', j08, 0, LEGAL, (c) => ({ cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '4h', cn: K.creme, topo: 'A prova tem', base: 'em Palmital.', merg: true }),
  { em: c.treinou.ini - 5, corte: true, cor: K.creme, no: <><T t="Já treinou com/o *relógio* correndo?" em={c.treinou.ini - 12} y={330} max={130} cor={K.escuro} forte={K.laranja} passo={3} /><Relogio em={c.treinou.ini - 12} ate={c.treinou.fim + 8} /></> },
  fone(c.simulado.ini - 8, K.petroleo, 'Simulado do/*seu* *cargo.*', [{ em: 0, tex: 'jan-simulado', y0: 1120, y1: 1320, de: c.simulado.ini + 4, ate: c.simulado.fim - 10 }]),
  { em: c.modos.ini - 8, cor: K.creme, no: <><T t="Você escolhe:" em={c.modos.ini - 5} y={340} max={150} cor={K.escuro} /><Lista em={c.modos.ini - 5} y={580} passo={200} tam={142} on={K.laranja} off={K.petroleo} it={[{ t: 'Com pausa', em: c.modos.ini }, { t: 'De uma vez só', em: c.modos.w('vez') - 12 }]} /><Capi pose="incentivando" em={c.modos.ini - 3} h={900} x={330} y={1080} /></> },
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 3, 0.6], ...[0, 1, 2, 3, 4].map((i): Som => ['tique', c.treinou.ini + i * 15, 0.3]), ['tique', c.modos.ini, 0.3], ['tique', c.modos.w('vez') - 10, 0.3], ...sonsOferta(c.oferta, c.fecho)] }));

/* ---- j10 · começa o Intensivão ---- */
faz('j10', j10, 3, LEGAL, (c) => { const o = c.ordem; return { cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '30', cn: K.creme, topo: 'Faltam', base: 'dias pra prova/de Palmital.', merg: true }),
  { ...fone(c.comeca.ini - 5, K.creme, 'Começa hoje/o *Intensivão.*', [{ em: 0, tex: 'jan-intensivao', y0: 1230, y1: 2150, de: c.comeca.w('todo') - 10, ate: c.comeca.fim }]), corte: true },
  { em: o.ini - 8, cor: K.petroleo, no: <><T t="Todo dia,/nesta ordem:" em={o.ini - 5} y={320} max={150} cor={K.creme} /><Lista em={o.ini - 5} y={790} passo={270} tam={150} on={K.ouro} off={K.creme} acumula it={[{ t: '1. Seu cargo', em: o.w('materias') - 6 }, { t: '2. Base geral', em: o.w('portugues') - 8 }, { t: '3. Seus erros', em: o.w('erros') - 12 }]} /></> },
  frase(c.dentro.ini - 8, K.creme, 'Já está dentro/do curso, *sem*/*pagar* *a* *mais.*', 'celebrando', 3),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 3, 0.6], ['acerto', c.comeca.w('intensivao') - 2, 0.4], ['tique', o.w('materias') - 5, 0.35], ['tique', o.w('portugues') - 7, 0.35], ['tique', o.w('erros') - 11, 0.35], ['acerto', c.dentro.ini, 0.35], ...sonsOferta(c.oferta, c.fecho)] }; });

/* ---- j11 · errou? ---- */
faz('j11', j11, 5, LEGAL, (c) => ({ cs: [
  { em: 0, cor: K.petroleo, no: <><T t="Errou?" em={-16} y={360} max={330} cor={K.ouro} /><T t="Melhor agora/do que no dia/da prova." em={c.errou.w('melhor') - 6} y={760} max={170} cor={K.creme} passo={3} /><Capi pose="explicando" em={4} h={760} x={420} y={1230} /></> },
  { em: c.volta.ini - 8, cor: K.creme, no: <><T t="O erro volta/depois de" em={c.volta.ini - 5} y={320} max={140} cor={K.escuro} /><Lista em={c.volta.ini - 5} y={700} passo={230} tam={210} on={K.laranja} off={K.petroleo} acumula it={[{ t: '1 dia', em: c.volta.w('um') - 6 }, { t: '3 dias', em: c.volta.w('tres') - 6 }, { t: '7 dias', em: c.volta.w('sete') - 6 }, { t: '15 dias', em: c.volta.w('quinze') - 6 }]} /></> },
  fone(c.sabe.ini - 8, K.petroleo, 'Só para quando/você *sabe.*', [{ em: 0, tex: 'jan-revisao', y0: 120, y1: 900, de: c.sabe.ini, ate: c.sabe.fim }]),
  num({ em: c.prova.ini - 8, fundo: K.creme, n: '21', cn: K.petroleo, topo: 'Dia', base: 'de fevereiro, *sem*/*repetir* *o* *erro.*', baseEm: c.prova.w('palmital') - 8 }),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 2, 0.5], ...(['um', 'tres', 'sete', 'quinze'] as const).map((w): Som => ['tique', c.volta.w(w) - 5, 0.4]), ['acerto', c.sabe.w('sabe') - 3, 0.4], ['baque', c.prova.ini, 0.5], ...sonsOferta(c.oferta, c.fecho)] }));

/* ---- j13 · uma lição é só isso ---- */
const MAT: [string, string, string, number][] = [['Português', 'portugues', 'no_portugues_licao-1', 8], ['Matemática', 'matematica', 'no_matematica_licao-1', 8], ['Gerais', 'gerais', 'no_gerais_licao-1', 30], ['Seu cargo', 'cargo', 'no_administrativo_licao-1', 28]];
faz('j13', j13, 2, LEGAL, (c) => ({ cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '5', cn: K.creme, base: 'questões: uma/lição é só isso.', merg: true, extra: <Check n={5} em={c.cinco.ini + 8} passo={9} y={1645} fundo="#E4560F" /> }),
  { em: c.caminho.ini - 5, corte: true, cor: K.creme, no: <><T t="Terminou uma,/abre a próxima." em={c.caminho.ini - 14} y={310} max={134} cor={K.escuro} /><Lista em={c.caminho.ini - 11} y={660} passo={250} tam={136} on={K.laranja} off={K.petroleo} it={MAT.map(([t, w, img, a]) => ({ t, em: c.caminho.w(w) - a, ico: <Img src={staticFile(`img/${img}.png`)} style={{ height: 150, width: 150, objectFit: 'contain' }} /> }))} /></> },
  fone(c.aula.ini - 8, K.petroleo, 'Não lembra?/*O* *app* *explica.*', [{ em: 0, tex: 'jan-questao', y0: 330, y1: 620, de: c.aula.ini + 2, ate: c.aula.w('explicacao') - 12 }, { em: c.aula.w('explicacao') - 10, tex: 'jan-tema', y0: 980, y1: 1130, de: c.aula.w('explicacao'), ate: c.aula.fim }]),
  num({ em: c.chegada.ini - 8, fundo: K.creme, n: '21', cn: K.laranja, topo: 'A prova é dia', base: 'de fevereiro.' }),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 2, 0.55], ...[0, 1, 2, 3, 4].map((i): Som => ['tique', c.cinco.ini + 8 + i * 9, 0.3]), ...MAT.map(([, w, , a]): Som => ['tique', c.caminho.w(w) - a, 0.35]), ['acerto', c.aula.w('explicacao') - 8, 0.4], ['baque', c.chegada.ini + 3, 0.55], ...sonsOferta(c.oferta, c.fecho)] }));

/* ---- j14 · vinte dias ---- */
faz('j14', j14, 1, LEGAL, (c) => { const s = c.comece.w('sessenta') - 10; return { cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '20', cn: K.creme, topo: 'Faltam', base: 'dias pra prova/de Palmital.', merg: true }),
  { ...frase(c.comece.ini - 5, K.creme, 'Não começou?/Comece pelo/que *vale* *mais.*', 'explicando', 5), corte: true },
  num({ em: s, fundo: K.petroleo, n: '60', cn: K.ouro, topo: 'Seu cargo vale', base: 'dos 100 pontos.' }),
  fone(c.plano.ini - 8, K.creme, 'O Intensivão/*separa* *pra* *você.*', [{ em: 0, tex: 'jan-intensivao', y0: 1230, y1: 2150, de: c.plano.ini + 10, ate: c.plano.fim }]),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 3, 0.6], ['tique', c.comece.w('vale') - 4, 0.35], ['baque', s + 9, 0.55], ['tique', c.plano.ini, 0.3], ...sonsOferta(c.oferta, c.fecho)] }; });

/* ---- j17 · domingo que vem ---- */
faz('j17', j17, 0, 'Probabilidade pelas provas anteriores, não garantia. Curso sem vínculo com a Prefeitura nem com a banca.', (c) => { const h = c.revisar.w('hora', 1) - 10; return { cs: [
  num({ em: 0, cheio: true, fundo: K.laranja, n: '21', cn: K.creme, topo: 'Domingo que vem,', base: 'é a prova/de Palmital.', merg: true }),
  { ...frase(c.revisar.ini - 5, K.creme, 'Não é hora/de matéria/*nova.*', undefined, 4), corte: true },
  frase(h, K.petroleo, 'É hora de/*revisar*/o que mais cai.', 'estudando', 4),
  fone(c.app.ini - 8, K.creme, 'O que a FAU/*mais* *repete.*', [{ em: 0, tex: 'jan-questao-selo', y0: 0, y1: 120, de: c.app.ini, ate: c.app.w('mais') - 14 }, { em: c.app.w('mais') - 12, tex: 'jan-chance', y0: 1080 }]),
  ...oferta(c.oferta, c.fecho),
], sons: [['baque', 3, 0.6], ['baque', h + 8, 0.5], ['tique', c.app.w('mais') - 10, 0.35], ...sonsOferta(c.oferta, c.fecho)] }; });

registerRoot(() => <>{Object.entries(V).sort().map(([id, { v, l }]) => <Composition key={id} id={id} component={v} width={1080} height={1920} fps={FPS} durationInFrames={l.total} />)}</>);
