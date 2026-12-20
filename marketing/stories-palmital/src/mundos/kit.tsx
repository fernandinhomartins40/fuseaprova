// Kit "mundos": vídeos com placas fotográficas 3D (geradas pelo Codex, scripts/placas.py), telas reais do app
// projetadas na tela verde do celular, texto palavra por palavra no tempo da voz e transições próprias de cada mundo.
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React, { useId } from 'react';
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Fala } from '../linhaDoTempo';
import { fonte } from '../tema';
import placas from './placas.json';

export const W = 1080;
export const H = 1920;
const FPS = 30;
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const suave = Easing.bezier(0.45, 0, 0.2, 1);
export const sai = Easing.bezier(0.16, 1, 0.3, 1);

type InfoPlaca = { w: number; h: number; quad: number[][] | null };
export const placa = (nome: string): InfoPlaca => {
  const p = (placas as Record<string, InfoPlaca>)[nome];
  if (!p) throw new Error(`placa sem dados: ${nome} (rode scripts/placas.py)`);
  return p;
};
const sid = () => useId().replace(/[^a-zA-Z0-9]/g, '');

/* Câmera --------------------------------------------------------------------------------------- */
/** Quadro-chave da câmera: escala, deslocamento (px do vídeo), giro e desfoque (rack focus). */
export type Quadro = { f: number; s?: number; x?: number; y?: number; r?: number; blur?: number };
const anima = (frame: number, kf: Quadro[], k: Exclude<keyof Quadro, 'f'>, def: number): number => {
  const pts = kf.filter((q) => q[k] !== undefined);
  if (pts.length === 0) return def;
  if (pts.length === 1) return pts[0][k] as number;
  return interpolate(frame, pts.map((p) => p.f), pts.map((p) => p[k] as number), { ...CLAMP, easing: suave });
};

/** Placa fotográfica em tela cheia com câmera. `foco` é o ponto (px da imagem) para onde a câmera aproxima.
 *  Os filhos ficam no espaço da imagem (px da imagem), presos à câmera. */
