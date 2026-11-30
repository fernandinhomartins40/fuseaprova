import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import { Aviso, Em, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { cores } from '../contagem';
import { Cabeca, em, FechoPalmital } from '../campanha/Cabeca';
import { CelularApp } from '../campanha/CelularApp';
import { cor, fonte } from '../tema';
import { Cartao } from '../v7/cenas';
import { FundoVivo } from '../vivo';
import * as OSM from './palmital';

// V50 · "A rota até a prova" — a câmera desce sobre o mapa real de Palmital e o alfinete cai na Praça Matriz; a estrada passa pelos pórticos
// (inscrição até 27/12, estudo diário, prova 21/02); o celular vira o GPS; a maquininha soma 6x de R$ 32,83.
// Voz Raquel. Paleta: verde de mapa com dourado.

const OURO = '#FFC233';

/** Fundo: verde profundo com uma luz dourada que passeia devagar e vinheta nas bordas. */
const Mapa: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0B3A2C 0%, #0E5A44 55%, #06261C 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 540 + Math.cos(frame / 60) * 220 - 650, top: 700 + Math.sin(frame / 50) * 100, width: 1300, height: 1300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,194,51,0.22), transparent 60%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.4) 100%)' }} />
      {children}
    </AbsoluteFill>
  );
};

