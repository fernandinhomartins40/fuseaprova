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

// V50 · "A rota até a prova" — o mapa se abre e o alfinete cai em Palmital; a estrada se desenha com as paradas
// (inscrição até 27/12, estudo diário, prova 21/02); o celular vira o GPS; a maquininha soma 6x de R$ 32,83.
// Voz Raquel. Paleta: verde de mapa com dourado.

const OURO = '#FFC233';

/** Fundo de mapa: verde profundo, curvas de nível que respiram e uma luz dourada que passeia. */
const Mapa: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0B3A2C 0%, #0E5A44 55%, #06261C 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 540 + Math.cos(frame / 50) * 300 - 650, top: 700 + Math.sin(frame / 40) * 120, width: 1300, height: 1300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,194,51,0.28), transparent 60%)' }} />
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: 9 }, (_, k) => {
          const cx = [200, 860, 520][k % 3];
          const cy = [700, 1100, 1650][k % 3];
          const r = 90 + Math.floor(k / 3) * 120 + Math.sin(frame / 30 + k) * 8;
          const pts = Array.from({ length: 40 }, (_, i) => {
            const a = (i / 40) * Math.PI * 2;
            const w = 1 + Math.sin(a * 3 + k) * 0.12;
            return `${cx + Math.cos(a) * r * 1.4 * w},${cy + Math.sin(a) * r * w}`;
          }).join(' ');
          return <polygon key={k} points={pts} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={3} />;
        })}
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/* 1. O mapa se abre e o alfinete cai em Palmital ------------------------------ */
const Terreno: React.FC = () => (
  <svg width="1200" height="1200" viewBox="0 0 1200 1200">
    <defs>
      <linearGradient id="v50terra" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#B8E59A" />
        <stop offset="0.5" stopColor="#8FD07A" />
        <stop offset="1" stopColor="#5FB062" />
      </linearGradient>
    </defs>
    <rect width="1200" height="1200" rx="60" fill="url(#v50terra)" />
    {Array.from({ length: 14 }, (_, i) => (
      <rect key={i} x={120 + random(`qx${i}`) * 900} y={120 + random(`qy${i}`) * 900} width={60 + random(`qw${i}`) * 90} height={50 + random(`qh${i}`) * 70} rx={10} fill={i % 3 ? '#E9F5DE' : '#F7E7C4'} opacity={0.75} />
    ))}
    <path d="M -20 300 C 250 380, 380 180, 620 300 S 980 520, 1220 420" fill="none" stroke="#5DB7E8" strokeWidth={46} strokeLinecap="round" />
    <path d="M -20 300 C 250 380, 380 180, 620 300 S 980 520, 1220 420" fill="none" stroke="#9AD7F5" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
    {[
      'M 0 760 L 1200 700',
      'M 600 0 L 640 1200',
      'M 120 1200 L 980 0',
    ].map((d) => (
      <g key={d}>
        <path d={d} stroke="#F5F2EA" strokeWidth={30} />
        <path d={d} stroke="#D9D2C0" strokeWidth={4} strokeDasharray="24 20" />
      </g>
    ))}
    {Array.from({ length: 24 }, (_, i) => (
      <circle key={i} cx={60 + random(`ax${i}`) * 1080} cy={60 + random(`ay${i}`) * 1080} r={18 + random(`ar${i}`) * 16} fill="#3E9A4C" opacity={0.85} />
    ))}
  </svg>
);

const Alfinete: React.FC<{ em: number }> = ({ em: t0 }) => {
  const frame = useCurrentFrame();
  const p = useMola(t0, { damping: 8, stiffness: 160 });
  const f = frame - t0;
  return (
    <div style={{ position: 'relative', width: 0, height: 0 }}>
      {[0, 14, 28].map((d) => {
        const r = interpolate(f - 10 - d, [0, 40], [0, 1], limita);
        return <div key={d} style={{ position: 'absolute', left: -180 * r, top: -60 * r, width: 360 * r, height: 120 * r, borderRadius: '50%', border: `6px solid rgba(255,255,255,${0.8 * (1 - r)})` }} />;
      })}
      <div style={{ position: 'absolute', left: -50, top: -14, width: 100, height: 28, borderRadius: '50%', background: 'rgba(0,0,0,0.35)', filter: 'blur(6px)', transform: `scale(${p})` }} />
      <div style={{ position: 'absolute', left: -75, top: -210, width: 150, height: 210, transform: `translateY(${(1 - p) * -700}px)`, opacity: f >= 0 ? 1 : 0 }}>
        <svg width="150" height="210" viewBox="0 0 150 210">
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
      <div style={{ position: 'absolute', left: -150, top: 30, width: 300, textAlign: 'center', opacity: interpolate(f, [12, 22], [0, 1], limita), transform: `translateY(${interpolate(f, [12, 22], [20, 0], limita)}px)` }}>
        <span style={{ padding: '10px 26px', borderRadius: 18, background: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 44, color: cor.tinta, boxShadow: '0 12px 24px rgba(0,0,0,0.35)' }}>Palmital</span>
      </div>
    </div>
  );
};