export const Placa: React.FC<{ nome: string; cam?: Quadro[]; foco?: [number, number]; filtro?: string; children?: React.ReactNode }> = ({ nome, cam = [], foco, filtro, children }) => {
  const frame = useCurrentFrame();
  const p = placa(nome);
  const k = Math.max(W / p.w, H / p.h);
  const [ox, oy] = foco ?? [p.w / 2, p.h / 2];
  const s = anima(frame, cam, 's', 1);
  const x = anima(frame, cam, 'x', 0);
  const y = anima(frame, cam, 'y', 0);
  const r = anima(frame, cam, 'r', 0);
  const blur = anima(frame, cam, 'blur', 0);
  const f = [blur > 0.05 ? `blur(${blur}px)` : '', filtro ?? ''].join(' ').trim();
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
      <div
        style={{
          position: 'absolute',
          left: (W - p.w * k) / 2,
          top: (H - p.h * k) / 2,
          width: p.w * k,
          height: p.h * k,
          transformOrigin: `${ox * k}px ${oy * k}px`,
          transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`,
          filter: f || undefined,
        }}
      >
        <Img src={staticFile(`img/mundos/${nome}.jpg`)} style={{ width: '100%', height: '100%', display: 'block' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: p.w, height: p.h, transform: `scale(${k})`, transformOrigin: '0 0' }}>{children}</div>
      </div>
    </AbsoluteFill>
  );
};

/* Tela real no celular ------------------------------------------------------------------------- */
const resolve = (A: number[][], b: number[]): number[] => {
  const n = b.length;
  const M = A.map((l, i) => [...l, b[i]]);
  for (let c = 0; c < n; c++) {
    let m = c;
    for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[m][c])) m = i;
    [M[c], M[m]] = [M[m], M[c]];
    for (let i = 0; i < n; i++) {
      if (i === c) continue;
      const t = M[i][c] / M[c][c];
      for (let j = c; j <= n; j++) M[i][j] -= t * M[c][j];
    }
  }
  return M.map((l, i) => l[n] / l[i]);
};
/** matrix3d que leva o retângulo w×h (origem 0 0) para o quadrilátero q (TL, TR, BR, BL). */
export const homografia = (w: number, h: number, q: number[][]): string => {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A: number[][] = [];
  const b: number[] = [];
  src.forEach(([x, y], i) => {
    const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  });
  const [a, bb, c, d, e, f, g, hh] = resolve(A, b);
  return `matrix3d(${a},${d},0,${g},${bb},${e},0,${hh},0,0,1,0,${c},${f},0,1)`;
};

export const SW = 390;
export const SH = 844;
/** Uma tela: print real (public/telas) ou conteúdo próprio; `toque` mostra o dedo tocando (px da tela 390×844). */
export type ItemTela = { src?: string; conteudo?: React.ReactNode; em: number; toque?: [number, number]; zoom?: [number, number, number] };

/** Projeta as telas no celular da placa (tela verde → quad + máscara). Use dentro de <Placa>. */
export const Tela: React.FC<{ nome: string; telas: ItemTela[]; acende?: number; brilho?: number; reflexo?: number }> = ({ nome, telas, acende, brilho = 1, reflexo: forcaReflexo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = placa(nome);
  if (!p.quad) return null;
  const liga = acende === undefined ? 1 : interpolate(frame, [acende, acende + 10], [0, 1], CLAMP);
  const flash = acende === undefined ? 0 : interpolate(frame, [acende, acende + 4, acende + 16], [0, 0.7, 0], CLAMP);
  const reflexo = ((frame % 240) / 240) * 1.6 - 0.3;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: p.w, height: p.h, WebkitMaskImage: `url(${staticFile(`img/mundos/${nome}-tela.png`)})`, WebkitMaskSize: '100% 100%', maskImage: `url(${staticFile(`img/mundos/${nome}-tela.png`)})`, maskSize: '100% 100%' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: SW, height: SH, transformOrigin: '0 0', transform: homografia(SW, SH, p.quad), background: '#06080c', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: liga, filter: `brightness(${brilho})` }}>
          {telas.map((t, i) => {
            if (frame < t.em - 2 && i > 0) return null;
            const prox = telas[i + 1];
            const ent = i === 0 ? 1 : spring({ frame: frame - t.em, fps, config: { damping: 22, stiffness: 120, mass: 0.9 } });
            const saida = prox ? spring({ frame: frame - prox.em, fps, config: { damping: 22, stiffness: 120, mass: 0.9 } }) : 0;
            if (saida > 0.999) return null;
            const z = t.zoom ? interpolate(frame, [t.em + 6, t.em + 40], [1, t.zoom[2]], { ...CLAMP, easing: suave }) : 1;
            return (
              <div key={i} style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - ent) * SW - saida * SW * 0.28}px)`, filter: saida > 0 ? `brightness(${1 - saida * 0.5})` : undefined, boxShadow: '-20px 0 40px rgba(0,0,0,0.45)' }}>
                <div style={{ position: 'absolute', inset: 0, transformOrigin: t.zoom ? `${t.zoom[0]}px ${t.zoom[1]}px` : 'center', transform: `scale(${z})` }}>
                  {t.src ? <Img src={staticFile(t.src)} style={{ width: SW, height: SH, display: 'block' }} /> : t.conteudo}
                </div>
                {t.toque ? <Toque em={(prox?.em ?? t.em + 60) - 16} x={t.toque[0]} y={t.toque[1]} /> : null}
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${reflexo * 100 - 18}%, rgba(255,255,255,0.10) ${reflexo * 100}%, transparent ${reflexo * 100 + 18}%)` }} />
        <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash }} />
      </div>
      {forcaReflexo ? (
        // reflexo da tela acesa no chão espelhado: o quad espelhado pela borda de baixo
        <div style={{ position: 'absolute', left: 0, top: 0, width: SW, height: SH, transformOrigin: '0 0', transform: homografia(SW, SH, [p.quad[3], p.quad[2], [2 * p.quad[2][0] - p.quad[1][0], 2 * p.quad[2][1] - p.quad[1][1]], [2 * p.quad[3][0] - p.quad[0][0], 2 * p.quad[3][1] - p.quad[0][1]]]), background: 'linear-gradient(180deg, rgba(235,245,255,0.75) 0%, rgba(235,245,255,0.15) 35%, transparent 70%)', opacity: forcaReflexo * liga }} />
      ) : null}
    </div>
  );
};

const Toque: React.FC<{ em: number; x: number; y: number }> = ({ em, x, y }) => {
  const frame = useCurrentFrame();
  const t = frame - em;
  if (t < 0 || t > 18) return null;
  const a = interpolate(t, [0, 4, 18], [0, 0.55, 0], CLAMP);
  const s = interpolate(t, [0, 18], [0.6, 1.8], { ...CLAMP, easing: sai });
  return <div style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: 'rgba(255,255,255,0.9)', opacity: a, transform: `scale(${s})`, boxShadow: '0 0 30px rgba(255,255,255,0.8)' }} />;
};

/* Acabamento ----------------------------------------------------------------------------------- */
/** Grão de filme animado (tira a cara de digital). */
export const Grao: React.FC<{ forca?: number }> = ({ forca = 0.16 }) => {
  const frame = useCurrentFrame();
  const id = `grao${sid()}`;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: forca }}>
      <svg width={W} height={H}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 97} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W} height={H} filter={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vinheta: React.FC<{ forca?: number; cor?: string }> = ({ forca = 0.55, cor = '0,0,0' }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', background: `radial-gradient(ellipse 75% 60% at 50% 48%, transparent 45%, rgba(${cor},${forca}) 100%)` }} />
);

/** Degradê para o texto ler bem sobre a foto (topo ou base). */
export const Sombra: React.FC<{ de?: 'topo' | 'base'; altura?: number; cor?: string; forca?: number }> = ({ de = 'topo', altura = 900, cor = '0,0,0', forca = 0.7 }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, [de === 'topo' ? 'top' : 'bottom']: 0, height: altura, background: `linear-gradient(${de === 'topo' ? '180deg' : '0deg'}, rgba(${cor},${forca}) 0%, rgba(${cor},${forca * 0.55}) 45%, transparent 100%)`, pointerEvents: 'none' }} />
);

/** Poeira de luz flutuando (volumétrico). */
export const Poeira: React.FC<{ n?: number; cor?: string; semente?: string; area?: [number, number, number, number]; tamanho?: number }> = ({ n = 40, cor = '255,214,150', semente = 'p', area = [0, 0, W, H], tamanho = 7 }) => {
  const frame = useCurrentFrame();
  const [ax, ay, aw, ah] = area;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      {Array.from({ length: n }, (_, i) => {
        const r = (k: string) => random(`${semente}${i}${k}`);
        const vel = 0.25 + r('v') * 0.9;
        const x = ax + ((r('x') * aw + Math.sin(frame / (40 + r('w') * 50) + i) * 30) % aw);
        const y = ay + ((((r('y') * ah - frame * vel) % ah) + ah) % ah);
        const prof = r('z');
        const s = tamanho * (0.4 + prof * 1.4);
        const a = (0.25 + 0.75 * Math.abs(Math.sin(frame / (18 + r('t') * 30) + i))) * (0.35 + prof * 0.65);
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: `rgba(${cor},${a})`, boxShadow: `0 0 ${s * 2.5}px rgba(${cor},${a})`, filter: prof < 0.3 ? 'blur(2px)' : undefined }} />;
      })}
    </AbsoluteFill>
  );
};

/** Clarão de lente que respira (sol, porta de luz). */
export const Clarao: React.FC<{ x: number; y: number; cor?: string; raio?: number; forca?: number }> = ({ x, y, cor = '255,190,110', raio = 520, forca = 0.6 }) => {
  const frame = useCurrentFrame();
  const a = forca * (0.85 + 0.15 * Math.sin(frame / 14));
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <div style={{ position: 'absolute', left: x - raio, top: y - raio, width: raio * 2, height: raio * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(${cor},${a}) 0%, rgba(${cor},${a * 0.35}) 30%, transparent 70%)` }} />
      <div style={{ position: 'absolute', left: 0, top: y - 3, width: W, height: 6, background: `linear-gradient(90deg, transparent, rgba(${cor},${a * 0.45}) ${(x / W) * 100}%, transparent)`, filter: 'blur(3px)' }} />
    </AbsoluteFill>
  );
};

