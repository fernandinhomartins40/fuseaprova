// Fuse Aprova, Palmital: estilo "gigante" (plano, limpo, tipografia enorme). Um número ou palavra por cena enche a tela
// e a câmera atravessa a letra para chegar à cena seguinte. Sem nada em comum com os vídeos da Apostila Certa.
import React from 'react';
import { AbsoluteFill, Composition, Html5Audio, Img, interpolate, registerRoot, Sequence, spring, staticFile, useCurrentFrame, delayRender, continueRender } from 'remotion';
import n1 from './n1.json';
import n2 from './n2.json';
import n3 from './n3.json';

const FPS = 30;
const K = { laranja: '#FF6A1F', petroleo: '#00545D', escuro: '#003A41', creme: '#FFF1E0', ouro: '#FFC233', branco: '#FFFFFF' };
const CL = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const suave = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const vai = (f: number, a: number, b: number, e = suave) => e(interpolate(f, [a, b], [0, 1], CL));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mola = (f: number, em: number, d = 17, s = 170) => (f <= em ? 0 : spring({ frame: f - em, fps: FPS, config: { damping: d, stiffness: s, mass: 0.8 } }));

const espera = delayRender('fontes');
Promise.all([['Baloo', '800', 'baloo-800'], ['Nunito', '900', 'nunito-900'], ['Nunito', '700', 'nunito-700']].map(async ([n, w, a]) => { const t = new FontFace(n, `url(${staticFile(`fonts/${a}.woff2`)})`, { weight: w }); await t.load(); document.fonts.add(t); })).then(() => continueRender(espera));

/* Linha do tempo pela voz ------------------------------------------------------------------------------ */
type Fala = { nome: string; arquivo: string; segundos: number; texto: string; palavras: (string | number)[][] };
type C = { ini: number; fim: number; w: (p: string, n?: number) => number };
const montar = (falas: Fala[]) => {
  let q = 5; const c: Record<string, C> = {}; const l: (Fala & { ini: number })[] = [];
  for (const x of falas) {
    const ini = q; const fim = ini + Math.ceil(x.segundos * FPS);
    c[x.nome] = { ini, fim, w: (p, n = 0) => { const a = x.palavras.filter(([k]) => k === p)[n]; if (!a) throw new Error(`"${p}" não está em ${x.nome}: ${x.palavras.map((y) => y[0])}`); return ini + Math.round((a[1] as number) * FPS); } };
    l.push({ ...x, ini }); q = fim + (x.nome === 'pergunta' ? 20 : 6); // respiro para a resposta aparecer
  }
  return { c, falas: l, total: q + 40 };
};

