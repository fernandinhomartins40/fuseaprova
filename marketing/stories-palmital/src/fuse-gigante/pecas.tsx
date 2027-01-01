// Peças do estilo "gigante" do Fuse Aprova (plano, limpo, tipografia enorme), usadas pelos vídeos de dezembro e de janeiro.
import React from 'react';
import { AbsoluteFill, Html5Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, delayRender, continueRender } from 'remotion';

export const FPS = 30;
export const K = { laranja: '#FF6A1F', petroleo: '#00545D', escuro: '#003A41', creme: '#FFF1E0', ouro: '#FFC233', branco: '#FFFFFF' };
export const CL = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const suave = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
export const vai = (f: number, a: number, b: number, e = suave) => e(interpolate(f, [a, b], [0, 1], CL));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mola = (f: number, em: number, d = 17, s = 170) => (f <= em ? 0 : spring({ frame: f - em, fps: FPS, config: { damping: d, stiffness: s, mass: 0.8 } }));

export const espera = delayRender('fontes');
Promise.all([['Baloo', '800', 'baloo-800'], ['Nunito', '900', 'nunito-900'], ['Nunito', '700', 'nunito-700']].map(async ([n, w, a]) => { const t = new FontFace(n, `url(${staticFile(`fonts/${a}.woff2`)})`, { weight: w }); await t.load(); document.fonts.add(t); })).then(() => continueRender(espera));

/* Linha do tempo pela voz ------------------------------------------------------------------------------ */
export type Fala = { nome: string; arquivo: string; segundos: number; texto: string; palavras: (string | number)[][] };
export type C = { ini: number; fim: number; w: (p: string, n?: number) => number };
export const montar = (falas: Fala[]) => {
  let q = 5; const c: Record<string, C> = {}; const l: (Fala & { ini: number })[] = [];
  for (const x of falas) {
    const ini = q; const fim = ini + Math.ceil(x.segundos * FPS);
    c[x.nome] = { ini, fim, w: (p, n = 0) => { const a = x.palavras.filter(([k]) => k === p)[n]; if (!a) throw new Error(`"${p}" não está em ${x.nome}: ${x.palavras.map((y) => y[0])}`); return ini + Math.round((a[1] as number) * FPS); } };
    l.push({ ...x, ini }); q = fim + (x.nome === 'pergunta' ? 20 : 6); // respiro para a resposta aparecer
  }
  return { c, falas: l, total: q + 40 };
};