/* Texto no tempo da voz ------------------------------------------------------------------------ */
export const chave = (p: string) =>
  p.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

/** Quadro (na cena) em que a palavra `k` é dita na fala, procurando a partir da ocorrência `apos`. */
export const quando = (fala: Fala, k: string, apos = 0): number => {
  const ps = fala.palavras ?? [];
  const alvo = chave(k.split(' ')[0]);
  let n = 0;
  for (const [w, s] of ps) {
    if (w === alvo) {
      if (n === apos) return fala.ini + Math.round(s * FPS);
      n += 1;
    }
  }
  throw new Error(`palavra "${k}" não encontrada na fala ${fala.arquivo}`);
};

/** Palavra na tela: `k` é a palavra falada que a dispara (padrão: a própria). `d` = destaque. */
export type Pal = string | { t: string; k?: string; d?: boolean; em?: number };
export type EstiloFrase = {
  tamanho: number;
  cor: string;
  corD: string;
  peso?: number;
  familia?: string;
  alinha?: 'left' | 'center' | 'right';
  entrada?: 'mascara' | 'foco' | 'corte';
  brilho?: boolean;
  caixa?: 'alta' | 'normal';
  entrelinha?: number;
  sombra?: string;
};

/** Frase em linhas; cada palavra entra quando é dita (split text) com a entrada do mundo. */
export const Frase: React.FC<{ fala: Fala; linhas: Pal[][]; estilo: EstiloFrase; x: number; y: number; largura?: number; sai?: number }> = ({ fala, linhas, estilo, x, y, largura = W - 2 * x, sai: fimEm }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // busca em sequência: cada palavra é procurada depois da anterior (evita pegar um "e" que veio antes)
  const ps = fala.palavras ?? [];
  let cursor = 0;
  let ultimo = fala.ini;
  const tempos = linhas.map((l) =>
    l.map((p) => {
      const o = typeof p === 'string' ? { t: p } : p;
      if (o.em !== undefined) return (ultimo = o.em);
      const k = chave((o.k ?? o.t).split(' ')[0]);
      const i = ps.findIndex(([w], j) => j >= cursor && w === k);
      if (i >= 0) {
        cursor = i + 1;
        ultimo = fala.ini + Math.round(ps[i][1] * FPS);
      } else ultimo += 3;
      return ultimo;
    }),
  );
  const saida = fimEm === undefined ? 0 : interpolate(frame, [fimEm, fimEm + 10], [0, 1], { ...CLAMP, easing: suave });
  const { tamanho, cor, corD, peso = 800, familia = fonte.display, alinha = 'left', entrada = 'mascara', brilho = true, caixa = 'normal', entrelinha = 1.02, sombra } = estilo;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: largura, textAlign: alinha, opacity: 1 - saida, filter: saida > 0 ? `blur(${saida * 14}px)` : undefined, transform: `translateY(${-saida * 40}px)` }}>
      {linhas.map((l, li) => (
        <div key={li} style={{ lineHeight: entrelinha, whiteSpace: 'nowrap' }}>
          {l.map((p, pi) => {
            const o = typeof p === 'string' ? { t: p } : p;
            const t0 = tempos[li][pi] - 3;
            const m = spring({ frame: frame - t0, fps, config: { damping: 18, stiffness: 140, mass: 0.8 } });
            const c = o.d ? corD : cor;
            const glow = o.d && brilho ? `0 0 ${tamanho * 0.45}px ${corD}88, 0 0 ${tamanho * 0.12}px ${corD}aa` : '';
            const base: React.CSSProperties = { fontFamily: familia, fontWeight: peso, fontSize: tamanho, color: c, letterSpacing: caixa === 'alta' ? '0.01em' : '-0.015em', textTransform: caixa === 'alta' ? 'uppercase' : 'none', textShadow: [glow, sombra].filter(Boolean).join(', ') || undefined, display: 'inline-block' };
            let palavra: React.ReactNode;
            if (entrada === 'mascara') {
              palavra = (
                <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: tamanho * 0.12, marginBottom: -tamanho * 0.12 }}>
                  <span style={{ ...base, transform: `translateY(${(1 - m) * 110}%) rotate(${(1 - m) * 6}deg)`, transformOrigin: 'left bottom' }}>{o.t}</span>
                </span>
              );
            } else if (entrada === 'foco') {
              palavra = <span style={{ ...base, opacity: Math.min(1, m * 1.4), filter: `blur(${(1 - m) * 16}px)`, transform: `scale(${1.25 - 0.25 * m})` }}>{o.t}</span>;
            } else {
              const tt = frame - t0;
              const ligado = tt >= 0;
              const jit = tt >= 0 && tt < 6 ? (random(`${o.t}${tt}`) - 0.5) * 26 : 0;
              const rgb = tt >= 0 && tt < 8 ? `${(8 - tt) * 1.5}px 0 0 rgba(255,40,40,0.8), ${-(8 - tt) * 1.5}px 0 0 rgba(40,220,255,0.8)` : '';
              palavra = <span style={{ ...base, opacity: ligado ? 1 : 0, transform: `translateX(${jit}px)`, textShadow: [base.textShadow, rgb].filter(Boolean).join(', ') || undefined }}>{o.t}</span>;
            }
            return (
              <React.Fragment key={pi}>
                {palavra}
                {pi < l.length - 1 ? <span style={{ fontSize: tamanho, fontFamily: familia }}>{' '}</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Cartão de vidro fosco que entra com mola. */
export const Vidro: React.FC<{ em: number; x: number; y: number; largura: number; children: React.ReactNode; tom?: string; borda?: string; raio?: number; pad?: string; de?: 'baixo' | 'esquerda' | 'direita'; sai?: number }> = ({ em, x, y, largura, children, tom = 'rgba(255,255,255,0.14)', borda = 'rgba(255,255,255,0.38)', raio = 34, pad = '30px 38px', de = 'baixo', sai: fimEm }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 17, stiffness: 120, mass: 0.9 } });
  const s = fimEm === undefined ? 0 : interpolate(frame, [fimEm, fimEm + 10], [0, 1], CLAMP);
  const dx = de === 'esquerda' ? -(1 - m) * 260 : de === 'direita' ? (1 - m) * 260 : 0;
  const dy = de === 'baixo' ? (1 - m) * 120 : 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: largura, padding: pad, borderRadius: raio, background: tom, border: `2px solid ${borda}`, backdropFilter: 'blur(26px) saturate(1.4)', WebkitBackdropFilter: 'blur(26px) saturate(1.4)', boxShadow: '0 30px 80px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.45)', opacity: Math.min(1, m * 1.6) * (1 - s), transform: `translate(${dx}px, ${dy - s * 30}px)`, filter: m < 0.9 ? `blur(${(1 - m) * 10}px)` : undefined, boxSizing: 'border-box' }}>
      {children}
    </div>
  );
};