/* Peças ----------------------------------------------------------------------------------------------------- */
const Rastro = ({ v }: { v: number }) => (v > 0.4 ? { filter: `blur(${Math.min(14, v)}px)` } : {});
/** Texto que nasce de trás de uma linha, palavra a palavra. "/" quebra a linha; *palavra* recebe a cor de destaque. */
const Texto: React.FC<{ t: string; em: number | number[]; x?: number; y: number; tam: number; cor: string; forte?: string; fonte?: 'Baloo' | 'Nunito'; passo?: number; lh?: number; sai?: number }> = ({ t, em, x = 80, y, tam, cor, forte = K.ouro, fonte = 'Baloo', passo = 2, lh = 0.98, sai }) => {
  const f = useCurrentFrame(); let n = 0; const s = sai ? vai(f, sai - 7, sai) : 0;
  if (s === 1) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: y, fontFamily: fonte, fontWeight: fonte === 'Baloo' ? 800 : 900, fontSize: tam, lineHeight: lh, letterSpacing: fonte === 'Baloo' ? '-0.03em' : '-0.02em', color: cor, whiteSpace: 'nowrap', transform: `translateY(${-s * 60}px)`, opacity: 1 - s }}>
      {t.split('/').map((linha, i) => (
        <div key={i} style={{ display: 'flex', gap: '0.24em' }}>
          {linha.trim().split(' ').map((p, k) => {
            const e = Array.isArray(em) ? em[Math.min(n, em.length - 1)] : em + n * passo; n++; const m = mola(f, e);
            return (
              <span key={k} style={{ display: 'inline-block', overflow: 'hidden', padding: '0.16em 0.06em 0.2em', margin: '-0.16em -0.06em -0.2em' }}>
                <span style={{ display: 'inline-block', transform: `translateY(${(1 - m) * 135}%)`, color: p.includes('*') ? forte : undefined, ...Rastro({ v: (1 - m) * 9 }) }}>{p.replaceAll('*', '')}</span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
/** Número gigante, centrado em (540, y): chega de baixo, assenta e segue respirando. */
const Gigante: React.FC<{ t: string; em: number; y: number; tam: number; cor: string; x?: number; ls?: string; cheio?: boolean }> = ({ t, em, y, tam, cor, x = 540, ls = '-0.075em', cheio }) => {
  const f = useCurrentFrame(); if (f < em) return null; const m = cheio ? 1 : mola(f, em, 15, 130); const r = 1 + Math.max(0, f - em) * 0.0005;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translate(${ls.replace('em', '') as unknown as number * tam / 2}px, ${(1 - m) * 900}px) scale(${r}, ${r * (1 + (1 - Math.min(1, m)) * 0.25)})`, fontFamily: 'Baloo', fontWeight: 800, fontSize: tam, lineHeight: 1, letterSpacing: ls, color: cor, whiteSpace: 'nowrap', ...Rastro({ v: (1 - m) * 16 }) }}>{t}</div>
  );
};
/** Celular enorme, inclinado, que passa da borda. `passos`: tela e quanto dela rola (px da tela de 1170). */
type Passo = { em: number; tex: string; y0: number; y1?: number; de?: number; ate?: number };
const Celular: React.FC<{ em: number; passos: Passo[]; topo?: number; sai?: number }> = ({ em, passos, topo = 700 }) => {
  const f = useCurrentFrame(); if (f < em) return null; const m = mola(f, em, 18, 110); const L = 880; const k = (L - 44) / 1170; const d = (f - em) * 0.012;
  const i = passos.reduce((a, p, j) => (f >= p.em ? j : a), 0);
  const tela = (p: Passo, j: number) => {
    const y = mix(p.y0, p.y1 ?? p.y0, p.de === undefined ? 0 : vai(f, p.de, p.ate as number)); const e = j === 0 ? 1 : vai(f, p.em, p.em + 8);
    return <Img key={j} src={staticFile(`telas/${p.tex}.png`)} style={{ position: 'absolute', left: 0, top: -y * k, width: L - 44, clipPath: e < 1 ? `inset(${y * k + (1 - e) * 1300}px 0 0 0)` : undefined }} />;
  };
  return (
    <div style={{ position: 'absolute', left: 110, top: topo, width: L, height: 1900, perspective: 2600, transform: `translateY(${(1 - m) * 1300}px)` }}>
      <div style={{ position: 'absolute', inset: 0, transform: `rotateX(${mix(24, 7, m)}deg) rotateY(${-9 + d}deg) rotateZ(${mix(5, -3, m)}deg)`, transformOrigin: '50% 20%', borderRadius: 128, background: 'linear-gradient(100deg,#0b3b42 0%,#2f6a71 3%,#08272c 7%,#08272c 93%,#3c7b82 98%,#0b3b42 100%)', padding: 22, boxShadow: '26px 40px 0 -4px rgba(0,40,46,.16), 0 70px 120px rgba(0,40,46,.35)' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 106, overflow: 'hidden', background: '#FAF6EF' }}>
          <div style={{ position: 'absolute', inset: '64px 0 0' }}>{passos.slice(Math.max(0, i - 1), i + 1).map((p, j) => tela(p, i === 0 ? 0 : j))}</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: '#FAF6EF' }} />
          <div style={{ position: 'absolute', left: '50%', top: 18, width: 210, height: 50, marginLeft: -105, borderRadius: 25, background: '#061f23' }} />
        </div>
      </div>
    </div>
  );
};
const Capi: React.FC<{ pose: string; em: number; h: number; x: number; y: number; vira?: boolean }> = ({ pose, em, h, x, y, vira }) => {
  const f = useCurrentFrame(); if (f < em) return null; const m = mola(f, em, 14, 120); const b = Math.sin((f - em) / 13);
  return <Img src={staticFile(`img/capi_${pose}.png`)} style={{ position: 'absolute', height: h, left: x, top: y, transformOrigin: '50% 100%', transform: `translateY(${(1 - m) * 1000}px) rotate(${b * 0.9}deg) scale(${vira ? -1 : 1}, ${1 + b * 0.006})` }} />;
};

/* Cena: plano de cor. Entra subindo e empurra a anterior, ou espera a câmera atravessar a letra (`corte`). ------- */
type Cena = { em: number; cor: string; corte?: boolean; mergulho?: [number, number]; no: React.ReactNode };
const Cenas: React.FC<{ cs: Cena[] }> = ({ cs }) => {
  const f = useCurrentFrame();
  return (
    <>
      {cs.map((c, i) => {
        const prox = cs[i + 1]; if (f < c.em || (prox && f >= prox.em + 11)) return null;
        const e = i === 0 || c.corte ? 1 : vai(f, c.em, c.em + 10); const s = prox && !prox.corte ? vai(f, prox.em, prox.em + 10) : 0;
        const z = c.mergulho && prox ? vai(f, prox.em - 13, prox.em, (k) => k ** 3) : 0;
        if (prox?.corte && f >= prox.em) return null;
        return (
          <AbsoluteFill key={i} style={{ background: c.cor, overflow: 'hidden', transform: `translateY(${(1 - e) * 1920 - s * 620}px)` }}>
            <AbsoluteFill style={z ? { transform: `scale(${Math.exp(z * 3.6)})`, transformOrigin: `${c.mergulho![0]}px ${c.mergulho![1]}px` } : undefined}>{c.no}</AbsoluteFill>
          </AbsoluteFill>
        );
      })}
    </>
  );
};
const CONTORNO = (n: number) => [[n, 0], [-n, 0], [0, n], [0, -n]].map(([x, y]) => `drop-shadow(${x}px ${y}px 0 #fff)`).join(' ');
/** Marca: o logo vira adesivo de contorno branco, no alto à direita; ao lado, o concurso. */
const Marca: React.FC<{ cor: (f: number) => string; ate: number; cortes: number[] }> = ({ cor, ate, cortes }) => {
  const f = useCurrentFrame(); const s = vai(f, ate - 4, ate + 6); if (s === 1) return null;
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top: 116, height: 118, display: 'flex', justifyContent: 'space-between', alignItems: 'center', transform: `translateY(${-s * 300}px)`, opacity: Math.min(1, ...cortes.map((q) => interpolate(f, [q - 9, q - 5, q + 1, q + 7], [1, 0, 0, 1], CL))) }}>
      <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, lineHeight: 1.06, letterSpacing: '-0.01em', color: cor(f) }}>Concurso<br />de Palmital</div>
      <Img src={staticFile('img/logo.png')} style={{ height: 118, filter: CONTORNO(5) }} />
    </div>
  );
};

/* Oferta e fecho ------------------------------------------------------------------------------------------------ */
const ofertaCenas = (o: C, x: C, comPref: boolean): Cena[] => {
  const p = o.w('cento') - 9; const d = o.w('dividir') - 9;
  return [
    { em: o.ini - 9, cor: K.laranja, no: <>
      <Texto t="Curso preparatório/pra você" em={o.ini - 5} y={300} tam={84} cor={K.escuro} />
      <Texto t={comPref ? 'passar no/concurso da/Prefeitura/de Palmital.' : 'passar no/concurso/de Palmital.'} em={o.w('curso') + 2} passo={6} y={490} tam={168} lh={0.9} cor={K.creme} />
      <Capi pose="corpo_inteiro" em={o.ini - 4} h={880} x={330} y={1150} />
    </> },
    { em: p, cor: K.creme, no: <>
      <Gigante t="197" em={p + 1} y={880} tam={690} cor={K.laranja} />
      <Texto t="R$" em={p + 1} y={400} tam={190} cor={K.escuro} />
      <Texto t="O curso completo," em={p + 8} y={1240} tam={118} cor={K.escuro} />
      <Texto t="no Pix ou no cartão." em={p + 14} y={1374} tam={98} cor={K.escuro} sai={d + 2} />
      <Texto t="em até *6x* sem juros." em={d} y={1370} tam={100} cor={K.escuro} forte={K.laranja} />
    </> },
    { em: x.ini - 8, cor: K.petroleo, no: <Fecho em={x.ini - 6} entra={x.ini + 6} /> },
  ];
};
const Fecho: React.FC<{ em: number; entra: number }> = ({ em, entra }) => {
  const f = useCurrentFrame(); const m = mola(f, em, 14, 130);
  return (
    <>
      <Img src={staticFile('img/logo.png')} style={{ position: 'absolute', left: 130, width: 820, top: 190, transform: `scale(${mix(0.5, 1, m)}) rotate(${(1 - m) * -8}deg)`, opacity: Math.min(1, m * 3), filter: CONTORNO(8) }} />
      <Texto t="Faça a primeira/lição ainda hoje." em={entra} y={780} tam={118} cor={K.creme} />
      <Texto t="fuseaprova.com.br" em={entra + 8} y={1040} tam={104} cor={K.ouro} />
      <Capi pose="boas_vindas" em={em + 3} h={1000} x={300} y={1190} />
    </>
  );
};

/* Vídeo ------------------------------------------------------------------------------------------------------------ */
type Som = [string, number, number];
const criar = (l: ReturnType<typeof montar>, cs: Cena[], trilha: string, sons: Som[], aviso: string): React.FC => function Video() {
  const f = useCurrentFrame(); const cena = (q: number) => cs.reduce((a, c) => (q >= c.em + (c.corte ? 0 : 7) ? c : a), cs[0]);
  const tinta = (q: number) => ([K.escuro, K.petroleo].includes(cena(q).cor) ? K.creme : K.escuro);
  const vol = (q: number) => {
    let d = 9; for (const x of l.falas) { const [a, b] = [x.ini, x.ini + x.segundos * FPS]; d = Math.min(d, q < a ? a - q : q > b ? q - b : 0); }
    return interpolate(d, [0, 9], [0.1, 0.3], CL) * interpolate(q, [0, 5, l.total - 28, l.total - 2], [0.6, 1, 1, 0], CL);
  };
  const auto: Som[] = cs.slice(1).map((c) => (c.corte ? ['mergulho', c.em - 15, 0.4] : ['ar', c.em - 2, 0.35]));
  return (
    <AbsoluteFill style={{ background: cs[0].cor }}>
      <Cenas cs={cs} />
      <Marca cor={tinta} ate={cs[cs.length - 1].em} cortes={cs.filter((c) => c.corte).map((c) => c.em)} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 78, display: 'grid', placeItems: 'center', background: cena(f).cor, fontFamily: 'Nunito', fontWeight: 700, fontSize: 22, whiteSpace: 'nowrap', color: tinta(f) }}>{aviso}</div>
      {l.falas.map((x) => <Sequence key={x.nome} from={x.ini} layout="none"><Html5Audio src={staticFile(x.arquivo)} /></Sequence>)}
      {[...auto, ...sons].map(([n, em, v], i) => <Sequence key={i} from={Math.max(0, Math.round(em))} layout="none"><Html5Audio src={staticFile(`audio/gig/${n}.wav`)} volume={v} /></Sequence>)}
      <Html5Audio src={staticFile(trilha)} volume={vol} />
    </AbsoluteFill>
  );
};
const LEGAL_DATA = 'Curso independente, sem vínculo com a Prefeitura nem com a banca. Data provável da prova.';

/* ---- N1 · domingo acaba a inscrição ---- */
const L1 = montar(n1 as Fala[]); const a = L1.c;
/** Oito semanas em bolinhas: 8 linhas de 7 dias, a última é a prova. */
const Semanas: React.FC<{ em: number; ate: number }> = ({ em, ate }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: 56 }, (_, i) => {
    const m = mola(f, em + ((ate - em) * i) / 56, 13, 220); const fim = i === 55; const p = fim ? 1 + 0.35 * mola(f, ate + 2, 8, 160) : 1;
    return <div key={i} style={{ position: 'absolute', left: 80 + (i % 7) * 134, top: 780 + Math.floor(i / 7) * 114, width: 98, height: 98, borderRadius: 49, background: fim ? K.ouro : K.creme, opacity: fim ? 1 : 0.18 + 0.82 * Math.min(1, m), transform: `scale(${(0.55 + 0.45 * m) * p})` }} />;
  })}</>;
};
const Dia27: React.FC = () => { const f = useCurrentFrame(); const z = mix(1.55, 1, vai(f, -6, 16, (k) => 1 - (1 - k) ** 4)); return <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '50% 48%' }}><Gigante cheio t="27" em={0} y={940} tam={1000} cor={K.creme} /></AbsoluteFill>; };
const V1 = criar(L1, [
  { em: 0, cor: K.laranja, mergulho: [835, 950], no: <><Dia27 /><Texto t="Domingo," em={-12} y={300} tam={176} cor={K.escuro} /><Texto t="acaba a inscrição/no concurso/de Palmital." em={16} passo={5} y={1400} tam={104} cor={K.escuro} /></> },
  { em: a.vagas.ini - 5, corte: true, cor: K.creme, no: <><Gigante t="111" em={a.vagas.ini - 12} y={860} tam={880} cor={K.petroleo} /><Texto t="vagas" em={a.vagas.ini - 6} y={1300} tam={260} cor={K.laranja} /></> },
  { em: a.vagas.w('quarenta') - 9, cor: K.petroleo, no: <><Gigante t="49" em={a.vagas.w('quarenta') - 8} y={860} tam={920} cor={K.creme} /><Texto t="cargos" em={a.vagas.w('quarenta')} y={1330} tam={260} cor={K.ouro} /></> },
  { em: a.vagas.w('prova') - 10, cor: K.creme, no: <><Texto t="A prova é dia" em={a.vagas.w('prova') - 7} y={320} tam={140} cor={K.escuro} /><Gigante t="21" em={a.vagas.w('prova') - 6} y={900} tam={1000} cor={K.laranja} /><Texto t="de fevereiro" em={a.vagas.w('prova') + 2} y={1390} tam={168} cor={K.escuro} /></> },
  { em: a.semanas.ini - 8, cor: K.petroleo, no: <><Texto t="Só *8* *semanas*" em={a.semanas.ini - 5} y={330} tam={146} cor={K.creme} /><Texto t="até a prova." em={a.semanas.ini + 2} y={480} tam={146} cor={K.creme} /><Semanas em={a.semanas.ini} ate={a.semanas.w('semanas')} /></> },
  { em: a.licao.ini - 8, cor: K.creme, no: <><Texto t="*5* questões." em={a.licao.ini - 4} y={310} tam={170} cor={K.escuro} forte={K.laranja} /><Texto t="Uns 5 minutos." em={a.licao.w('cinco') + 6} y={480} tam={132} cor={K.escuro} /><Celular em={a.licao.ini - 5} passos={[{ em: 0, tex: 'inicio', y0: 0, y1: 480, de: a.licao.ini + 4, ate: a.licao.w('licao') + 8 }, { em: a.licao.w('cinco') - 6, tex: 'questao', y0: 200, y1: 760, de: a.licao.w('cinco'), ate: a.licao.w('questoes') + 14 }, { em: a.licao.w('leva') - 2, tex: 'marcada', y0: 760 }, { em: a.licao.w('minutos') - 6, tex: 'acerto', y0: 1100 }]} /></> },
  ...ofertaCenas(a.oferta, a.fecho, true),
], 'audio/f1/trilha.wav', [['baque', 3, 0.6], ['baque', a.vagas.ini + 2, 0.5], ['baque', a.vagas.w('quarenta') - 1, 0.5], ['baque', a.vagas.w('prova') + 1, 0.55], ['soma', a.semanas.ini, 0.32], ['acerto', a.semanas.w('semanas') + 2, 0.35], ['tique', a.licao.w('leva') - 2, 0.4], ['acerto', a.licao.w('minutos') - 4, 0.45], ['baque', a.oferta.w('cento') - 1, 0.6], ['tique', a.oferta.w('dividir') - 7, 0.35], ['acerto', a.fecho.ini, 0.4]], LEGAL_DATA);