/* Peças ----------------------------------------------------------------------------------------------------- */
export const Rastro = ({ v }: { v: number }) => (v > 0.4 ? { filter: `blur(${Math.min(14, v)}px)` } : {});
/** Texto que nasce de trás de uma linha, palavra a palavra. "/" quebra a linha; *palavra* recebe a cor de destaque. */
export const Texto: React.FC<{ t: string; em: number | number[]; x?: number; y: number; tam: number; cor: string; forte?: string; fonte?: 'Baloo' | 'Nunito'; passo?: number; lh?: number; sai?: number }> = ({ t, em, x = 80, y, tam, cor, forte = K.ouro, fonte = 'Baloo', passo = 2, lh = 0.98, sai }) => {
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
export const Gigante: React.FC<{ t: string; em: number; y: number; tam: number; cor: string; x?: number; ls?: string; cheio?: boolean }> = ({ t, em, y, tam, cor, x = 540, ls = '-0.075em', cheio }) => {
  const f = useCurrentFrame(); if (f < em) return null; const m = cheio ? 1 : mola(f, em, 15, 130); const r = 1 + Math.max(0, f - em) * 0.0005;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translate(${ls.replace('em', '') as unknown as number * tam / 2}px, ${(1 - m) * 900}px) scale(${r}, ${r * (1 + (1 - Math.min(1, m)) * 0.25)})`, fontFamily: 'Baloo', fontWeight: 800, fontSize: tam, lineHeight: 1, letterSpacing: ls, color: cor, whiteSpace: 'nowrap', ...Rastro({ v: (1 - m) * 16 }) }}>{t}</div>
  );
};
/** Celular enorme, inclinado, que passa da borda. `passos`: tela e quanto dela rola (px da tela de 1170). */
export type Passo = { em: number; tex: string; y0: number; y1?: number; de?: number; ate?: number };
export const Celular: React.FC<{ em: number; passos: Passo[]; topo?: number; sai?: number }> = ({ em, passos, topo = 700 }) => {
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
export const Capi: React.FC<{ pose: string; em: number; h: number; x: number; y: number; vira?: boolean }> = ({ pose, em, h, x, y, vira }) => {
  const f = useCurrentFrame(); if (f < em) return null; const m = mola(f, em, 14, 120); const b = Math.sin((f - em) / 13);
  return <Img src={staticFile(`img/capi_${pose}.png`)} style={{ position: 'absolute', height: h, left: x, top: y, transformOrigin: '50% 100%', transform: `translateY(${(1 - m) * 1000}px) rotate(${b * 0.9}deg) scale(${vira ? -1 : 1}, ${1 + b * 0.006})` }} />;
};

/* Cena: plano de cor. Entra subindo e empurra a anterior, ou espera a câmera atravessar a letra (`corte`). ------- */
export type Cena = { em: number; cor: string; corte?: boolean; mergulho?: [number, number]; no: React.ReactNode };
export const Cenas: React.FC<{ cs: Cena[] }> = ({ cs }) => {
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
export const CONTORNO = (n: number) => [[n, 0], [-n, 0], [0, n], [0, -n]].map(([x, y]) => `drop-shadow(${x}px ${y}px 0 #fff)`).join(' ');
/** Marca: o logo vira adesivo de contorno branco, no alto à direita; ao lado, o concurso. */
export const Marca: React.FC<{ cor: (f: number) => string; ate: number; cortes: number[] }> = ({ cor, ate, cortes }) => {
  const f = useCurrentFrame(); const s = vai(f, ate - 4, ate + 6); if (s === 1) return null;
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top: 116, height: 118, display: 'flex', justifyContent: 'space-between', alignItems: 'center', transform: `translateY(${-s * 300}px)`, opacity: Math.min(1, ...cortes.map((q) => interpolate(f, [q - 9, q - 5, q + 1, q + 7], [1, 0, 0, 1], CL))) }}>
      <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, lineHeight: 1.06, letterSpacing: '-0.01em', color: cor(f) }}>Concurso<br />de Palmital</div>
      <Img src={staticFile('img/logo.png')} style={{ height: 118, filter: CONTORNO(5) }} />
    </div>
  );
};

/* Oferta e fecho ------------------------------------------------------------------------------------------------ */
export const ofertaCenas = (o: C, x: C, comPref: boolean): Cena[] => {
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
export const Fecho: React.FC<{ em: number; entra: number; chamada?: string }> = ({ em, entra, chamada = 'Faça a primeira/lição ainda hoje.' }) => {
  const f = useCurrentFrame(); const m = mola(f, em, 14, 130);
  return (
    <>
      <Img src={staticFile('img/logo.png')} style={{ position: 'absolute', left: 130, width: 820, top: 190, transform: `scale(${mix(0.5, 1, m)}) rotate(${(1 - m) * -8}deg)`, opacity: Math.min(1, m * 3), filter: CONTORNO(8) }} />
      <Texto t={chamada} em={entra} y={780} tam={118} cor={K.creme} />
      <Texto t="fuseaprova.com.br" em={entra + 8} y={1040} tam={104} cor={K.ouro} />
      <Capi pose="boas_vindas" em={em + 3} h={1000} x={300} y={1190} />
    </>
  );
};

/* Vídeo ------------------------------------------------------------------------------------------------------------ */
export type Som = [string, number, number];
export const criar = (l: ReturnType<typeof montar>, cs: Cena[], trilha: string, sons: Som[], aviso: string): React.FC => function Video() {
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
export const LEGAL_DATA = 'Curso independente, sem vínculo com a Prefeitura nem com a banca. Data provável da prova.';