/** Aviso legal discreto no rodapé. */
export const Aviso: React.FC<{ cor?: string }> = ({ cor = 'rgba(255,255,255,0.62)' }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 46, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 700, fontSize: 21, color: cor, letterSpacing: '0.01em' }}>Fuse Aprova não tem vínculo com a FAU-Unicentro nem com a Prefeitura de Palmital.</div>
);

/* Transições de cada mundo --------------------------------------------------------------------- */
type SemProps = Record<string, never>;
type PT = TransitionPresentationComponentProps<SemProps>;

/** Mundo quente: a cena estoura em luz âmbar desfocada e a próxima entra do desfoque (rack focus). */
const LuzQuente: React.FC<PT> = ({ children, presentationDirection, presentationProgress: p }) => {
  const ent = presentationDirection === 'entering';
  if (!ent)
    return <AbsoluteFill style={{ filter: `blur(${p * 22}px) brightness(${1 + p * 0.9}) saturate(${1 + p * 0.3})`, transform: `scale(${1 + p * 0.05})` }}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: interpolate(p, [0.3, 0.9], [0, 1], CLAMP), filter: `blur(${(1 - p) * 22}px) brightness(${1 + (1 - p) * 0.9})`, transform: `scale(${1.07 - 0.07 * p})` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: Math.sin(p * Math.PI) * 0.95, background: 'radial-gradient(ellipse 80% 55% at 70% 40%, rgba(255,196,120,1) 0%, rgba(255,120,40,0.7) 35%, transparent 75%), radial-gradient(ellipse 60% 40% at 20% 75%, rgba(255,90,30,0.7) 0%, transparent 70%)' }} />
    </AbsoluteFill>
  );
};
export const luzQuente = (): TransitionPresentation<SemProps> => ({ component: LuzQuente, props: {} });

