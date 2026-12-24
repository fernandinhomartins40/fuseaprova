// Trenzinho de Natal (Prefeitura de Palmital), stories 1080×1920. Peças do Codex a partir da arte oficial; nenhuma marca comercial.
import React from 'react';
import { AbsoluteFill, Composition, Html5Audio, Img, interpolate, random, registerRoot, Sequence, spring, staticFile, useCurrentFrame } from 'remotion';
import dados from './falas.json';
const FPS = 30; const CL = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
type F = { nome: string; segundos: number; palavras: [string, number][] };
let q0 = 9; const T: Record<string, { ini: number; fim: number; w: (p: string, n?: number) => number }> = {};
for (const x of dados as unknown as F[]) { const ini = q0; T[x.nome] = { ini, fim: ini + Math.round(x.segundos * FPS), w: (p, n = 0) => { const a = x.palavras.filter(([k]) => k === p)[n]; if (!a) throw new Error(`${p} fora de ${x.nome}`); return ini + Math.round(a[1] * FPS); } }; q0 = T[x.nome].fim + 7; }
const TOTAL = q0 + 34;
const { abre: A, gratis: G, horas: H, praca: P, fecho: X, assina: S } = T;
const suave = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const vai = (f: number, a: number, b: number, e = suave) => e(interpolate(f, [a, b], [0, 1], CL));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const pula = (f: number, em: number, d = 10, s = 150) => (f <= em ? 0 : spring({ frame: f - em, fps: FPS, config: { damping: d, stiffness: s, mass: 0.8 } }));
const img = (n: string) => staticFile(`img/${n}.png`);

