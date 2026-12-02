import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import type { Fala } from '../linhaDoTempo';
import { limita } from '../comum';
import { useMola } from '../componentes';
import { cor, fonte } from '../tema';

// Kit "Saiu o concurso" (v52 em diante): fundos, paletas, ícones e peças pequenas que todas as cenas usam.
// Regras dos anúncios: sem salário, sem preço riscado, sem promessa de aprovação e com <Aviso/> em toda cena.

export type Paleta = { fundo: [string, string, string]; luz: string; destaque: string; tintaDestaque: string; bokeh?: boolean };

export const PALETAS = {
  marinho: { fundo: ['#0A1230', '#13205A', '#070C22'], luz: 'rgba(229,38,43,0.35)', destaque: '#E5262B', tintaDestaque: cor.branco },
  verde: { fundo: ['#0B3A2C', '#0F5A40', '#062A1F'], luz: 'rgba(255,194,51,0.3)', destaque: '#FFC233', tintaDestaque: cor.tinta },
  noite: { fundo: ['#160A35', '#34197F', '#0F0626'], luz: 'rgba(255,106,31,0.32)', destaque: cor.laranjaVivo, tintaDestaque: cor.branco, bokeh: true },
  vinho: { fundo: ['#2A0A16', '#6B1430', '#1A050D'], luz: 'rgba(255,194,51,0.3)', destaque: '#FFC233', tintaDestaque: cor.tinta },
  petroleo: { fundo: ['#062A30', '#0B5F6A', '#031A1E'], luz: 'rgba(255,138,76,0.32)', destaque: cor.laranjaVivo, tintaDestaque: cor.branco, bokeh: true },
  grafite: { fundo: ['#111318', '#262A33', '#08090C'], luz: 'rgba(255,194,51,0.28)', destaque: '#FFC233', tintaDestaque: cor.tinta },
  cobalto: { fundo: ['#061B4A', '#1D4FC4', '#04102E'], luz: 'rgba(255,255,255,0.22)', destaque: '#FFC233', tintaDestaque: cor.tinta, bokeh: true },
  terra: { fundo: ['#2B1406', '#7A3A10', '#1A0B03'], luz: 'rgba(255,214,74,0.3)', destaque: '#FFD54A', tintaDestaque: cor.tinta },
  ameixa: { fundo: ['#1E0B2E', '#5B1E7A', '#12061C'], luz: 'rgba(34,195,181,0.3)', destaque: '#22C3B5', tintaDestaque: cor.tinta, bokeh: true },
  natal: { fundo: ['#0A2A1A', '#0F4D2E', '#05170E'], luz: 'rgba(229,38,43,0.32)', destaque: '#E5262B', tintaDestaque: cor.branco, bokeh: true },
} satisfies Record<string, Paleta>;