/** Estúdio: a câmera atravessa a cena (zoom com desfoque) e a próxima chega de trás. */
const Atravessa: React.FC<PT> = ({ children, presentationDirection, presentationProgress: p }) => {
  const e = suave(p);
  if (presentationDirection === 'exiting')
    return <AbsoluteFill style={{ transform: `scale(${1 + e * 0.9})`, filter: `blur(${e * 26}px)`, opacity: 1 - interpolate(e, [0.45, 1], [0, 1], CLAMP) }}>{children}</AbsoluteFill>;
  return <AbsoluteFill style={{ transform: `scale(${0.82 + e * 0.18})`, filter: `blur(${(1 - e) * 18}px)`, opacity: interpolate(e, [0, 0.5], [0, 1], CLAMP) }}>{children}</AbsoluteFill>;
};
export const atravessa = (): TransitionPresentation<SemProps> => ({ component: Atravessa, props: {} });

/** Estúdio: chicote lateral com rastro de movimento (motion blur horizontal). */
const Chicote: React.FC<PT> = ({ children, presentationDirection, presentationProgress: p }) => {
  const id = `mb${sid()}`;
  const e = Easing.bezier(0.7, 0, 0.3, 1)(p);
  const borrao = Math.sin(p * Math.PI) * 60;
  const x = presentationDirection === 'exiting' ? -e * W : (1 - e) * W;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, filter: `url(#${id})` }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter id={id} x="-20%" y="0" width="140%" height="100%">
          <feGaussianBlur stdDeviation={`${borrao} 0`} />
        </filter>
      </svg>
      {children}
    </AbsoluteFill>
  );
};
export const chicote = (): TransitionPresentation<SemProps> => ({ component: Chicote, props: {} });