/* 1. O mapa real de Palmital: a câmera desce sobre a Praça Matriz ------------------ */
/** Ruas de Palmital no estilo navegação noturna (dados do OpenStreetMap), centradas na Praça Matriz (840, 840). */
const Cidade: React.FC<{ rota: number; brilho: number }> = ({ rota, brilho }) => (
  <svg width="1680" height="1680" viewBox="0 0 1680 1680">
    <rect width="1680" height="1680" fill="#0F3A2D" />
    <path d={OSM.VERDE} fill="#17583F" />
    <path d={OSM.CINZA} fill="#164536" />
    <path d={OSM.SERVICO} fill="none" stroke="#2A5E4C" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    <path d={OSM.FERROVIA} fill="none" stroke="#6E8F82" strokeWidth={5} />
    <path d={OSM.FERROVIA} fill="none" stroke="#0F3A2D" strokeWidth={3} strokeDasharray="10 10" />
    <path d={OSM.RUA} fill="none" stroke="#0A2A20" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    <path d={OSM.RUA} fill="none" stroke="#3C7A63" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    <path d={OSM.PRINCIPAL} fill="none" stroke="#0A2A20" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    <path d={OSM.PRINCIPAL} fill="none" stroke="#C99A3A" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d={OSM.PRACA} fill="#3FAF6E" stroke="#8FE3AE" strokeWidth={3} style={{ filter: `drop-shadow(0 0 ${12 * brilho}px rgba(143,227,174,0.9))` }} />
    <path d={OSM.IGREJA} fill="#F4EDE0" />
    <path d={OSM.ROTA} fill="none" stroke={OURO} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rota} 1`} style={{ filter: 'drop-shadow(0 0 10px rgba(255,194,51,0.9))' }} opacity={rota > 0 ? 1 : 0} />
  </svg>
);

const Alfinete: React.FC<{ em: number }> = ({ em: t0 }) => {
  const frame = useCurrentFrame();
  const p = useMola(t0, { damping: 9, stiffness: 160 });
  const f = frame - t0;
  return (
    <div style={{ position: 'relative', width: 0, height: 0 }}>
      {[0, 16, 32].map((d) => {
        const r = interpolate(f - 8 - d, [0, 40], [0, 1], limita);
        return <div key={d} style={{ position: 'absolute', left: -170 * r, top: -60 * r, width: 340 * r, height: 120 * r, borderRadius: '50%', border: `5px solid rgba(255,194,51,${0.9 * (1 - r)})` }} />;
      })}
      <div style={{ position: 'absolute', left: -40, top: -12, width: 80, height: 24, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', filter: 'blur(6px)', transform: `scale(${p})` }} />
      <div style={{ position: 'absolute', left: -60, top: -170, width: 120, height: 170, transform: `translateY(${(1 - p) * -700}px)`, opacity: f >= 0 ? 1 : 0 }}>
        <svg width="120" height="170" viewBox="0 0 150 210">
          <defs>
            <radialGradient id="v50pino" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#FF8A80" />
              <stop offset="0.55" stopColor="#E5262B" />
              <stop offset="1" stopColor="#8E0F13" />
            </radialGradient>
          </defs>
          <path d="M75 205 C 40 150, 5 115, 5 72 A 70 70 0 0 1 145 72 C 145 115, 110 150, 75 205 Z" fill="url(#v50pino)" />
          <circle cx="75" cy="72" r="28" fill="#fff" />
          <ellipse cx="52" cy="44" rx="16" ry="10" fill="rgba(255,255,255,0.45)" transform="rotate(-30 52 44)" />
        </svg>
      </div>
      <div style={{ position: 'absolute', left: -200, top: 34, width: 400, display: 'flex', justifyContent: 'center', opacity: interpolate(f, [10, 20], [0, 1], limita), transform: `translateY(${interpolate(f, [10, 20], [20, 0], limita)}px)` }}>
        <div style={{ padding: '12px 26px 10px', borderRadius: 20, background: '#fff', boxShadow: '0 14px 28px rgba(0,0,0,0.45)', textAlign: 'center' }}>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, lineHeight: 1, color: cor.tinta }}>Palmital</div>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: 1, color: '#15803D', marginTop: 4 }}>Praça Matriz</div>
        </div>
      </div>
    </div>
  );
};

export const CenaGancho: React.FC<PropsCena & { titulo?: string }> = ({ falas, duracao, titulo = 'Saiu o / *edital!*' }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const voo = interpolate(frame, [a.ini - 14, em(a, 0.45)], [0, 1], { ...limita, easing: (x) => 1 - (1 - x) ** 3 });
  const rota = interpolate(frame, [em(a, 0.62), em(a, 0.98)], [0, 1], { ...limita, easing: (x) => x * x * (3 - 2 * x) });
  const deriva = interpolate(frame, [0, duracao], [0, 1]);
  // a câmera desce do alto, inclina como um GPS e vai girando devagar em volta da praça
  const esc = interpolate(voo, [0, 1], [0.42, 1.18]) + deriva * 0.06;
  const incl = interpolate(voo, [0, 1], [0, 48]);
  const giro = interpolate(voo, [0, 1], [-35, -12]) + deriva * 8;
  return (
    <Mapa>
      <div style={{ position: 'absolute', inset: 0, perspective: 1500, perspectiveOrigin: '540px 1150px' }}>
        <div style={{ position: 'absolute', left: 540 - 840, top: 1150 - 840, width: 1680, height: 1680, transformOrigin: '840px 840px', transform: `rotateX(${incl}deg) rotateZ(${giro}deg) scale(${esc})`, opacity: interpolate(frame, [a.ini - 14, a.ini - 4], [0, 1], limita), WebkitMaskImage: 'radial-gradient(circle at 50% 50%, #000 38%, transparent 62%)' }}>
          <Cidade rota={rota} brilho={interpolate(frame, [em(a, 0.2), em(a, 0.3)], [0, 1], limita)} />
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #0B3A2C 0%, rgba(11,58,44,0.85) 26%, transparent 40%, transparent 78%, rgba(6,38,28,0.92) 92%)' }} />
      <Cabeca texto={titulo} em={a.ini} tamanho={128} faixa={OURO} />
      <div style={{ position: 'absolute', left: 540, top: 1150 }}>
        <Alfinete em={em(a, 0.25)} />
      </div>
      <Efeito nome="whoosh" em={a.ini - 14} volume={0.3} />
      <Efeito nome="pop" em={em(a, 0.25) + 6} volume={0.5} />
      <Efeito nome="whoosh" em={em(a, 0.62)} volume={0.25} />
      {/* crédito exigido pela licença ODbL dos dados do mapa */}
      <div style={{ position: 'absolute', right: 70, top: 1615, fontFamily: fonte.corpo, fontWeight: 700, fontSize: 19, color: 'rgba(255,255,255,0.55)' }}>Mapa: © OpenStreetMap contributors</div>
      <Aviso />
    </Mapa>
  );
};

/* 2. A estrada em perspectiva, com os pórticos verdes de rodovia --------------------- */
// Mundo: s = distância ao longo da estrada, u = lateral (meia pista = 1,3), altura em unidades da câmera (olho = 1).
const HZ = 1000; // linha do horizonte
const K = 900; // distância focal em px
const MEIA = 1.3;
const curva = (s: number) => 3.6 * Math.sin(s * 0.055) + 1.6 * Math.sin(s * 0.021 + 1);
const PORTICOS = [
  { s: 24, titulo: 'INSCRIÇÃO', sub: 'até 27/12' },
  { s: 48, titulo: 'ESTUDO DIÁRIO', sub: 'pelo seu cargo' },
  { s: 72, titulo: 'PROVA', sub: '21/02', fim: true },
];
const PARA = 5.6; // distância em que o carro "para" diante de cada pórtico

const Estrada: React.FC<{ cam: number }> = ({ cam }) => {
  const camX = curva(cam + 1.2);
  const proj = (s: number, u: number, h = 0) => {
    const z = s - cam;
    return { x: 540 + ((curva(s) + u - camX) * K) / z, y: HZ + ((1 - h) * K) / z, k: K / z, z };
  };
  const L = 0.6;
  const perto = cam + 0.75;
  // pontos ao longo da estrada, de longe para perto; cada faixa é um polígono só (sem emendas entre trechos)
  const ss: number[] = [];
  for (let s = Math.floor(perto / L) * L + 70; s > perto; s -= L) ss.push(s);
  ss.push(perto);
  const tira = (u0: number, u1: number, fill: string, key: string) => {
    const ida = ss.map((s) => proj(s, u0));
    const volta = ss.map((s) => proj(s, u1)).reverse();
    return <polygon key={key} points={[...ida, ...volta].map((p) => `${p.x},${p.y}`).join(' ')} fill={fill} />;
  };
  const faixas: React.ReactNode[] = [
    tira(-MEIA - 0.35, MEIA + 0.35, '#9C9A8E', 'a'), // acostamento
    tira(-MEIA, MEIA, '#3B3F46', 'p'),
    tira(-0.85, -0.45, '#35383E', 'r1'), // marcas de pneu
    tira(0.45, 0.85, '#35383E', 'r2'),
    tira(-MEIA + 0.06, -MEIA + 0.14, '#F2F2EE', 'e'),
    tira(MEIA - 0.14, MEIA - 0.06, '#F2F2EE', 'd'),
  ];
  // faixa central amarela tracejada: 2 trechos pintados, 2 vazios
  for (const s of ss) {
    const n = Math.round(s / L);
    if (n % 4 >= 2 || s === perto) continue;
    const fim = Math.max(s - L, perto);
    const p = [proj(s, -0.05), proj(s, 0.05), proj(fim, 0.05), proj(fim, -0.05)];
    faixas.push(<polygon key={'c' + n} points={p.map((q) => `${q.x},${q.y}`).join(' ')} fill="#FFC233" />);
  }
  // árvores e balizadores nas margens, de longe para perto
  const objetos: { z: number; el: React.ReactNode }[] = [];
  const passo = 3;
  for (let s = Math.ceil(cam / passo) * passo + 66; s > cam + 0.9; s -= passo) {
    const i = Math.round(s / passo);
    for (const lado of [-1, 1]) {
      const u = lado * (MEIA + 2.6 + random(`u${i}${lado}`) * 3);
      const base = proj(s, u);
      const r = (0.55 + random(`r${i}${lado}`) * 0.35) * base.k;
      objetos.push({ z: base.z, el: <g key={`t${i}${lado}`}><rect x={base.x - r * 0.08} y={base.y - r * 1.1} width={r * 0.16} height={r * 1.1} fill="#4A3424" /><ellipse cx={base.x} cy={base.y - r * 1.5} rx={r * 0.75} ry={r * 0.9} fill={random(`c${i}${lado}`) > 0.5 ? '#1E5A2C' : '#256B33'} /></g> });
      const pb = proj(s, lado * (MEIA + 0.5));
      objetos.push({ z: pb.z, el: <rect key={`b${i}${lado}`} x={pb.x - pb.k * 0.04} y={pb.y - pb.k * 0.5} width={pb.k * 0.08} height={pb.k * 0.5} fill="#F2F2EE" stroke="#E5262B" strokeWidth={pb.k * 0.015} /> });
    }
  }
  // pórticos: dois pilares e a viga; a placa é desenhada em HTML por cima
  const porticos = PORTICOS.map((p) => {
    const z = p.s - cam;
    if (z < 0.9 || z > 70) return null;
    const e = proj(p.s, -MEIA - 0.5), d = proj(p.s, MEIA + 0.5), te = proj(p.s, -MEIA - 0.5, 3.1), td = proj(p.s, MEIA + 0.5, 3.1);
    const w = 0.09 * e.k;
    return (
      <g key={p.s}>
        <rect x={e.x - w / 2} y={te.y} width={w} height={e.y - te.y} fill="#B9BEC6" />
        <rect x={d.x - w / 2} y={td.y} width={w} height={d.y - td.y} fill="#B9BEC6" />
        <rect x={te.x} y={te.y - w * 0.6} width={td.x - te.x} height={w * 1.2} fill="#9AA0A8" />
      </g>
    );
  });
  return (
    <>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="v50ceu" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B3A2C" />
            <stop offset="0.62" stopColor="#1D6A4C" />
            <stop offset="0.9" stopColor="#E9B566" />
            <stop offset="1" stopColor="#FFD58A" />
          </linearGradient>
          <linearGradient id="v50nevoa" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F3C77E" stopOpacity="0.85" />
            <stop offset="1" stopColor="#F3C77E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={HZ} fill="url(#v50ceu)" />
        <circle cx={540 - camX * 40} cy={HZ - 30} r={70} fill="#FFE3A8" opacity={0.9} />
        {[
          { c: '#1F5B40', a: 60, f: 0.004, o: 0.1, p: 18 },
          { c: '#174A33', a: 40, f: 0.007, o: 2, p: 30 },
        ].map((m, i) => (
          <polygon key={i} fill={m.c} points={[...Array.from({ length: 28 }, (_, k) => { const x = k * 40; const xx = x + camX * m.p; return `${x},${HZ - m.a * (0.55 + 0.45 * Math.sin(xx * m.f * 6 + m.o)) - 6}`; }), `1080,${HZ}`, `0,${HZ}`].join(' ')} />
        ))}
        <rect x={0} y={HZ} width={1080} height={920} fill="#2A7030" />
        {faixas}
        <rect x={0} y={HZ} width={1080} height={160} fill="url(#v50nevoa)" />
        {objetos.sort((p, q) => q.z - p.z).map((o) => o.el)}
        {porticos}
      </svg>
      {PORTICOS.map((p) => {
        const z = p.s - cam;
        if (z < 0.9 || z > 70) return null;
        const c = proj(p.s, 0, 3.0);
        const esc = (c.k * 3.6) / 640; // placa de 3,6 unidades de largura, desenhada com 640 px
        return (
          <div key={p.s} style={{ position: 'absolute', left: c.x, top: c.y, width: 640, transformOrigin: '50% 0', transform: `translateX(-50%) scale(${esc})`, opacity: interpolate(z, [50, 62], [1, 0], limita) }}>
            <div style={{ border: '8px solid #fff', outline: `10px solid ${p.fim ? '#0B5130' : '#0A5A33'}`, borderRadius: 18, background: p.fim ? 'linear-gradient(180deg, #0E7A45, #0A5A33)' : 'linear-gradient(180deg, #0C6E3D, #0A5A33)', padding: '26px 30px 22px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.35)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
                <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                  {p.fim ? <path d="M5 21V4M5 4h11l-2 4 2 4H5" /> : <path d="M12 20V5M6 11l6-6 6 6" />}
                </svg>
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: p.titulo.length > 10 ? 72 : 92, lineHeight: 1, color: '#fff', paddingTop: 8, whiteSpace: 'nowrap' }}>{p.titulo}</div>
              </div>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: p.fim ? cor.ouro : '#fff', opacity: 0.95 }}>{p.sub}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export const CenaRota: React.FC<PropsCena> = ({ falas }) => {
  const [a, b, c] = falas;
  const frame = useCurrentFrame();
  const P = PORTICOS.map((p) => p.s - PARA);
  // anda rápido entre os pórticos e quase para diante de cada um enquanto a fala dele toca
  const anda = interpolate(
    frame,
    [0, a.ini + 10, b.ini - 4, b.ini + 18, c.ini - 4, c.ini + 18],
    [P[0] - 26, P[0], P[0] + 0.4, P[1], P[1] + 0.4, P[2]],
    { ...limita, easing: (x) => 1 - (1 - x) ** 3 },
  );
  const cam = anda + Math.max(0, frame - (c.ini + 18)) * 0.012;
  const balanco = Math.sin(frame / 7) * 1.5;
  return (
    <Mapa>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${balanco}px)` }}>
        <Estrada cam={cam} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 700, background: 'linear-gradient(180deg, rgba(11,58,44,0.95) 0%, rgba(11,58,44,0.7) 60%, transparent)' }} />
      <Cabeca texto="A sua rota / *até a prova.*" em={a.ini} tamanho={116} faixa={OURO} />
      {[a.ini + 4, b.ini + 8, c.ini + 8].map((q) => (
        <Efeito key={q} nome="whoosh" em={q - 14} volume={0.3} />
      ))}
      <Efeito nome="ding" em={c.ini + 16} volume={0.45} />
      <Aviso />
    </Mapa>
  );
};