export const CenaGancho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const abre = useMola(a.ini - 10, { damping: 16, stiffness: 70 });
  const desenha = interpolate(frame, [em(a, 0.55), em(a, 0.95)], [0, 1], limita);
  return (
    <Mapa>
      <Cabeca texto="Saiu o / *edital!*" em={a.ini} tamanho={128} faixa={OURO} />
      <div style={{ position: 'absolute', left: 540 - 600, top: 1090 - 600, width: 1200, height: 1200, transform: `perspective(1400px) rotateX(${interpolate(abre, [0, 1], [10, 52])}deg) rotateZ(${interpolate(abre, [0, 1], [-30, -12]) + Math.sin(frame / 60) * 2}deg) scale(${interpolate(abre, [0, 1], [0.3, 0.68]) + interpolate(frame, [0, duracao], [0, 0.05])})`, opacity: Math.min(1, abre * 2), filter: 'drop-shadow(0 60px 60px rgba(0,0,0,0.5))' }}>
        <Terreno />
        <svg width="1200" height="1200" style={{ position: 'absolute', inset: 0 }}>
          <path d="M 600 600 C 640 480, 820 470, 860 330 S 900 120, 1000 60" fill="none" stroke={OURO} strokeWidth={22} strokeLinecap="round" strokeDasharray="1 44" pathLength={1000} strokeDashoffset={0} opacity={desenha > 0 ? 1 : 0} style={{ strokeDasharray: `${desenha * 1000} 1000` }} />
        </svg>
      </div>
      <div style={{ position: 'absolute', left: 540, top: 1090 }}>
        <Alfinete em={em(a, 0.2)} />
      </div>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      <Efeito nome="pop" em={em(a, 0.2) + 6} volume={0.5} />
      <Efeito nome="whoosh" em={em(a, 0.55)} volume={0.25} />
      <Aviso />
    </Mapa>
  );
};

/* 2. A estrada com as três paradas ------------------------------------------- */
// estrada em perspectiva: t = 0 perto (embaixo), t = 1 longe (em cima)
const ponto = (t: number) => ({ x: 540 + Math.sin(t * Math.PI * 2.1 + 0.3) * 250 * (1 - t * 0.55), y: 1600 - t * 820, w: 170 - t * 120 });