/** Continua: corte invisível entre cenas que mostram o mesmo quadro (só a cena nova aparece). */
// o wrapper envolve a cena inteira (progresso 0 antes da transição): só some quando a transição começa
const Continua: React.FC<PT> = ({ children, presentationDirection, presentationProgress: p }) => <AbsoluteFill style={{ opacity: presentationDirection === 'exiting' && p > 0 ? 0 : 1 }}>{children}</AbsoluteFill>;
export const continua = (): TransitionPresentation<SemProps> => ({ component: Continua, props: {} });

/** Urgência: falha de sinal — separação RGB, tremida, faixas e clarão vermelho no corte. */
const Glitch: React.FC<PT> = ({ children, presentationDirection, presentationProgress: p }) => {
  const id = `gl${sid()}`;
  const ent = presentationDirection === 'entering';
  const k = ent ? 1 - p : p; // força do glitch: máxima no corte
  const visivel = ent ? p >= 0.5 : p < 0.5;
  const q = Math.floor(p * 12);
  const dx = k * 38;
  const jit = (random(`gj${q}${ent}`) - 0.5) * k * 90;
  const faixas = Array.from({ length: 5 }, (_, i) => ({ y: random(`gy${q}${i}`) * H, h: 20 + random(`gh${q}${i}`) * 120, x: (random(`gx${q}${i}`) - 0.5) * 200 * k }));
  return (
    <AbsoluteFill style={{ opacity: visivel ? 1 : 0 }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter id={id} x="-5%" y="0" width="110%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
          <feOffset in="r" dx={dx} result="r2" />
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="gb" />
          <feOffset in="gb" dx={-dx} result="gb2" />
          <feBlend in="r2" in2="gb2" mode="screen" />
        </filter>
      </svg>
      <AbsoluteFill style={{ filter: k > 0.02 ? `url(#${id}) contrast(${1 + k * 0.6})` : undefined, transform: `translateX(${jit}px) skewX(${k * 6 * (random(`gs${q}`) - 0.5)}deg)` }}>{children}</AbsoluteFill>
      {faixas.map((f, i) => (
        <div key={i} style={{ position: 'absolute', left: f.x, top: f.y, width: W, height: f.h, background: i % 2 ? 'rgba(255,60,30,0.55)' : 'rgba(255,255,255,0.35)', mixBlendMode: 'screen', opacity: k > 0.15 ? 1 : 0 }} />
      ))}
      {ent ? <AbsoluteFill style={{ background: '#ff3b1f', mixBlendMode: 'screen', opacity: interpolate(p, [0.45, 0.5, 0.7], [0, 0.85, 0], CLAMP) }} /> : null}
    </AbsoluteFill>
  );
};
export const glitch = (): TransitionPresentation<SemProps> => ({ component: Glitch, props: {} });