/* ---- N2 · questão real da FAU ---- */
const L2 = montar(n2 as Fala[]); const b = L2.c; const certa = b.pergunta.fim + 1;
const Opcoes: React.FC<{ em: number; certa: number }> = ({ em, certa: q }) => {
  const f = useCurrentFrame(); const g = vai(f, q, q + 9);
  return <>{['Cúpula.', 'Logísticas.', 'Intercâmbio.', 'Paraná.', 'Polícia.'].map((t, i) => {
    const m = mola(f, em + i * 6, 17, 150); const c = i === 3; const k = c ? g : 0; const passo = (q - 8 - b.pergunta.w('qual')) / 5; const v0 = b.pergunta.w('qual') + i * passo; const v = interpolate(f, [v0 - 3, v0 + 2, v0 + passo, v0 + passo + 6], [0, 1, 1, 0], CL);
    return (
      <div key={t} style={{ position: 'absolute', left: mix(80, 48, k), right: mix(80, 48, k), top: 790 + i * 176 - k * 26, height: mix(156, 208, k), zIndex: c ? 2 : 1, borderRadius: mix(44, 58, k), display: 'flex', alignItems: 'center', gap: 34, padding: '0 34px', background: k > 0.4 ? K.creme : '#0B6670', color: k > 0.4 ? K.escuro : '#E4F3F1', opacity: c ? 1 : 1 - g * 0.6, transform: `translateX(${(1 - m) * 1100 + v * 22}px)`, boxShadow: `inset 0 0 0 ${v * 7}px ${K.ouro}`, fontFamily: 'Baloo', fontWeight: 800, fontSize: mix(82, 122, k), letterSpacing: '-0.03em' }}>
        <span style={{ width: mix(94, 124, k), height: mix(94, 124, k), borderRadius: 99, background: k > 0.4 ? K.laranja : K.petroleo, color: '#fff', display: 'grid', placeItems: 'center', fontSize: mix(54, 72, k), letterSpacing: 0, paddingTop: 6 }}>{'ABCDE'[i]}</span>{t}
      </div>
    );
  })}</>;
};
const V2 = criar(L2, [
  { em: 0, cor: K.petroleo, mergulho: [860, 1396], no: <><Texto t="Caiu numa prova da FAU em 2025" em={-14} y={300} tam={50} fonte="Nunito" cor={K.ouro} /><Texto t="Assinale a/alternativa cuja/palavra seja/oxítona:" em={-14} passo={1} y={376} tam={112} lh={0.86} cor={K.creme} /><Opcoes em={-14} certa={certa} /></> },
  { em: b.resposta.ini + 4, corte: true, cor: K.creme, no: <><Gigante t="Pa" em={b.resposta.ini - 2} x={380} y={530} tam={560} cor={K.petroleo} /><Gigante t="ra" em={b.resposta.ini + 3} x={360} y={890} tam={560} cor={K.petroleo} /><Gigante t="ná" em={b.resposta.ini + 8} x={560} y={1330} tam={800} cor={K.laranja} /><Texto t="A força está na última sílaba." em={b.resposta.ini + 26} y={1655} tam={64} fonte="Nunito" cor={K.escuro} /></> },
  { em: b.banca.ini - 8, cor: K.laranja, mergulho: [190, 860], no: <><Texto t="Quem faz a prova?" em={b.banca.ini - 6} y={330} tam={108} cor={K.escuro} /><Gigante t="FAU" em={b.banca.ini - 6} y={860} tam={580} ls="-0.06em" cor={K.creme} /><Texto t="É a banca do concurso/da Prefeitura/de Palmital." em={b.banca.ini + 10} passo={4} y={1260} tam={92} cor={K.escuro} /></> },
  { em: b.numero.ini - 5, corte: true, cor: K.creme, no: <><Texto t="Mais de" em={b.numero.ini - 10} y={320} tam={130} cor={K.escuro} /><Gigante t="14" em={b.numero.ini - 12} y={860} tam={920} cor={K.petroleo} /><Texto t="mil questões/da FAU" em={b.numero.ini + 8} passo={6} y={1290} tam={170} lh={0.9} cor={K.laranja} /></> },
  { em: b.numero.w('todas') - 10, cor: K.petroleo, no: <><Texto t="Todas com/*explicação.*" em={b.numero.w('todas') - 8} passo={4} y={310} tam={176} lh={0.92} cor={K.creme} /><Celular em={b.numero.w('todas') - 8} passos={[{ em: 0, tex: 'acerto', y0: 1330, y1: 1420, de: b.numero.w('todas'), ate: b.numero.fim }]} /></> },
  { em: b.simulado.ini - 8, cor: K.creme, no: <><Texto t="Simulado de/*40* *questões.*" em={b.simulado.ini - 5} passo={5} y={310} tam={166} lh={0.92} cor={K.escuro} forte={K.laranja} /><Celular em={b.simulado.ini - 5} passos={[{ em: 0, tex: 'simulado', y0: 180, y1: 800, de: b.simulado.w('estilo') - 6, ate: b.simulado.w('treinar') }]} /></> },
  ...ofertaCenas(b.oferta, b.fecho, false),
], 'audio/f2/trilha.wav', [['tique', 1, 0.4], ['tique', 5, 0.35], ['acerto', certa, 0.5], ['tique', b.resposta.ini + 5, 0.35], ['tique', b.resposta.ini + 10, 0.35], ['baque', b.resposta.ini + 17, 0.55], ['baque', b.banca.ini, 0.5], ['baque', b.numero.ini + 3, 0.6], ['baque', b.oferta.w('cento') - 1, 0.6], ['tique', b.oferta.w('dividir') - 7, 0.35], ['acerto', b.fecho.ini, 0.4]], 'Questão: Pinhalão-PR, Motorista, 2025. Curso sem vínculo com a Prefeitura nem com a banca.');