/** Fundo limpo: gradiente, uma luz que deriva devagar, vinheta e (opcional) poucas luzes desfocadas. */
export const Fundo: React.FC<{ p: Paleta; luz?: string; children?: React.ReactNode }> = ({ p, luz, children }) => {
  const frame = useCurrentFrame();
  const lx = 540 + Math.sin(frame / 60) * 220;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${p.fundo[0]} 0%, ${p.fundo[1]} 55%, ${p.fundo[2]} 100%)`, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: lx - 700, top: 560, width: 1400, height: 1400, borderRadius: '50%', background: `radial-gradient(circle, ${luz ?? p.luz} 0%, transparent 62%)` }} />
      {p.bokeh
        ? Array.from({ length: 7 }, (_, i) => {
            const r = 30 + random(`r${i}`) * 80;
            const y = ((random(`y${i}`) * 2200 - frame * (0.5 + random(`v${i}`))) % 2200 + 2200) % 2200 - 140;
            return <div key={i} style={{ position: 'absolute', left: random(`x${i}`) * 1080 - r, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.09), transparent 70%)' }} />;
          })
        : null}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.45) 100%)' }} />
      {children}
      {/* grão de filme por cima de tudo (tira a cara de digital); muda a cada quadro */}
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.32 }}>
        <filter id={`grao${frame % 8}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 8} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter={`url(#grao${frame % 8})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const sai = { ...limita, easing: (x: number) => 1 - (1 - x) ** 3 };

/** Quadros onde `n` coisas acontecem: no início de cada fala se houver falas suficientes, senão espalhadas pela fala. */
export const marcas = (falas: Fala[], n: number, de = 0.15, ate = 0.85): number[] => {
  if (falas.length >= n) return falas.slice(0, n).map((f) => f.ini + 4);
  const ini = falas[0].ini;
  const fim = falas[falas.length - 1].fim;
  return Array.from({ length: n }, (_, i) => Math.round(ini + (fim - ini) * (n === 1 ? de : de + ((ate - de) * i) / (n - 1))));
};

/** Ícones de traço (viewBox 24). */
export const ICONES: Record<string, string> = {
  livro: 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z',
  alvo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  revisao: 'M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8M18 2v4h-4M6 22v-4h4',
  raio: 'M13 2L4 14h7l-1 8 9-12h-7z',
  relogio: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  calendario: 'M3 5h18v16H3zM16 3v4M8 3v4M3 10h18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  trilha: 'M5 19c3 0 3-5 7-5s4-5 7-5M5 19h.01M19 9h.01M12 14h.01',
  questao: 'M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V15M12 18h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  simulado: 'M9 4h6l1 2h3v15H5V6h3zM9 12l2 2 4-4M9 17h6',
  video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
  celular: 'M7 2h10v20H7zM11 18h2',
  bandeira: 'M5 21V4M5 4h12l-2 4 2 4H5',
  explica: 'M12 3a6 6 0 0 0-4 10.5V17h8v-3.5A6 6 0 0 0 12 3zM9 21h6',
  cargo: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
  cadeado: 'M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0v4M12 15v2',
  presente: 'M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1s4 1 6 1zM12 9c2-4 6-4 6-1s-4 1-6 1z',
};

export const Icone: React.FC<{ d: string; tamanho?: number; cor?: string; traco?: number }> = ({ d, tamanho = 36, cor: c = '#fff', traco = 2.6 }) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={traco} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/** Quadrado laranja com ícone ou número (marca de item). */
export const Marca: React.FC<{ icone?: string; n?: number; tamanho?: number; de?: string; para?: string }> = ({ icone, n, tamanho = 64, de = cor.laranjaVivo, para = cor.laranja }) => (
  <div style={{ flex: 'none', width: tamanho, height: tamanho, borderRadius: tamanho * 0.31, background: `linear-gradient(180deg, ${de}, ${para})`, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: tamanho * 0.58, color: '#fff', paddingTop: n ? 4 : 0 }}>
    {icone ? <Icone d={ICONES[icone] ?? icone} tamanho={tamanho * 0.56} /> : n}
  </div>
);

/** Cartão branco de item (ao lado do celular, listas): marca + texto numa linha só. */
export const Item: React.FC<{ texto: string; em: number; x: number; y: number; icone?: string; n?: number; largura?: number; de?: 'direita' | 'esquerda'; tam?: number }> = ({ texto, em: t0, x, y, icone, n, largura = 420, de = 'direita', tam = 42 }) => {
  const frame = useCurrentFrame();
  const p = useMola(t0, { damping: 13, stiffness: 160 });
  return (
    <div style={{ position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, width: largura, padding: '16px 20px', borderRadius: 28, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: '0 20px 40px rgba(0,0,0,0.42)', transform: `translateX(${(1 - p) * (de === 'direita' ? 320 : -320)}px) translateY(${Math.sin(frame / 22 + y) * 4}px)`, opacity: Math.min(1, p * 2) }}>
      <Marca icone={icone} n={n} tamanho={58} />
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: texto.length > 15 ? tam - 6 : tam, lineHeight: 1.05, color: cor.tinta, whiteSpace: 'nowrap', paddingTop: 4 }}>{texto}</div>
    </div>
  );
};

/** Dado do concurso: número grande e legenda, num cartão branco. */
export const Dado: React.FC<{ valor: string; legenda: string; em: number; marca: string; largura?: number }> = ({ valor, legenda, em: t0, marca, largura = 300 }) => {
  const p = useMola(t0, { damping: 13, stiffness: 170 });
  return (
    <div style={{ width: largura, padding: '24px 0 18px', borderRadius: 30, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', borderTop: `8px solid ${marca}`, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', textAlign: 'center', transform: `translateY(${(1 - p) * 120}px) scale(${interpolate(p, [0, 1], [0.7, 1])})`, opacity: Math.min(1, p * 2.5) }}>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 76, lineHeight: 1, color: cor.tinta }}>{valor}</div>
      <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, letterSpacing: 2, color: marca, marginTop: 6 }}>{legenda}</div>
    </div>
  );
};

/** Três dados lado a lado numa faixa (topo `y`). */
export const Dados: React.FC<{ y: number; itens: { valor: string; legenda: string; marca: string; em: number }[] }> = ({ y, itens }) => (
  <div style={{ position: 'absolute', left: 0, top: y, width: 1080, display: 'flex', justifyContent: 'center', gap: 30 }}>
    {itens.map((d) => (
      <Dado key={d.legenda} {...d} />
    ))}
  </div>
);

/** Pílula de recado (ex.: "Depois de 05/12: R$ 297"), centralizada no `y`. */
export const Pilula: React.FC<{ texto: string; em: number; y: number; tom?: 'vermelho' | 'verde' | 'branco' }> = ({ texto, em: t0, y, tom = 'vermelho' }) => {
  const p = useMola(t0, { damping: 13, stiffness: 150 });
  const t = { vermelho: ['#F87171', '#DC2626', '#991B1B', '#fff'], verde: ['#4ADE80', '#16A34A', '#0F5F2D', '#fff'], branco: ['#FFFFFF', '#EEF1F7', '#B8BECB', cor.tinta] }[tom];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ padding: '16px 36px 12px', borderRadius: 999, background: `linear-gradient(180deg, ${t[0]}, ${t[1]})`, color: t[3], fontFamily: fonte.display, fontWeight: 800, fontSize: 46, whiteSpace: 'nowrap', boxShadow: `0 9px 0 ${t[2]}, 0 20px 30px rgba(0,0,0,0.4)`, transform: `translateY(${(1 - p) * 260}px)`, opacity: Math.min(1, p * 2) }}>
        {texto}
      </div>
    </div>
  );
};

/** Papel com linhas de texto simuladas (edital, carta). */
export const Linhas: React.FC<{ n?: number; cor?: string; altura?: number; gap?: number }> = ({ n = 6, cor: c = '#D9D5CB', altura = 10, gap = 12 }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <div key={i} style={{ height: altura, width: `${[1, 0.92, 1, 0.78, 0.96, 0.85, 0.6, 0.9][i % 8] * 100}%`, borderRadius: altura / 2, background: c, marginBottom: gap }} />
    ))}
  </>
);