const Estrada: React.FC<{ t: number }> = ({ t }) => {
  const N = 80;
  const pts = Array.from({ length: N + 1 }, (_, i) => ponto(i / N));
  const borda = (lado: number) => pts.map((p) => `${p.x + (lado * p.w) / 2},${p.y}`);
  const forma = [...borda(-1), ...borda(1).reverse()].join(' ');
  const feito = pts.filter((_, i) => i / N <= t);
  return (
    <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="v50asfalto" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#3B4048" />
          <stop offset="1" stopColor="#5B616B" />
        </linearGradient>
      </defs>
      <polygon points={forma} fill="url(#v50asfalto)" stroke="#E9E4D4" strokeWidth={6} />
      <polyline points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={6} strokeDasharray="26 22" />
      {feito.length > 1 && <polyline points={feito.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke={OURO} strokeWidth={16} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 12px rgba(255,194,51,0.9))' }} />}
    </svg>
  );
};

const PARADAS = [
  { t: 0.12, texto: 'Inscrição', sub: 'até 27/12', c: cor.azul, lado: -1 },
  { t: 0.5, texto: 'Estudo diário', sub: 'pelo seu cargo', c: cor.laranjaVivo, lado: 1 },
  { t: 0.93, texto: 'Prova', sub: '21/02', c: '#E5262B', lado: 1 },
];

const Parada: React.FC<{ i: number; em: number }> = ({ i, em: t0 }) => {
  const frame = useCurrentFrame();
  const p = useMola(t0, { damping: 10, stiffness: 170 });
  const s = PARADAS[i];
  const q = ponto(s.t);
  const esc = 1 - s.t * 0.2;
  return (
    <div style={{ position: 'absolute', left: q.x + s.lado * (q.w / 2 + 20), top: q.y, transform: `translate(${s.lado > 0 ? 0 : -100}%, -100%) scale(${esc * p})`, transformOrigin: s.lado > 0 ? '0 100%' : '100% 100%' }}>
      <div style={{ padding: '16px 28px', borderRadius: 26, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', borderTop: `10px solid ${s.c}`, boxShadow: '0 22px 40px rgba(0,0,0,0.45)', textAlign: 'center', transform: `rotate(${Math.sin(frame / 16 + i) * 1.5}deg)` }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1, color: cor.tinta, whiteSpace: 'nowrap' }}>{s.texto}</div>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 34, color: s.c, whiteSpace: 'nowrap', marginTop: 6 }}>{s.sub}</div>
      </div>
      <div style={{ width: 12, height: 70, margin: s.lado > 0 ? '0 0 0 30px' : '0 30px 0 auto', background: 'linear-gradient(90deg, #6B7280, #E5E7EB, #6B7280)' }} />
    </div>
  );
};

export const CenaRota: React.FC<PropsCena> = ({ falas }) => {
  const [a, b, c] = falas;
  const frame = useCurrentFrame();
  const quando = [a.ini + 4, b.ini + 4, c.ini + 4];
  const t = interpolate(frame, [a.ini - 6, quando[0] + 6, b.ini, quando[1] + 8, c.ini, quando[2] + 10], [0, PARADAS[0].t, PARADAS[0].t, PARADAS[1].t, PARADAS[1].t, PARADAS[2].t], { ...limita, easing: (x) => x * x * (3 - 2 * x) });
  const carro = ponto(t);
  return (
    <Mapa>
      <Cabeca texto="A sua rota / *até a prova.*" em={a.ini} tamanho={116} faixa={OURO} />
      <Estrada t={t} />
      {quando.map((q, i) => (
        <Parada key={i} i={i} em={q} />
      ))}
      <div style={{ position: 'absolute', left: carro.x - 34, top: carro.y - 34, width: 68, height: 68, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFE79A, #FFC233 55%, #C98A00)', border: '6px solid #fff', boxShadow: `0 0 0 ${10 + Math.sin(frame / 4) * 6}px rgba(255,194,51,0.35), 0 12px 24px rgba(0,0,0,0.45)`, transform: `scale(${1 - t * 0.35})` }} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.4} />
      ))}
      <Efeito nome="ding" em={quando[2] + 4} volume={0.45} />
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
      <div style={{ position: 'absolute', left: 540 - 220, top: 960, transformOrigin: '50% 0', transform: `translateY(${(1 - maq) * 900}px) rotate(${-4 + Math.sin(frame / 30) * 1.5}deg) scale(0.88)` }}>
        <Maquininha visor={['R$ 197,00', '6x R$ 32,83', 'SEM JUROS']} t={t} recibo={recibo} teclas={teclas} />
        {[0, 8, 16].map((d) => {
          const r = interpolate(frame - toque - d, [0, 24], [0, 1], limita);
          return <div key={d} style={{ position: 'absolute', left: 220 - 200 * r, top: 175 - 120 * r, width: 400 * r, height: 240 * r, borderRadius: '50%', border: `6px solid rgba(124,255,176,${0.9 * (1 - r)})`, pointerEvents: 'none' }} />;
        })}
      </div>
      <div style={{ position: 'absolute', left: 540 - 224, top: 900, transform: `translateY(${cartaoY}px) scale(0.8) rotate(8deg)`, transformOrigin: '0 0', opacity: frame > toque - 26 && frame < toque + 32 ? 1 : 0 }}>
        <Cartao em={toque - 30} />
      </div>
      <Em y={1470}>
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