/* 3. O celular no suporte do carro, como GPS ---------------------------------- */
const Recurso: React.FC<{ texto: string; em: number }> = ({ texto, em: t0 }) => {
  const p = useMola(t0, { damping: 11, stiffness: 180 });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 22px 12px 12px', borderRadius: 999, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: '0 14px 26px rgba(0,0,0,0.4)', transform: `scale(${interpolate(p, [0, 1], [0.3, 1])})`, opacity: Math.min(1, p * 2.5) }}>
      <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #4ADE80, #15803D)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </div>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 38, color: cor.tinta, whiteSpace: 'nowrap', paddingTop: 4 }}>{texto}</div>
    </div>
  );
};

export const CenaApp: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const cel = useMola(a.ini - 6, { damping: 13, stiffness: 110 });
  const aviso = useMola(a.ini + 8, { damping: 13, stiffness: 160 });
  const quando = [em(a, 0.35), em(a, 0.58), em(a, 0.8)];
  const vib = Math.sin(frame / 3) * 1.2;
  return (
    <Mapa>
      <Cabeca texto="O seu / *guia no celular.*" em={a.ini} tamanho={112} faixa={OURO} />
      <div style={{ position: 'absolute', left: 540 - 205, top: 650, transform: `translateY(${(1 - cel) * 1100}px) rotate(${(1 - cel) * 20 + vib * 0.3}deg)` }}>
        {/* suporte veicular: garras laterais e haste */}
        {[-1, 1].map((l) => (
          <div key={l} style={{ position: 'absolute', [l < 0 ? 'left' : 'right']: -22, top: 330, width: 40, height: 150, borderRadius: 14, background: 'linear-gradient(90deg, #2A2E35, #59606B, #2A2E35)', boxShadow: '0 10px 20px rgba(0,0,0,0.5)' }} />
        ))}
        <CelularApp
          largura={410}
          fim={duracao}
          telas={[
            { tipo: 'questao', em: a.ini },
            { tipo: 'erro', em: quando[1] },
            { tipo: 'revisao', em: quando[2] },
          ]}
        />
        {/* faixa de navegação do GPS sobre a tela */}
        <div style={{ position: 'absolute', left: 30, right: 30, top: 70, padding: '14px 18px', borderRadius: 22, background: 'linear-gradient(180deg, #16A34A, #0F7A37)', boxShadow: '0 12px 24px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', gap: 14, transform: `translateY(${(1 - aviso) * -60}px)`, opacity: Math.min(1, aviso * 2) }}>
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20V5M6 11l6-6 6 6" />
          </svg>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 30, lineHeight: 1.05, color: '#fff' }}>
            Siga em frente
            <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 22, opacity: 0.9 }}>Prova em 21/02</div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1580 - 60, width: 1080, display: 'flex', justifyContent: 'center', gap: 14 }}>
        <Recurso texto="Questões FAU" em={quando[0]} />
        <Recurso texto="Explicação" em={quando[1]} />
        <Recurso texto="Revisão" em={quando[2]} />
      </div>
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.35} />
      ))}
      <Aviso />
    </Mapa>
  );
};