/** Peça centrada em (x, y), largura w. Entra com mola, balança, sai para `fora`. */
const Peca: React.FC<{ n: string; x: number; y: number; w: number; em: number; sai?: number; de?: [number, number]; fora?: [number, number]; giro?: number; balanco?: number; origem?: string; duro?: number }> = ({ n, x, y, w, em, sai = 99999, de = [0, 0], fora = [0, -1500], giro = 0, balanco = 1.2, origem = '50% 50%', duro = 10 }) => {
  const f = useCurrentFrame(); if (f < em || f > sai + 12) return null;
  const m = pula(f, em, duro); const s = vai(f, sai, sai + 11, (k) => k ** 2.4); const zoom = de[0] || de[1] ? 1 : m;
  const v = Math.abs(1 - m) * (de[0] || de[1] ? 14 : 0) + s * 10;
  return <Img src={img(n)} style={{ position: 'absolute', left: x - w * 0.54, top: y, width: w * 1.08, transformOrigin: origem, transform: `translateY(-50%) translate(${(1 - m) * de[0] + s * fora[0]}px, ${(1 - m) * de[1] + s * fora[1]}px) rotate(${(1 - m) * giro + Math.sin((f - em) / 9) * balanco}deg) scale(${zoom * (1 + 0.012 * Math.sin((f - em) / 6))})`, filter: v > 1 ? `blur(${Math.min(9, v)}px)` : undefined }} />;
};
/** Praça: dia vira noite na frase do horário da noite; câmera sempre em movimento. */
const noite = (f: number) => vai(f, H.w('tres') - 16, H.w('tres') + 4);
const Praca: React.FC = () => {
  const f = useCurrentFrame(); const z = 1.1 + 0.05 * Math.sin(f / 70) + 0.34 * vai(f, P.ini - 8, P.fim) * (1 - vai(f, X.ini - 10, X.ini + 6)); const x = Math.sin(f / 48) * 22; const n = noite(f);
  const s: React.CSSProperties = { position: 'absolute', width: 1080, height: 1920, objectFit: 'cover', transform: `translateX(${x}px) scale(${z})`, transformOrigin: '62% 58%' };
  return <><Img src={img('praca_dia')} style={s} />{n > 0 && <Img src={img('praca_noite')} style={{ ...s, opacity: n }} />}</>;
};
const Neve: React.FC<{ frente?: boolean }> = ({ frente }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: frente ? 16 : 46 }, (_, i) => { const r = (k: string) => random(`${k}${i}${frente}`); const t = frente ? 16 + r('t') * 20 : 6 + r('t') * 9; const y = (r('y') * 2000 + f * (frente ? 9 + r('v') * 5 : 3.5 + r('v') * 3)) % 2000 - 40; return <div key={i} style={{ position: 'absolute', left: r('x') * 1080 + Math.sin(f / 20 + i) * 26, top: y, width: t, height: t, borderRadius: t, background: frente ? 'radial-gradient(circle, #fff 10%, rgba(255,255,255,0) 70%)' : '#fff', opacity: frente ? 0.75 : 0.85 }} />; })}</>;
};
const CORES = ['#FFD23F', '#FF3B3B', '#35C6FF', '#4BE36A', '#FFFFFF', '#FF7BD5'];
/** Confete e estrelas saindo de um ponto. */
const Festa: React.FC<{ em: number; x: number; y: number; n?: number; forca?: number }> = ({ em, x, y, n = 54, forca = 1 }) => {
  const f = useCurrentFrame(); const t = f - em; if (t < 0 || t > 62) return null;
  return <>{Array.from({ length: n }, (_, i) => { const r = (k: string) => random(`c${em}${k}${i}`); const a = r('a') * Math.PI * 2; const v = (14 + r('v') * 30) * forca; const at = (1 - Math.exp(-t * 0.09)) / 0.09; return <div key={i} style={{ position: 'absolute', left: x + Math.cos(a) * v * at, top: y + Math.sin(a) * v * at - 160 * (1 - Math.exp(-t / 6)) + 0.42 * t * t, width: 14 + r('w') * 16, height: 12 + r('h') * 20, borderRadius: i % 3 ? 5 : 30, background: CORES[i % 6], opacity: interpolate(t, [44, 62], [1, 0], CL), transform: `rotate(${t * (r('g') * 30 - 15)}deg) scaleX(${Math.cos(t * 0.3 + i)})` }} />; })}</>;
};
const Raios: React.FC<{ em: number; ate: number; y: number; forca?: number }> = ({ em, ate, y, forca = 1 }) => {
  const f = useCurrentFrame(); if (f < em || f > ate + 10) return null; const o = Math.min(1, pula(f, em, 14)) * (1 - vai(f, ate, ate + 10));
  return <Img src={img('raios')} style={{ position: 'absolute', left: -660, top: y - 1200, width: 2400, height: 2400, maxWidth: 'none', opacity: o * forca, transform: `rotate(${f * 0.6}deg) scale(${0.6 + 0.4 * o})` }} />;
};
/** Fumacinha da chaminé / poeira de neve do trem. */
const Fumaca: React.FC<{ em: number; ate: number; pos: (f: number) => [number, number]; tam?: number }> = ({ em, ate, pos, tam = 1 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: 26 }, (_, i) => { const n = em + i * 5; const t = f - n; if (n > ate || t < 0 || t > 34) return null; const [x, y] = pos(n); return <div key={i} style={{ position: 'absolute', left: x - 50 - t * 3, top: y - 50 - t * 7, width: 100, height: 100, borderRadius: 100, background: 'radial-gradient(circle at 40% 35%, #fff, rgba(255,255,255,.55) 55%, rgba(255,255,255,0) 72%)', transform: `scale(${(0.3 + t * 0.055) * tam})`, opacity: 0.85 * (1 - t / 34) }} />; })}</>;
};
/** Trenzinho de frente: vem do fundo da rua, freia, treme como motor ligado e passa por cima da câmera. */
const TremFrente: React.FC<{ em: number; sai?: number; x1: number; y1: number; w1: number; dur?: number; meio?: boolean }> = ({ em, sai = 99999, x1, y1, w1, dur = 26, meio }) => {
  const f = useCurrentFrame(); if (f < em || f > sai + 14) return null;
  const t = meio ? mix(0.55, 1, vai(f, em, em + dur, (k) => 1 - (1 - k) ** 3)) : vai(f, em, em + dur, (k) => 1 - (1 - k) ** 3); const s = vai(f, sai, sai + 13, (k) => k ** 2);
  const w = mix(150, w1, t ** 1.5) * (0.86 + 0.14 * vai(f, em + 6, em + 130, (k) => k)) * (1 + s * 1.6); const x = mix(330, x1, t) + s * 1250; const y = mix(1010, y1, t) + s * 420; const freio = Math.sin(Math.max(0, f - em - dur) / 2.6) * Math.exp(-Math.max(0, f - em - dur) / 9);
  return <>
    <div style={{ position: 'absolute', left: x - w * 0.42, top: y + w * 0.255, width: w * 0.9, height: w * 0.13, borderRadius: '50%', background: 'rgba(4,8,40,.55)', filter: `blur(${w * 0.025}px)` }} />
    <Img src={img('trem_frente')} style={{ position: 'absolute', left: x - w / 2, top: y, width: w, transform: `translateY(-50%) translateY(${Math.sin(f * 1.5) * 3}px) rotate(${freio * 1.6 + Math.sin(f / 5) * 0.5}deg)`, transformOrigin: '50% 90%', filter: `brightness(${1.02 + 0.1 * Math.max(0, Math.sin(f / 3.2))}) ${s > 0 ? `blur(${s * 8}px)` : ''}` }} />
  </>;
};
/** Trem de lado que cruza a tela inteira e leva a cena embora. */
const Cruza: React.FC<{ em: number; dur: number; y: number; w: number }> = ({ em, dur, y, w }) => {
  const f = useCurrentFrame(); if (f < em || f > em + dur) return null; const t = (f - em) / dur; const x = mix(-w - 60, 1140, t);
  return <><Img src={img('trem_lado')} style={{ position: 'absolute', left: x, top: y, width: w, transform: `translateY(${-50 + Math.sin(f * 1.3) * 0.7}%) rotate(${Math.sin(f / 2) * 0.35}deg)` }} /></>;
};
const Brilhos: React.FC = () => { const f = useCurrentFrame(); return <>{Array.from({ length: 14 }, (_, i) => { const p = (f + random(`p${i}`) * 50) % 50; const o = Math.sin((p / 50) * Math.PI) ** 3; const t = 40 + random(`t${i}`) * 70; return <svg key={i} viewBox="-10 -10 20 20" style={{ position: 'absolute', left: random(`x${i}`) * 1040, top: 120 + random(`y${i}`) * 1300, width: t, height: t, opacity: o, transform: `scale(${o}) rotate(${p}deg)` }}><path d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#FFF6C9" /></svg>; })}</>; };
const Pisca: React.FC = () => { const f = useCurrentFrame(); return <>{Array.from({ length: 13 }, (_, i) => { const on = (Math.floor(f / 7) + i) % 3 === 0 ? 1 : 0.35; const c = CORES[i % 6]; return <div key={i} style={{ position: 'absolute', left: 10 + i * 87, top: 1886 + Math.sin(i * 1.1) * 12, width: 24, height: 32, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: c, opacity: 0.4 + on * 0.6, boxShadow: `0 0 ${on * 34}px ${on * 10}px ${c}` }} />; })}</>; };

/** Assinatura: logos oficiais, sem nenhuma alteração, sobre cartão branco. */
const Assina: React.FC = () => {
  const f = useCurrentFrame(); const em = S.ini - 8; if (f < em) return null; const m = pula(f, em, 13); const c = (q: number) => { const k = pula(f, q, 11); return { transform: `scale(${k})`, opacity: Math.min(1, k * 2) }; };
  return <div style={{ position: 'absolute', left: 60, top: 1545, width: 960, height: 262, borderRadius: 46, background: '#fff', border: '9px solid #F2B632', boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(3,10,50,.55)', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', transform: `translateY(${(1 - m) * 620}px)` }}>
    <Img src={img('logo_cultura')} style={{ width: 372, ...c(S.ini - 11) }} /><div style={{ width: 4, height: 150, borderRadius: 4, background: '#E3E3EA' }} /><Img src={img('logo_pref')} style={{ width: 470, ...c(S.ini - 7) }} />
  </div>;
};
const wa = G.ini - 16; const wh = H.ini - 16; const xh = H.w('tres') - 13;
const Video: React.FC = () => {
  const f = useCurrentFrame(); const baque = [A.w('hoje'), H.w('onze') - 6, xh + 6].reduce((s, e) => s + (f >= e && f < e + 9 ? Math.sin((f - e) * 2.4) * (9 - (f - e)) * 1.4 : 0), 0);
  const vol = (q: number) => { let d = 9; for (const t of Object.values(T)) d = Math.min(d, q < t.ini ? t.ini - q : q > t.fim ? q - t.fim : 0); return interpolate(d, [0, 9], [0.2, 0.5], CL) * interpolate(q, [TOTAL - 24, TOTAL - 2], [1, 0], CL); };
  const sons: [string, number, number][] = [['apito', 0, 0.45], ['trem', 4, 0.4], ['guizo', 6, 0.4], ['baque', A.w('hoje') - 3, 0.6], ['brilho', A.w('hoje') - 2, 0.4], ['trem', wa, 0.6], ['piui', wa + 4, 0.35], ['brilho', G.w('gratuito') - 6, 0.4], ['guizo', G.w('luz'), 0.4], ['trem', wh, 0.6], ['baque', H.w('onze') - 8, 0.6], ['guizo', H.w('onze') - 6, 0.4], ['brilho', xh - 4, 0.45], ['baque', xh + 5, 0.6], ['guizo', P.ini, 0.4], ['brilho', P.w('central') - 6, 0.35], ['apito', X.ini - 14, 0.4], ['trem', X.ini - 14, 0.4], ['brilho', X.w('feliz') - 5, 0.5], ['guizo', X.w('feliz'), 0.5], ['guizo', S.ini - 8, 0.45], ['brilho', S.w('secretaria') - 8, 0.3], ['piui', S.fim + 3, 0.4]];
  return (
    <AbsoluteFill style={{ background: '#0A1B6B', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${baque}px, ${baque * 0.7}px)` }}>
        <Praca />
        <Neve />
        <Brilhos />
        {/* confete atrás das peças */}
        <Festa em={A.w('hoje') - 2} x={540} y={860} /><Festa em={G.w('gratuito') - 2} x={540} y={620} n={70} forca={1.3} /><Festa em={G.w('alegria') - 6} x={540} y={900} n={60} /><Festa em={H.w('onze') - 4} x={540} y={620} n={34} /><Festa em={xh + 8} x={540} y={1010} n={40} /><Festa em={P.w('central') - 4} x={540} y={740} n={50} /><Festa em={X.w('feliz') - 3} x={540} y={620} n={80} forca={1.2} /><Festa em={X.w('palmital')} x={250} y={900} n={50} /><Festa em={X.w('palmital') + 8} x={830} y={900} n={50} />
        {/* 1 · abre */}
        <Raios em={0} ate={wa + 4} y={560} />
        <TremFrente em={-6} meio x1={560} y1={1330} w1={1010} sai={wa - 2} />
        <Fumaca em={2} ate={wa - 4} pos={() => [760, 985]} />
        <Peca n="titulo" x={540} y={545} w={960} em={-9} sai={wa + 4} de={[0, -900]} duro={11} />
        <Peca n="hoje" x={540} y={880} w={760} em={A.w('hoje') - 6} sai={wa + 4} giro={-20} balanco={2.6} duro={8} />
        
        {/* 2 · grátis */}
        <Raios em={wa + 14} ate={wh + 4} y={760} />
        <Peca n="maquinista" x={560} y={1290} w={820} em={wa + 13} sai={wh + 3} de={[0, 1300]} fora={[1400, 0]} balanco={2.2} origem="50% 100%" />
        <Peca n="faixa" x={540} y={620} w={1040} em={G.w('passeio') - 5} sai={wh + 4} giro={8} balanco={1.6} duro={9} />
        
        {/* 3 · horários: a tarde vira noite */}
        <Peca n="placa_manha" x={540} y={600} w={940} em={H.w('onze') - 14} sai={P.ini - 14} de={[0, -1100]} balanco={1.6} origem="50% -40%" duro={9} />
        <Peca n="placa_noite" x={540} y={1010} w={940} em={xh} sai={P.ini - 12} de={[0, -1500]} balanco={-1.6} origem="50% -60%" duro={9} />
        
        <Cruza em={H.w('passeio')} dur={P.ini - H.w('passeio') + 26} y={1510} w={1500} />
        {/* 4 · praça */}
        <Raios em={P.ini - 4} ate={X.ini - 8} y={720} forca={0.6} />
        <Peca n="praca" x={540} y={740} w={910} em={P.ini - 6} sai={X.ini - 12} giro={-6} balanco={1.4} duro={9} />
        <Peca n="noel" x={610} y={1480} w={900} em={P.ini + 6} sai={X.ini - 13} de={[1100, 0]} fora={[1300, 0]} balanco={1.8} origem="50% 100%" />
        
        {/* 5 · fecho */}
        <Raios em={X.ini - 6} ate={9999} y={620} />
        <TremFrente em={X.ini - 13} x1={545} y1={1180} w1={940} dur={22} />
        <Fumaca em={X.ini} ate={TOTAL} pos={() => [735, 860]} />
        <Peca n="titulo" x={540} y={500} w={820} em={X.ini - 6} sai={X.w('feliz') - 14} de={[0, -900]} />
        <Peca n="feliz" x={540} y={510} w={840} em={X.w('feliz') - 7} giro={-10} balanco={1.6} duro={8} />
        
        <Peca n="placa_manha" x={290} y={1705} w={450} em={X.ini + 8} sai={S.ini - 12} de={[-700, 0]} fora={[-900, 0]} balanco={1} /><Peca n="placa_noite" x={790} y={1705} w={450} em={X.ini + 13} sai={S.ini - 12} de={[700, 0]} fora={[900, 0]} balanco={-1} />
        <Assina />
        {/* trem que cruza na frente e troca a cena */}
        <Cruza em={wa} dur={26} y={960} w={3300} /><Cruza em={wh} dur={26} y={960} w={3300} />
        <Img src={img('guirlanda')} style={{ position: 'absolute', left: -40, top: -30, width: 1160, transformOrigin: '50% 0', transform: `rotate(${Math.sin(f / 16) * 0.7}deg) scaleY(${1 + Math.sin(f / 11) * 0.01})`, filter: `brightness(${1 + 0.12 * Math.sin(f / 5)})` }} />
        <Neve frente /><Pisca />
      </AbsoluteFill>
      {Object.entries(T).map(([n, t]) => <Sequence key={n} from={t.ini} layout="none"><Html5Audio src={staticFile(`audio/${n}.wav`)} /></Sequence>)}
      {sons.map(([n, em, v], i) => <Sequence key={i} from={Math.max(0, em)} layout="none"><Html5Audio src={staticFile(`audio/sfx/${n}.wav`)} volume={v} /></Sequence>)}
      <Html5Audio src={staticFile('audio/trilha.wav')} volume={vol} />
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="trem" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={TOTAL} />);