/* ---- N3 · só cinco questões ---- */
const L3 = montar(n3 as Fala[]); const d = L3.c;
const Cinco: React.FC<{ em: number }> = ({ em }) => { const f = useCurrentFrame(); return <>{[0, 1, 2, 3, 4].map((i) => { const m = mola(f, em + i * 9, 11, 200); return <div key={i} style={{ position: 'absolute', left: 80 + i * 191, top: 1560, width: 156, height: 156, borderRadius: 78, background: '#E4560F' }}><div style={{ width: '100%', height: '100%', borderRadius: 78, background: K.creme, transform: `scale(${m})`, display: 'grid', placeItems: 'center' }}><svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke={K.petroleo} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5l5 5L19.5 7" /></svg></div></div>; })}</>; };
const MAT: [string, string, string][] = [['Português', 'portugues', 'no_portugues_licao-1'], ['Matemática', 'matematica', 'no_matematica_licao-1'], ['Gerais', 'gerais', 'no_gerais_licao-1'], ['Seu cargo', 'cargo', 'no_administrativo_licao-1']];
const Materias: React.FC = () => {
  const f = useCurrentFrame(); const t = MAT.map(([, w]) => d.caminho.w(w) - (w === 'gerais' ? 30 : w === 'cargo' ? 28 : 8)); const at = t.reduce((k, q, i) => (f >= q ? i : k), 0);
  return <>{MAT.map(([n, , img], i) => { const m = mola(f, d.caminho.ini - 11 + i * 4, 17, 140); const on = mola(f, t[i], 15, 170) * (at === i ? 1 : 1 - mola(f, t[at], 15, 170)); return (
    <div key={n} style={{ position: 'absolute', left: 80, top: 660 + i * 250, display: 'flex', alignItems: 'center', gap: 34, transformOrigin: '0 50%', transform: `translateX(${(1 - m) * -1100}px) scale(${1 + on * 0.07})`, opacity: 0.42 + 0.58 * on, fontFamily: 'Baloo', fontWeight: 800, fontSize: 136, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap', color: on > 0.5 ? K.laranja : K.petroleo }}><Img src={staticFile(`img/${img}.png`)} style={{ height: 150, width: 150, objectFit: 'contain' }} />{n}</div>); })}</>;
};
const V3 = criar(L3, [
  { em: 0, cor: K.laranja, mergulho: [640, 960], no: <><Gigante cheio t="5" em={0} y={790} tam={1040} cor={K.creme} /><Texto t="questões." em={-12} y={1200} tam={205} cor={K.escuro} sai={d.cinco.w('licao') - 8} /><Texto t="Uma lição/é *só* *isso.*" em={d.cinco.w('licao') - 6} passo={4} y={1190} tam={150} lh={0.92} cor={K.escuro} forte={K.creme} /><Cinco em={d.cinco.ini + 8} /></> },
  { em: d.caminho.ini - 5, corte: true, cor: K.creme, no: <><Texto t="Terminou uma,/abre a próxima." em={d.caminho.ini - 14} y={310} tam={134} cor={K.escuro} /><Materias /></> },
  { em: d.aula.ini - 8, cor: K.petroleo, no: <><Texto t="Não lembra?/*O* *app* *explica.*" em={d.aula.ini - 5} passo={5} y={310} tam={146} lh={0.94} cor={K.creme} forte={K.ouro} /><Celular em={d.aula.ini - 5} passos={[{ em: 0, tex: 'questao', y0: 380, y1: 640, de: d.aula.ini + 2, ate: d.aula.w('explicacao') - 12 }, { em: d.aula.w('explicacao') - 10, tex: 'tema', y0: 980, y1: 1130, de: d.aula.w('explicacao'), ate: d.aula.fim }]} /></> },
  { em: d.chegada.ini - 8, cor: K.creme, no: <><Texto t="No fim da trilha,/a prova." em={d.chegada.ini - 5} passo={4} y={310} tam={124} cor={K.escuro} /><Gigante t="21" em={d.chegada.ini - 2} y={950} tam={860} cor={K.laranja} /><Texto t="de fevereiro,/em Palmital." em={d.chegada.ini + 6} passo={4} y={1390} tam={148} lh={0.94} cor={K.escuro} /></> },
  ...ofertaCenas(d.oferta, d.fecho, false),
], 'audio/f3/trilha.wav', [['baque', 2, 0.55], ...[0, 1, 2, 3, 4].map((i): Som => ['tique', d.cinco.ini + 8 + i * 9, 0.3]), ...MAT.map(([, w]): Som => ['tique', d.caminho.w(w) - (w === 'gerais' ? 30 : w === 'cargo' ? 28 : 8), 0.35]), ['acerto', d.aula.w('explicacao') - 8, 0.4], ['baque', d.chegada.ini + 3, 0.55], ['baque', d.oferta.w('cento') - 1, 0.6], ['tique', d.oferta.w('dividir') - 7, 0.35], ['acerto', d.fecho.ini, 0.4]], LEGAL_DATA);

registerRoot(() => <>{([['n1', V1, L1], ['n2', V2, L2], ['n3', V3, L3]] as const).map(([id, V, l]) => <Composition key={id} id={id} component={V} width={1080} height={1920} fps={FPS} durationInFrames={l.total} />)}</>);