/* 4. A maquininha: aproxima o cartão e o visor soma 6x de R$ 32,83 ------------- */
const Maquininha: React.FC<{ visor: string[]; t: number; recibo: number; teclas: number }> = ({ visor, t, recibo, teclas }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'relative', width: 440, height: 700 }}>
      {/* recibo saindo por cima */}
      <div style={{ position: 'absolute', left: 60, top: 20 - recibo * 330, width: 320, height: recibo * 330 + 20, overflow: 'hidden', borderRadius: '6px 6px 0 0' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 320, height: 350, background: 'linear-gradient(180deg, #FFFFFF, #F4F1EA)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', padding: '22px 24px', fontFamily: fonte.corpo, color: cor.tinta, WebkitMaskImage: 'linear-gradient(180deg, #000 92%, transparent)' }}>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 32, textAlign: 'center' }}>FUSE APROVA</div>
          <div style={{ fontWeight: 800, fontSize: 18, textAlign: 'center', color: cor.muted }}>Preparatório · Prefeitura de Palmital</div>
          <div style={{ borderTop: '3px dashed #C9C4B8', margin: '14px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 26 }}><span>Total</span><span>R$ 197,00</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 26, color: cor.laranja }}><span>6x</span><span>R$ 32,83</span></div>
          <div style={{ fontWeight: 900, fontSize: 24, color: cor.verde, marginTop: 4 }}>SEM JUROS</div>
          <div style={{ borderTop: '3px dashed #C9C4B8', margin: '14px 0 8px' }} />
          <div style={{ fontWeight: 800, fontSize: 18, color: cor.muted, textAlign: 'center' }}>Valor promocional até 05/12</div>
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 70, background: 'linear-gradient(160deg, #4A505B 0%, #23262D 40%, #121418 100%)', boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.25), inset 0 -10px 0 rgba(0,0,0,0.4), 0 60px 90px rgba(0,0,0,0.55)' }}>
        <div style={{ position: 'absolute', left: 70, top: 10, width: 300, height: 14, borderRadius: 7, background: '#08090B' }} />
        <div style={{ position: 'absolute', left: 40, top: 60, width: 360, height: 230, borderRadius: 28, background: 'linear-gradient(180deg, #0F2A1E, #0A1D15)', boxShadow: 'inset 0 6px 14px rgba(0,0,0,0.7), 0 0 0 4px #0B0C0F', padding: '24px 26px', overflow: 'hidden' }}>
          {visor.map((l, i) => (
            <div key={l} style={{ fontFamily: i === 0 ? fonte.display : fonte.corpo, fontWeight: 900, fontSize: i === 0 ? 70 : 34, lineHeight: 1.15, color: i === 0 ? '#7CFFB0' : '#C9FFE0', textShadow: '0 0 14px rgba(124,255,176,0.7)', opacity: interpolate(t, [i * 0.33, i * 0.33 + 0.1], [0, 1], limita) }}>{l}</div>
          ))}
          <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(180deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 4px)' }} />
          <div style={{ position: 'absolute', left: -60, top: -80, width: 260, height: 200, borderRadius: '50%', background: 'linear-gradient(160deg, rgba(255,255,255,0.18), transparent 60%)' }} />
        </div>
        <div style={{ position: 'absolute', left: 50, top: 320, width: 340, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '✕', '0', '✓'].map((k, i) => {
            const apertada = Math.floor(teclas) % 12 === i && teclas > 0 && teclas < 12;
            const fundo = k === '✓' ? 'linear-gradient(180deg, #4ADE80, #15803D)' : k === '✕' ? 'linear-gradient(180deg, #F87171, #B91C1C)' : 'linear-gradient(180deg, #F3F4F6, #C9CDD4)';
            return (
              <div key={k} style={{ height: 70, borderRadius: 18, background: fundo, boxShadow: apertada ? 'inset 0 4px 8px rgba(0,0,0,0.35)' : '0 6px 0 rgba(0,0,0,0.45)', transform: `translateY(${apertada ? 6 : 0}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: k === '✓' || k === '✕' ? '#fff' : cor.tinta }}>
                {k}
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', right: 34, top: 30, width: 16, height: 16, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 14px #4ADE80', opacity: Math.floor(frame / 10) % 2 ? 0.3 : 1 }} />
      </div>
    </div>
  );
};

export const CenaOferta: React.FC<PropsCena> = ({ falas }) => {
  const [a, b] = falas;
  const frame = useCurrentFrame();
  const maq = useMola(a.ini - 8, { damping: 14, stiffness: 120 });
  const toque = em(a, 0.45);
  // o cartão desce, encosta no visor, solta as ondas de aproximação e volta
  const cartaoY = interpolate(frame, [toque - 24, toque, toque + 8, toque + 30], [-700, 0, 0, -900], { ...limita, easing: (x) => 1 - (1 - x) ** 3 });
  const t = interpolate(frame, [a.ini + 2, em(a, 0.4), toque + 6, em(a, 0.9)], [0, 0.34, 0.67, 1], limita);
  const recibo = interpolate(frame, [toque + 14, toque + 60], [0, 1], { ...limita, easing: (x) => 1 - (1 - x) ** 2 });
  const teclas = interpolate(frame, [a.ini + 2, em(a, 0.4)], [0, 11.9], limita);
  const depois = useMola(b.ini + 2, { damping: 13, stiffness: 150 });
  return (
    <Mapa>
      <Cabeca texto="R$ 197 / *em até 6x.*" em={a.ini} tamanho={124} faixa={OURO} />
      <div style={{ position: 'absolute', left: 540 - 220, top: 920, transformOrigin: '50% 0', transform: `translateY(${(1 - maq) * 900}px) rotate(${-4 + Math.sin(frame / 30) * 1.5}deg) scale(0.78)` }}>
        <Maquininha visor={['R$ 197,00', '6x R$ 32,83', 'SEM JUROS']} t={t} recibo={recibo} teclas={teclas} />
        {[0, 8, 16].map((d) => {
          const r = interpolate(frame - toque - d, [0, 24], [0, 1], limita);
          return <div key={d} style={{ position: 'absolute', left: 220 - 200 * r, top: 175 - 120 * r, width: 400 * r, height: 240 * r, borderRadius: '50%', border: `6px solid rgba(124,255,176,${0.9 * (1 - r)})`, pointerEvents: 'none' }} />;
        })}
      </div>
      {/* aproximação: o cartão só encosta na borda de cima, sem cobrir o visor */}
      <div style={{ position: 'absolute', left: 560, top: 760, transform: `translate(${-cartaoY * 0.5}px, ${cartaoY}px) perspective(1200px) rotateX(18deg) rotate(-10deg) scale(0.55)`, transformOrigin: '0 0', opacity: frame > toque - 26 && frame < toque + 32 ? 1 : 0 }}>
        <Cartao em={toque - 30} />
      </div>
      <Em y={1500}>
        <div style={{ padding: '16px 36px', borderRadius: 999, background: 'linear-gradient(180deg, #F87171, #DC2626)', color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, boxShadow: '0 9px 0 #991B1B, 0 20px 30px rgba(0,0,0,0.4)', transform: `translateY(${(1 - depois) * 260}px)`, opacity: Math.min(1, depois * 2) }}>
          Depois de 05/12: R$ 297
        </div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.3} />
      <Efeito nome="ding" em={toque} volume={0.55} />
      <Efeito nome="whoosh" em={b.ini + 2} volume={0.3} />
      <Aviso />
    </Mapa>
  );
};

/* 5. Fecho -------------------------------------------------------------------- */
export const CenaFecho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <FundoVivo paleta={cores.petroleo} duracao={duracao}>
      <FechoPalmital manchete="A sua rota / *começa hoje.*" em={a.ini} len={a.fim - a.ini} />
    </FundoVivo>
  );
};
