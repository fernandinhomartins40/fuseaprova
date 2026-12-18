// v86 "Como baixar o aplicativo" (didático): iPhone de verdade na cena do iPhone e Android de verdade na do Android,
// logos oficiais da App Store e da Google Play em 3D, telas reais (capturas da Google Play, login e cadastro do site)
// e a App Store nativa reproduzida com os dados reais da ficha. Regra do app (D20): ele não tem cadastro nem venda;
// a amostra de 20 questões e a assinatura ficam no site.
import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { quando } from './kit';
import { AMB, cortina, Etiqueta, FundoMarca, M, type Nome3D, Obj, Titulo } from './marca';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });
const SF = '-apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif';
const AZUL_IOS = '#0A84FF';
const VERDE_PLAY = '#01875F';

/* Logos oficiais em 3D: cópias escurecidas atrás dão a espessura; brilho recortado pela forma do logo ---- */
export const Logo3D: React.FC<{ src: string; x: number; y: number; tamanho: number; em: number; fase?: number; prof?: number; raio?: number }> = ({ src, x, y, tamanho, em, fase = 0, prof = 2.4, raio = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 13, stiffness: 80 });
  const ry = (1 - m) * 300 + Math.sin(f / 36 + fase) * 22;
  const rx = 8 + Math.sin(f / 47 + fase) * 7;
  const brilho = (((f - em + fase * 30) % 120) / 120) * 240 - 70;
  const url = staticFile(src);
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho, perspective: 1600, opacity: Math.min(1, m * 3) }}>
      <div style={{ position: 'absolute', left: tamanho * 0.12, right: tamanho * 0.12, bottom: -tamanho * 0.2, height: tamanho * 0.12, borderRadius: '50%', background: 'rgba(0,0,0,0.42)', filter: 'blur(24px)', transform: `scale(${m})` }} />
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `scale(${0.3 + 0.7 * m}) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${Math.sin(f / 25 + fase) * 10}px)` }}>
        {Array.from({ length: 14 }, (_, i) => (
          <Img key={i} src={url} style={{ position: 'absolute', inset: 0, width: tamanho, height: tamanho, objectFit: 'contain', borderRadius: raio * tamanho, filter: `brightness(${0.32 + i * 0.012})`, transform: `translateZ(${-(i + 1) * prof}px)` }} />
        ))}
        <Img src={url} style={{ position: 'absolute', inset: 0, width: tamanho, height: tamanho, objectFit: 'contain', borderRadius: raio * tamanho }} />
        <div style={{ position: 'absolute', inset: 0, WebkitMaskImage: `url(${url})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', borderRadius: raio * tamanho, background: `linear-gradient(115deg, transparent ${brilho - 18}%, rgba(255,255,255,0.55) ${brilho}%, transparent ${brilho + 18}%), linear-gradient(160deg, rgba(255,255,255,0.25), transparent 45%)` }} />
      </div>
    </div>
  );
};

/* Aparelhos: iPhone (titânio, Dynamic Island, botão de ação) e Android (grafite, câmera em furo) ----- */
type Tipo = 'iphone' | 'android';
type ItemTela = { em: number; src?: string; conteudo?: React.ReactNode; topo?: number; escuro?: boolean; cobre?: { y: number; h: number; cor: string }[] };
type ToqueT = { em: number; x: number; y: number; duplo?: boolean };

const BarraStatus: React.FC<{ tipo: Tipo; escuro?: boolean }> = ({ tipo, escuro }) => {
  const c = escuro ? '#fff' : '#111';
  const ios = tipo === 'iphone';
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: ios ? 50 : 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: ios ? '6px 30px 0 34px' : '0 18px', boxSizing: 'border-box', fontFamily: ios ? SF : 'Roboto, sans-serif', fontWeight: ios ? 700 : 500, fontSize: ios ? 16 : 13, color: c, zIndex: 5 }}>
      <span>{ios ? '9:41' : '12:30'}</span>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <svg width="17" height="11" viewBox="0 0 17 11">{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 4.5} y={8 - i * 2.6} width="3" height={3 + i * 2.6} rx="1" fill={c} />)}</svg>
        <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 10.5 L1 3.6 A9.5 9.5 0 0 1 14 3.6 Z" fill={c} /></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke={c} opacity="0.5" /><rect x="2" y="2" width="16" height="8" rx="2" fill={c} /><rect x="22.5" y="4" width="1.8" height="4" rx="0.9" fill={c} opacity="0.5" /></svg>
      </span>
    </div>
  );
};

const Toque: React.FC<ToqueT> = ({ em, x, y, duplo }) => {
  const t = useCurrentFrame() - em;
  if (t < -8 || t > 24) return null;
  const pulso = (k: number) => {
    const u = t - k;
    if (u < -8 || u > 16) return null;
    const a = interpolate(u, [-8, 0, 16], [0, 0.9, 0], CLAMP);
    const s = u < 0 ? interpolate(u, [-8, 0], [1.5, 1], CLAMP) : interpolate(u, [0, 16], [1, 2.2], CLAMP);
    return <div key={k} style={{ position: 'absolute', left: x - 24, top: y - 24, width: 48, height: 48, borderRadius: 24, background: 'rgba(255,255,255,0.7)', border: '3px solid rgba(0,0,0,0.28)', boxShadow: '0 0 18px rgba(0,0,0,0.25)', opacity: a, transform: `scale(${s})`, zIndex: 20 }} />;
  };
  return <>{[pulso(0), duplo ? pulso(7) : null]}</>;
};

export const Aparelho: React.FC<{ tipo: Tipo; x: number; y: number; largura: number; em: number; de?: 'baixo' | 'esquerda' | 'direita'; giro?: number; telas: ItemTela[]; toques?: ToqueT[]; sai?: number }> = ({ tipo, x, y, largura, em, de = 'baixo', giro = 0, telas, toques = [], sai }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ios = tipo === 'iphone';
  const b = largura * (ios ? 0.042 : 0.036);
  const k = (largura - 2 * b) / 390;
  const H = 844 * k + 2 * b;
  const R = largura * (ios ? 0.165 : 0.115);
  const m = mola(f, fps, em, { damping: 16, stiffness: 85 });
  const s = sai === undefined ? 0 : mola(f, fps, sai, { damping: 18, stiffness: 110 });
  if (s > 0.999) return null;
  const dx = (de === 'esquerda' ? -(1 - m) * 1000 : de === 'direita' ? (1 - m) * 1000 : 0);
  const dy = (de === 'baixo' ? (1 - m) * 1500 : 0) + s * 1600;
  const ry = (1 - m) * (de === 'direita' ? -60 : 60) + giro + Math.sin(f / 40) * 5;
  const rx = 4 + Math.sin(f / 53) * 3;
  const aro = ios
    ? 'linear-gradient(135deg, #E6E1D6 0%, #9C968B 22%, #F3EFE6 45%, #8A847A 70%, #D9D4CA 100%)'
    : 'linear-gradient(135deg, #4A4E55 0%, #1B1D21 30%, #5A5F67 52%, #16181B 78%, #3C4046 100%)';
  const lado = ios ? '#8F897E' : '#202226';
  const botoes: [number, number, number][] = ios
    ? [[-1, 0.17, 0.035], [-1, 0.235, 0.07], [-1, 0.325, 0.07], [1, 0.27, 0.11], [1, 0.56, 0.06]]
    : [[1, 0.2, 0.14], [1, 0.39, 0.07]];
  const reflexo = ((f % 260) / 260) * 1.8 - 0.4;
  return (
    <div style={{ position: 'absolute', left: x - largura / 2, top: y - H / 2, width: largura, height: H, perspective: 2600, transform: `translate(${dx}px, ${dy}px)` }}>
      <div style={{ position: 'absolute', left: largura * 0.1, right: largura * 0.1, bottom: -H * 0.05, height: H * 0.06, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', filter: 'blur(28px)' }} />
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${(1 - m) * -8}deg) translateY(${Math.sin(f / 27) * 9}px)` }}>
        {/* espessura do corpo */}
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: R, background: lado, filter: `brightness(${0.6 + (i % 3) * 0.08})`, transform: `translateZ(${-(i + 1) * 2.6}px)` }} />
        ))}
        {botoes.map(([ladoB, t, h], i) => (
          <div key={i} style={{ position: 'absolute', [ladoB < 0 ? 'left' : 'right']: -5, top: H * t, width: 8, height: H * h, borderRadius: 4, background: aro, transform: 'translateZ(-14px)', boxShadow: '0 1px 2px rgba(0,0,0,0.4)' }} />
        ))}
        {/* aro e vidro */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: R, background: aro, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35), 0 30px 60px rgba(0,0,0,0.35)' }} />
        <div style={{ position: 'absolute', inset: ios ? 4 : 3, borderRadius: R - 4, background: '#040404' }} />
        <div style={{ position: 'absolute', left: b, top: b, width: 390 * k, height: 844 * k, borderRadius: R - b, overflow: 'hidden', background: '#000' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 844, transform: `scale(${k})`, transformOrigin: '0 0' }}>
            <Telas tipo={tipo} telas={telas} />
            {toques.map((t, i) => <Toque key={i} {...t} />)}
            {ios ? (
              <div style={{ position: 'absolute', left: 195 - 62, top: 11, width: 124, height: 36, borderRadius: 18, background: '#000', zIndex: 30 }}>
                <div style={{ position: 'absolute', right: 12, top: 11, width: 14, height: 14, borderRadius: 7, background: 'radial-gradient(circle at 40% 40%, #2a3550, #05070c 70%)' }} />
              </div>
            ) : (
              <div style={{ position: 'absolute', left: 195 - 11, top: 7, width: 22, height: 22, borderRadius: 11, background: 'radial-gradient(circle at 40% 40%, #2a3550, #000 65%)', boxShadow: '0 0 0 2px #0b0b0b', zIndex: 30 }} />
            )}
            <div style={{ position: 'absolute', inset: 0, zIndex: 31, pointerEvents: 'none', background: `linear-gradient(115deg, transparent ${reflexo * 100 - 14}%, rgba(255,255,255,0.12) ${reflexo * 100}%, transparent ${reflexo * 100 + 14}%)` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Telas: React.FC<{ tipo: Tipo; telas: ItemTela[] }> = ({ tipo, telas }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {telas.map((t, i) => {
        if (i > 0 && f < t.em - 1) return null;
        const prox = telas[i + 1];
        const ent = i === 0 ? 1 : mola(f, fps, t.em, { damping: 22, stiffness: 140 });
        const sa = prox ? mola(f, fps, prox.em, { damping: 22, stiffness: 140 }) : 0;
        if (sa > 0.999) return null;
        const topo = t.topo ?? 0;
        return (
          <div key={i} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#fff', transform: `translateX(${(1 - ent) * 390 - sa * 110}px)`, filter: sa > 0 ? `brightness(${1 - sa * 0.45})` : undefined, boxShadow: i > 0 ? '-20px 0 40px rgba(0,0,0,0.25)' : undefined }}>
            <div style={{ position: 'absolute', left: 0, top: topo, width: 390, height: 844 }}>
              {t.src ? <Img src={staticFile(t.src)} style={{ width: 390, height: 844, display: 'block' }} /> : t.conteudo}
              {(t.cobre ?? []).map((c, j) => <div key={j} style={{ position: 'absolute', left: 0, right: 0, top: c.y, height: c.h, background: c.cor }} />)}
            </div>
            {topo > 0 ? <BarraStatus tipo={tipo} escuro={t.escuro} /> : null}
          </div>
        );
      })}
    </>
  );
};

/* Telas de início (com o ícone real da loja) ---------------------------------------------------- */
const CORES = ['#F2B544', '#5AC8A8', '#E86D5A', '#7C8CF0', '#4FB0E8', '#F28CB1', '#9BD35A', '#B48CF2', '#F5A05C', '#6FD0E0', '#E3E36B', '#8E9AA8', '#6C9BD2', '#D98E6A', '#79C2A0', '#C38BD9'];
const InicioCel: React.FC<{ tipo: Tipo }> = ({ tipo }) => {
  const f = useCurrentFrame();
  const ios = tipo === 'iphone';
  const pulsa = 1 + Math.max(0, Math.sin(f / 7)) * 0.06;
  return (
    <div style={{ position: 'absolute', inset: 0, background: ios ? 'linear-gradient(170deg, #0F4C5C 0%, #2A8C8C 45%, #F2A65A 100%)' : 'linear-gradient(165deg, #10202E 0%, #24495A 50%, #D9733A 100%)', fontFamily: ios ? SF : 'Roboto, sans-serif' }}>
      <BarraStatus tipo={tipo} escuro />
      {ios ? null : <div style={{ position: 'absolute', top: 64, left: 24, color: '#fff', fontSize: 52, fontWeight: 300 }}>12:30</div>}
      <div style={{ position: 'absolute', top: ios ? 74 : 170, left: 22, right: 22, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', rowGap: 24, justifyItems: 'center' }}>
        {CORES.slice(0, ios ? 16 : 8).map((c, i) => (
          <div key={i} style={{ width: 62, height: 62, borderRadius: ios ? 15 : 31, background: c, opacity: 0.5 }} />
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: ios ? 560 : 470, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7 }}>
        <div style={{ position: 'relative', width: 90, height: 90, transform: `scale(${pulsa})` }}>
          <div style={{ position: 'absolute', inset: -16, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.55), transparent 65%)' }} />
          {ios ? (
            <Img src={staticFile('img/app/logo-appstore.svg')} style={{ position: 'absolute', inset: 0, width: 90, height: 90, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.35))' }} />
          ) : (
            <div style={{ position: 'absolute', inset: 0, borderRadius: 45, background: '#fff', boxShadow: '0 8px 14px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Img src={staticFile('img/app/logo-googleplay.svg')} style={{ width: 54, height: 54, marginLeft: 6 }} />
            </div>
          )}
        </div>
        <div style={{ color: '#fff', fontWeight: 600, fontSize: 15, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{ios ? 'App Store' : 'Play Store'}</div>
      </div>
      {ios ? (
        <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14, height: 96, borderRadius: 34, background: 'rgba(255,255,255,0.22)', backdropFilter: 'blur(12px)', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          {['#5AC8A8', '#4FB0E8', '#F2B544', '#9BD35A'].map((c) => <div key={c} style={{ width: 62, height: 62, borderRadius: 15, background: c, opacity: 0.6 }} />)}
        </div>
      ) : (
        <div style={{ position: 'absolute', left: 140, right: 140, bottom: 10, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.8)' }} />
      )}
    </div>
  );
};

/* App Store nativa (reproduzida com os dados reais da ficha) ------------------------------------- */
const digitado = (texto: string, f: number, ini: number, passo = 2.2) => texto.slice(0, Math.max(0, Math.min(texto.length, Math.floor((f - ini) / passo))));

const AbasIOS: React.FC<{ ativa: number }> = ({ ativa }) => {
  const nomes = ['Hoje', 'Jogos', 'Apps', 'Arcade', 'Buscar'];
  return (
    <div style={{ position: 'absolute', left: 12, right: 12, bottom: 22, height: 64, borderRadius: 32, background: 'rgba(250,250,252,0.94)', boxShadow: '0 6px 24px rgba(0,0,0,0.14), inset 0 0 0 1px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontFamily: SF }}>
      {nomes.map((n, i) => (
        <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: i === ativa ? AZUL_IOS : '#8A8A8E', fontSize: 11, fontWeight: 600, padding: '6px 10px', borderRadius: 22, background: i === ativa ? 'rgba(10,132,255,0.12)' : 'transparent' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {i === 4 ? <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 L20 20" /></> : i === 0 ? <rect x="4" y="5" width="16" height="14" rx="3" /> : i === 1 ? <><rect x="3" y="7" width="18" height="11" rx="5" /><path d="M8 11 v3 M6.5 12.5 h3" /></> : i === 2 ? <><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></> : <path d="M12 4 L19 19 H5 Z" />}
          </svg>
          {n}
        </div>
      ))}
    </div>
  );
};

const HojeIOS: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, background: '#F2F2F7', fontFamily: SF }}>
    <BarraStatus tipo="iphone" />
    <div style={{ position: 'absolute', top: 58, left: 20, fontSize: 13, fontWeight: 600, color: '#8A8A8E' }}>DOMINGO, 14 DE DEZEMBRO</div>
    <div style={{ position: 'absolute', top: 76, left: 20, fontSize: 34, fontWeight: 800, color: '#000' }}>Hoje</div>
    {[0, 1].map((i) => (
      <div key={i} style={{ position: 'absolute', left: 20, right: 20, top: 140 + i * 330, height: 300, borderRadius: 22, background: i ? 'linear-gradient(160deg, #F7C873, #E9845A)' : 'linear-gradient(160deg, #6BA7E8, #3E5FBF)', boxShadow: '0 10px 24px rgba(0,0,0,0.12)', opacity: 0.85 }} />
    ))}
    <AbasIOS ativa={0} />
  </div>
);

const BuscaIOS: React.FC<{ digita: number; obter: number; confirme: number; pronto: number }> = ({ digita, obter, confirme, pronto }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const busca = digitado('Fuse Aprova', f, digita);
  const achou = mola(f, fps, digita + 28, { damping: 18, stiffness: 120 });
  const folha = mola(f, fps, obter + 8, { damping: 20, stiffness: 140 }) - mola(f, fps, confirme + 20, { damping: 20, stiffness: 160 });
  const prog = interpolate(f, [confirme + 24, Math.max(confirme + 30, pronto - 2)], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const estado = f < confirme + 24 ? 'obter' : f < pronto - 2 ? 'baixando' : 'abrir';
  const ok = interpolate(f, [confirme + 12, confirme + 16], [0, 1], CLAMP);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#F2F2F7', fontFamily: SF, color: '#000' }}>
      <BarraStatus tipo="iphone" />
      <div style={{ position: 'absolute', top: 66, left: 20, fontSize: 34, fontWeight: 800 }}>Buscar</div>
      <div style={{ position: 'absolute', top: 118, left: 16, right: 16, height: 40, borderRadius: 12, background: '#E3E3E8', display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px', fontSize: 17 }}>
        <svg width="18" height="18" viewBox="0 0 20 20"><circle cx="8" cy="8" r="6" stroke="#8A8A8E" strokeWidth="2.2" fill="none" /><path d="M13 13 L18 18" stroke="#8A8A8E" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <span style={{ color: busca ? '#000' : '#8A8A8E' }}>{busca || 'Jogos, Apps, Histórias e Mais'}</span>
        {f >= digita - 10 && busca.length < 11 && f % 16 < 9 ? <span style={{ width: 2, height: 22, background: AZUL_IOS, marginLeft: -6 }} /> : null}
      </div>
      <div style={{ position: 'absolute', left: 16, right: 16, top: 176, borderRadius: 22, background: '#fff', padding: 14, opacity: achou, transform: `translateY(${(1 - achou) * 40}px)`, boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Img src={staticFile('img/app/icone.png')} style={{ width: 62, height: 62, borderRadius: 14, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 17 }}>Fuse Aprova</div>
            <div style={{ fontSize: 13, color: '#8A8A8E' }}>Questões de concurso público</div>
          </div>
          {estado === 'baixando' ? (
            <svg width="34" height="34" viewBox="0 0 40 40" style={{ margin: '0 16px' }}>
              <circle cx="20" cy="20" r="16" stroke="#E3E3E8" strokeWidth="4" fill="none" />
              <circle cx="20" cy="20" r="16" stroke={AZUL_IOS} strokeWidth="4" fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog} transform="rotate(-90 20 20)" strokeLinecap="round" />
              <rect x="15" y="15" width="10" height="10" rx="2" fill={AZUL_IOS} />
            </svg>
          ) : (
            <div style={{ padding: '6px 20px', borderRadius: 15, background: '#EEF0F5', color: AZUL_IOS, fontWeight: 700, fontSize: 15 }}>{estado === 'abrir' ? 'Abrir' : 'Obter'}</div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          {['01', '02', '04'].map((n) => <Img key={n} src={staticFile(`img/app/loja-${n}.png`)} style={{ width: 104, height: 226, borderRadius: 12, objectFit: 'cover', boxShadow: '0 0 0 1px rgba(0,0,0,0.06)' }} />)}
        </div>
      </div>
      <AbasIOS ativa={4} />
      {/* folha de confirmação (app grátis): clique duas vezes no botão lateral */}
      {folha > 0.001 ? (
        <>
          <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.35 * folha})` }} />
          <div style={{ position: 'absolute', left: 8, right: 8, bottom: 8, height: 330, borderRadius: 38, background: '#F9F9FB', transform: `translateY(${(1 - folha) * 360}px)`, padding: '22px 22px', boxSizing: 'border-box', fontFamily: SF }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 19 }}>
              <span>App Store</span>
              <span style={{ color: '#8A8A8E', fontSize: 17, fontWeight: 600 }}>Cancelar</span>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 20, paddingBottom: 16, borderBottom: '1px solid #E3E3E8' }}>
              <Img src={staticFile('img/app/icone.png')} style={{ width: 54, height: 54, borderRadius: 12 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>Fuse Aprova</div>
                <div style={{ fontSize: 13, color: '#8A8A8E' }}>Questões de concurso público</div>
              </div>
            </div>
            <div style={{ fontSize: 14, color: '#8A8A8E', marginTop: 14 }}>CONTA: voce@icloud.com</div>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              {ok < 1 ? (
                <>
                  <svg width="44" height="44" viewBox="0 0 44 44"><rect x="6" y="6" width="32" height="32" rx="9" fill="none" stroke={AZUL_IOS} strokeWidth="3" /><circle cx="17" cy="19" r="2" fill={AZUL_IOS} /><circle cx="27" cy="19" r="2" fill={AZUL_IOS} /><path d="M16 27 Q22 31 28 27" stroke={AZUL_IOS} strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>
                  <div style={{ fontSize: 16, fontWeight: 600 }}>Clique duas vezes para instalar</div>
                </>
              ) : (
                <>
                  <svg width="50" height="50" viewBox="0 0 50 50"><circle cx="25" cy="25" r="22" fill="none" stroke={AZUL_IOS} strokeWidth="3" /><path d="M15 26 L22 33 L36 18" stroke={AZUL_IOS} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>Concluído</div>
                </>
              )}
            </div>
          </div>
          {/* destaque do botão lateral (lado direito do iPhone) */}
          <div style={{ position: 'absolute', right: 0, top: 205, width: 8, height: 95, borderRadius: 4, background: AZUL_IOS, opacity: ok < 1 ? folha * (0.4 + 0.6 * Math.abs(Math.sin(f / 5))) : 0, boxShadow: `0 0 20px ${AZUL_IOS}` }} />
        </>
      ) : null}
    </div>
  );
};

/* Google Play: busca reproduzida + capturas reais (resultado e ficha) com os estados do botão ------- */
const PlayInicio: React.FC<{ digita: number; foco: number }> = ({ digita, foco }) => {
  const f = useCurrentFrame();
  const busca = digitado('Fuse Aprova', f, digita);
  const focado = f >= foco;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', fontFamily: 'Roboto, "Segoe UI", sans-serif', color: '#1f1f1f' }}>
      <BarraStatus tipo="android" />
      <div style={{ position: 'absolute', top: 44, left: 14, right: 14, height: 50, borderRadius: 25, background: focado ? '#fff' : '#EEF1F4', boxShadow: focado ? '0 0 0 2px #0B57D0' : undefined, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', fontSize: 17 }}>
        <svg width="22" height="22" viewBox="0 0 20 20"><circle cx="8" cy="8" r="6" stroke="#444" strokeWidth="2.2" fill="none" /><path d="M13 13 L18 18" stroke="#444" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <span style={{ color: busca ? '#1f1f1f' : '#5f6368' }}>{busca || 'Pesquisar apps e jogos'}</span>
        {focado && busca.length < 11 && f % 16 < 9 ? <span style={{ width: 2, height: 22, background: '#0B57D0', marginLeft: -10 }} /> : null}
      </div>
      {focado ? (
        <div style={{ position: 'absolute', top: 110, left: 0, right: 0 }}>
          {busca.length > 2
            ? ['fuse aprova', 'fuse aprova concurso'].map((s) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '14px 26px', fontSize: 17 }}>
                  <svg width="18" height="18" viewBox="0 0 20 20"><circle cx="8" cy="8" r="6" stroke="#5f6368" strokeWidth="2" fill="none" /><path d="M13 13 L18 18" stroke="#5f6368" strokeWidth="2" /></svg>
                  {s}
                </div>
              ))
            : null}
        </div>
      ) : (
        <>
          <div style={{ position: 'absolute', top: 110, left: 14, display: 'flex', gap: 8 }}>
            {['Para você', 'Mais baixados', 'Crianças', 'Categorias'].map((c, i) => <div key={c} style={{ padding: '8px 14px', borderRadius: 10, border: '1px solid #dadce0', fontSize: 13, fontWeight: 500, background: i ? '#fff' : '#E8F0FE', whiteSpace: 'nowrap' }}>{c}</div>)}
          </div>
          {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 14, right: 14, top: 170 + i * 190, height: 170, borderRadius: 18, background: ['#E3EEF9', '#FDEBD8', '#E2F4EA'][i] }} />)}
        </>
      )}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: '#F3F6FB', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontSize: 12, fontWeight: 500, color: '#444' }}>
        {['Jogos', 'Apps', 'Pesquisar', 'Livros'].map((n, i) => <div key={n} style={{ padding: '4px 14px', borderRadius: 16, background: i === 2 ? '#C2E7FF' : 'transparent' }}>{n}</div>)}
      </div>
    </div>
  );
};

/** Ficha real da Google Play; por cima, os botões nativos durante e depois da instalação. */
const PlayFicha: React.FC<{ instalar: number; pronto: number }> = ({ instalar, pronto }) => {
  const f = useCurrentFrame();
  const prog = interpolate(f, [instalar + 6, Math.max(instalar + 12, pronto - 2)], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const estado = f < instalar + 6 ? 'instalar' : f < pronto - 2 ? 'baixando' : 'abrir';
  const botao = (texto: string, cheio: boolean, apagado?: boolean) => (
    <div style={{ flex: 1, height: 36, borderRadius: 10, border: cheio ? 'none' : '1px solid #747775', background: cheio ? (apagado ? '#E3E3E3' : VERDE_PLAY) : '#fff', color: cheio ? (apagado ? '#9AA0A6' : '#fff') : VERDE_PLAY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500, fontSize: 15 }}>{texto}</div>
  );
  return (
    <>
      <Img src={staticFile('img/app/play-app.png')} style={{ width: 390, height: 844, display: 'block' }} />
      {/* "Conferir no app Play Store" só existe na versão web da loja */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 336, height: 46, background: '#fff' }} />
      {estado !== 'instalar' ? (
        <>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 286, height: 50, background: '#fff', display: 'flex', gap: 10, padding: '7px 25px', boxSizing: 'border-box', fontFamily: 'Roboto, sans-serif' }}>
            {estado === 'baixando' ? <>{botao('Cancelar', false)}{botao('Abrir', true, true)}</> : <>{botao('Desinstalar', false)}{botao('Abrir', true)}</>}
          </div>
          {estado === 'baixando' ? (
            <svg width="88" height="88" viewBox="0 0 88 88" style={{ position: 'absolute', left: 16, top: 102 }}>
              <circle cx="44" cy="44" r="41" stroke="#dadce0" strokeWidth="3.5" fill="none" />
              <circle cx="44" cy="44" r="41" stroke={VERDE_PLAY} strokeWidth="3.5" fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog} transform="rotate(-90 44 44)" strokeLinecap="round" />
            </svg>
          ) : null}
          {estado === 'baixando' ? <div style={{ position: 'absolute', left: 120, top: 186, fontFamily: 'Roboto, sans-serif', fontSize: 13, color: '#444', background: '#fff', width: 250, padding: '2px 0' }}>{Math.round(prog * 100)}% de 18 MB</div> : null}
        </>
      ) : null}
    </>
  );
};

/* Passo a passo numerado que acende no tempo da voz ---------------------------------------------- */
const Passos: React.FC<{ x: number; y: number; largura: number; passos: { em: number; t: string }[]; ate: number }> = ({ x, y, largura, passos, ate }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {passos.map((p, i) => {
        if (f < p.em - 1) return null;
        const m = mola(f, fps, p.em, { damping: 13, stiffness: 150 });
        const ativo = f < (passos[i + 1]?.em ?? ate);
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y + i * 158, width: largura, height: 138, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px 0 14px', boxSizing: 'border-box', borderRadius: 30, background: ativo ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.13)', border: `2px solid ${ativo ? '#fff' : 'rgba(255,255,255,0.26)'}`, boxShadow: ativo ? '0 24px 48px rgba(0,0,0,0.3)' : 'none', backdropFilter: 'blur(20px)', opacity: Math.min(1, m * 1.6), transform: `translateX(${(1 - m) * (x < 540 ? -200 : 200)}px) scale(${(ativo ? 1.03 : 0.95) * (0.8 + 0.2 * m)})` }}>
            <div style={{ flex: 'none', width: 92, height: 92, borderRadius: 26, background: ativo ? `linear-gradient(180deg, ${M.laranjaVivo}, ${M.laranja})` : 'linear-gradient(180deg, #3FD08A, #1E9E5E)', boxShadow: `inset 0 3px 0 rgba(255,255,255,0.4), 0 6px 0 ${ativo ? '#A8380B' : '#14703F'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 58, color: '#fff' }}>{ativo ? i + 1 : '✓'}</div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 37, lineHeight: 1.05, color: ativo ? M.petroleo : '#fff' }}>{p.t}</div>
          </div>
        );
      })}
    </>
  );
};

/* Cenas -------------------------------------------------------------------------------------------- */
const Selo: React.FC<{ em: number; texto: string; x: number; y: number }> = ({ em, texto, x, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 9, stiffness: 170 });
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(-6deg) scale(${2.4 - 1.4 * m})`, opacity: Math.min(1, m * 2), padding: '14px 40px', borderRadius: 26, background: 'linear-gradient(180deg, #4ADB95, #1E9E5E)', boxShadow: '0 8px 0 #14703F, 0 26px 50px rgba(0,0,0,0.35)', fontFamily: fonte.display, fontWeight: 800, fontSize: 78, color: '#fff', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{texto}</div>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const gratuito = quando(a, 'gratuito');
  const celular = quando(a, 'celular');
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Como baixar / o *aplicativo*" em={a.ini - 8} tamanho={112} />
      <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={1080} tamanho={360} em={a.ini + 4} prof={2.6} />
      <Logo3D src="img/app/logo-appstore.svg" x={230} y={1420} tamanho={250} em={celular - 12} fase={1.2} />
      <Logo3D src="img/app/logo-googleplay.svg" x={860} y={1420} tamanho={230} em={celular - 4} fase={2.6} prof={3} />
      <Selo em={gratuito} texto="GRÁTIS" x={540} y={1660} />
      <Efeito nome="whoosh" em={a.ini + 4} volume={0.4} />
      <Efeito nome="whoosh" em={celular - 12} volume={0.3} />
      <Efeito nome="ding" em={gratuito} volume={0.45} />
    </FundoMarca>
  );
};

const Iphone: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const loja = quando(a, 'istor') + 8;
  const buscar = quando(a, 'buscar');
  const digite = quando(a, 'digite');
  const obter = quando(a, 'obter');
  const confirme = quando(a, 'confirme');
  const abrir = quando(a, 'abrir');
  const pronto = abrir - 4;
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="No *iPhone*" em={a.ini} tamanho={124} />
      <Logo3D src="img/app/logo-appstore.svg" x={900} y={560} tamanho={150} em={a.ini + 6} />
      <Aparelho
        tipo="iphone"
        x={330}
        y={1250}
        largura={500}
        em={a.ini - 6}
        de="esquerda"
        telas={[
          { em: 0, conteudo: <InicioCel tipo="iphone" /> },
          { em: loja, conteudo: <HojeIOS /> },
          { em: buscar + 6, conteudo: <BuscaIOS digita={digite + 6} obter={obter} confirme={confirme} pronto={pronto} /> },
        ]}
        toques={[
          { em: loja - 6, x: 195, y: 605 },
          { em: buscar, x: 340, y: 790 },
          { em: obter, x: 330, y: 207 },
          { em: confirme + 2, x: 378, y: 250, duplo: true },
          { em: abrir, x: 330, y: 207 },
        ]}
      />
      <Passos x={615} y={760} largura={450} ate={abrir + 30} passos={[{ em: quando(a, 'abra'), t: 'Abra a App Store' }, { em: buscar, t: 'Toque em Buscar' }, { em: digite, t: 'Digite Fuse Aprova' }, { em: obter, t: 'Obter e confirme' }, { em: abrir, t: 'Toque em Abrir' }]} />
      {[loja - 6, buscar, digite, obter, confirme + 2].map((t) => <Efeito key={t} nome="pop" em={t} volume={0.28} />)}
      <Efeito nome="ding" em={pronto} volume={0.45} />
    </FundoMarca>
  );
};

const Android: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const loja = quando(a, 'plei') + 8;
  const lupa = quando(a, 'lupa');
  const digite = quando(a, 'digite');
  const aplicativo = quando(a, 'aplicativo');
  const instalar = quando(a, 'instalar');
  const abrir = quando(a, 'abrir');
  const pronto = abrir - 4;
  const OFF = 32; // barra de status do Android em cima das capturas
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="No *Android*" em={a.ini} tamanho={124} />
      <Logo3D src="img/app/logo-googleplay.svg" x={180} y={560} tamanho={140} em={a.ini + 6} prof={3} />
      <Aparelho
        tipo="android"
        x={750}
        y={1250}
        largura={500}
        em={a.ini - 6}
        de="direita"
        telas={[
          { em: 0, conteudo: <InicioCel tipo="android" /> },
          { em: loja, conteudo: <PlayInicio digita={digite + 4} foco={lupa + 4} /> },
          { em: digite + 34, src: 'img/app/play-busca.png', topo: OFF, cobre: [{ y: 352, h: 46, cor: '#fff' }] },
          { em: aplicativo + 6, conteudo: <PlayFicha instalar={instalar} pronto={pronto} />, topo: OFF },
        ]}
        toques={[
          { em: loja - 6, x: 195, y: 515 },
          { em: lupa, x: 195, y: 69 },
          { em: aplicativo, x: 70, y: 176 + OFF },
          { em: instalar, x: 195, y: 311 + OFF },
          { em: abrir, x: 280, y: 311 + OFF },
        ]}
      />
      <Passos x={15} y={760} largura={450} ate={abrir + 30} passos={[{ em: quando(a, 'abra'), t: 'Abra a Google Play' }, { em: lupa, t: 'Toque na lupa' }, { em: digite, t: 'Digite Fuse Aprova' }, { em: instalar, t: 'Toque em Instalar' }, { em: abrir, t: 'Toque em Abrir' }]} />
      {[loja - 6, lupa, aplicativo, instalar].map((t) => <Efeito key={t} nome="pop" em={t} volume={0.28} />)}
      <Efeito nome="ding" em={pronto} volume={0.45} />
    </FundoMarca>
  );
};

const Entrar: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const email = quando(a, 'email');
  const senha = quando(a, 'senha');
  const entra = Math.min(quando(a, 'site') + 10, duracao - 40);
  const cobre = [{ y: 455, h: 40, cor: '#FAF8F2' }]; // no app não existe "Criar conta" (D20)
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto="Entre com a / *sua conta*" em={a.ini} claro tamanho={110} />
      <Aparelho
        tipo="iphone"
        x={540}
        y={1250}
        largura={480}
        em={a.ini - 6}
        de="baixo"
        telas={[
          { em: 0, src: 'img/app/entrar-0.png', cobre },
          { em: email + 8, src: 'img/app/entrar-1.png', cobre },
          { em: senha + 8, src: 'img/app/entrar-2.png', cobre },
          { em: entra + 8, src: 'telas/real-inicio.png' },
        ]}
        toques={[{ em: email - 2, x: 195, y: 215 }, { em: senha - 2, x: 170, y: 310 }, { em: entra, x: 195, y: 415 }]}
      />
      <Obj nome="icone_cadeado" x={150} y={1000} tamanho={200} em={senha - 4} de="gira" />
      <Obj nome="icone_perfil" x={935} y={1480} tamanho={200} em={email} de="baixo" />
      <Efeito nome="pop" em={email} volume={0.25} />
      <Efeito nome="pop" em={senha} volume={0.25} />
      <Efeito nome="whoosh" em={entra + 6} volume={0.3} />
    </FundoMarca>
  );
};

/** Safari do iPhone com o cadastro real do site e a barra de endereço embaixo. */
const Safari: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, background: '#FAF8F2' }}>
    <Img src={staticFile('img/app/cadastro.png')} style={{ position: 'absolute', top: 50, width: 390, height: 844 }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 50, background: '#FAF8F2' }} />
    <BarraStatus tipo="iphone" />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, background: 'rgba(246,246,248,0.97)', borderTop: '1px solid #ddd' }}>
      <div style={{ margin: '10px 16px', height: 44, borderRadius: 14, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontFamily: SF, fontSize: 16, fontWeight: 600, color: '#000' }}>
        <svg width="12" height="14" viewBox="0 0 12 14"><rect x="1" y="6" width="10" height="7.5" rx="1.6" fill="#555" /><path d="M3.2 6 V4.2 a2.8 2.8 0 0 1 5.6 0 V6" stroke="#555" strokeWidth="1.6" fill="none" /></svg>
        fuseaprova.com.br
      </div>
    </div>
  </div>
);

const LINHAS: { icone: Nome3D; o: string; v: string; pago?: boolean }[] = [
  { icone: 'icone_play', o: 'Baixar o app', v: 'Grátis' },
  { icone: 'icone_acerto', o: 'Testar 20 questões', v: 'Grátis' },
  { icone: 'icone_coroa_acesso', o: 'Preparatório completo', v: 'Assinatura', pago: true },
];
/** Quadro didático do que é grátis e do que é pago. */
const Quadro: React.FC<{ em: number[] }> = ({ em }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {LINHAS.map((l, i) => {
        if (f < em[i] - 1) return null;
        const m = mola(f, fps, em[i], { damping: 13, stiffness: 140 });
        return (
          <div key={l.o} style={{ position: 'absolute', left: 50, right: 50, top: 780 + i * 250, height: 210, borderRadius: 40, background: l.pago ? 'linear-gradient(180deg, #FFF6DD, #FFE9B0)' : 'rgba(255,255,255,0.96)', boxShadow: l.pago ? `0 0 0 4px ${M.ouro}, 0 30px 60px rgba(0,0,0,0.3)` : '0 26px 50px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', boxSizing: 'border-box', opacity: Math.min(1, m * 1.6), transform: `translateY(${(1 - m) * 160}px) scale(${0.85 + 0.15 * m})` }}>
            <Img src={staticFile(`img/marca3d/${l.icone}.png`)} style={{ width: 140, height: 140, objectFit: 'contain', transform: `rotate(${(1 - m) * -30}deg)`, filter: 'drop-shadow(0 10px 12px rgba(0,0,0,0.25))' }} />
            <div style={{ flex: 1, fontFamily: fonte.display, fontWeight: 800, fontSize: 46, lineHeight: 1.05, color: M.petroleo }}>{l.o}</div>
            <div style={{ padding: '14px 24px', borderRadius: 22, background: l.pago ? `linear-gradient(180deg, ${M.laranjaVivo}, ${M.laranja})` : 'linear-gradient(180deg, #4ADB95, #1E9E5E)', boxShadow: `0 6px 0 ${l.pago ? '#A8380B' : '#14703F'}`, fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: '#fff', whiteSpace: 'nowrap' }}>{l.v}</div>
          </div>
        );
      })}
    </>
  );
};

/** Endereço do site em destaque: tarja de vidro com cadeado, digitada no tempo da fala, e brilho quando completa. */
export const SiteNaTela: React.FC<{ em: number; ate: number; y: number }> = ({ em, ate, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 6) return null;
  const m = mola(f, fps, em - 6, { damping: 13, stiffness: 150 });
  const SITE = 'fuseaprova.com.br';
  const n = Math.round(interpolate(f, [em, ate], [0, SITE.length], CLAMP));
  const brilho = interpolate(f, [ate, ate + 30], [-30, 130], CLAMP);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', zIndex: 40, opacity: Math.min(1, m * 2), transform: `translateY(${(1 - m) * 120}px) scale(${0.8 + 0.2 * m})` }}>
      <div style={{ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 22, padding: '26px 48px', borderRadius: 40, background: '#fff', boxShadow: `0 10px 0 ${M.laranja}, 0 0 0 5px ${M.laranjaVivo}, 0 40px 80px rgba(0,0,0,0.4)` }}>
        <svg width="46" height="54" viewBox="0 0 12 14"><rect x="1" y="6" width="10" height="7.5" rx="1.6" fill={M.petroleo} /><path d="M3.2 6 V4.2 a2.8 2.8 0 0 1 5.6 0 V6" stroke={M.petroleo} strokeWidth="1.6" fill="none" /></svg>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 82, color: M.petroleo, letterSpacing: '0.01em', whiteSpace: 'nowrap', minWidth: 760 }}>
          {SITE.slice(0, n)}
          <span style={{ color: M.laranjaVivo, opacity: n < SITE.length && f % 14 < 8 ? 1 : 0 }}>|</span>
        </div>
        <div style={{ position: 'absolute', top: -20, bottom: -20, left: `${brilho}%`, width: 90, background: 'linear-gradient(90deg, transparent, rgba(255,194,51,0.55), transparent)', transform: 'skewX(-20deg)' }} />
      </div>
    </div>
  );
};

const Gratis: React.FC<PropsCena> = ({ falas }) => {
  const [a, u, c] = falas;
  const f = useCurrentFrame();
  const pago = quando(c, 'pago');
  const vinte = quando(c, 'vinte');
  const fimSite = u.fim;
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="Ainda não / *tem conta?*" em={a.ini} sai={pago - 12} tamanho={112} />
      <Titulo texto="O que é grátis / e o que é *pago*" em={pago} tamanho={100} />
      <Aparelho tipo="iphone" x={400} y={1200} largura={440} em={a.ini - 4} de="baixo" sai={pago - 14} telas={[{ em: 0, conteudo: <Safari /> }]} />
      {/* somem junto com o celular */}
      {f < pago - 10 ? <SiteNaTela em={u.ini + 2} ate={fimSite - 6} y={1640} /> : null}
      {f < pago - 10 ? <Etiqueta icone="icone_acerto" texto="20 questões grátis" em={vinte} x={600} y={1380} largura={450} /> : null}
      <Quadro em={[pago + 4, pago + 12, quando(c, 'assinatura')]} />
      <Efeito nome="whoosh" em={u.ini} volume={0.3} />
      <Efeito nome="ding" em={fimSite} volume={0.35} />
      <Efeito nome="pop" em={vinte} volume={0.3} />
      <Efeito nome="whoosh" em={pago - 10} volume={0.35} />
      <Efeito nome="ding" em={quando(c, 'assinatura')} volume={0.4} />
    </FundoMarca>
  );
};

const App: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Muito mais / *fácil.*" em={a.ini} tamanho={124} />
      <Aparelho
        tipo="android"
        x={320}
        y={1250}
        largura={460}
        em={a.ini - 6}
        de="esquerda"
        telas={[
          { em: 0, src: 'telas/real-inicio.png' },
          { em: quando(a, 'cheia'), src: 'telas/real-trilha.png' },
          { em: quando(a, 'continua'), src: 'telas/real-revisao.png' },
        ]}
      />
      <Etiqueta icone="icone_play" texto="Num toque" em={quando(a, 'toque')} x={610} y={940} largura={430} />
      <Etiqueta icone="icone_inicio" texto="Tela cheia" em={quando(a, 'cheia')} x={610} y={1080} largura={430} />
      <Etiqueta icone="icone_progresso" texto="De onde parou" em={quando(a, 'continua')} x={610} y={1220} largura={430} />
      {['toque', 'cheia', 'continua'].map((k) => <Efeito key={k} nome="pop" em={quando(a, k)} volume={0.3} />)}
    </FundoMarca>
  );
};

const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="*Pronto!* / Bons estudos." em={a.ini} tamanho={112} />
      <Aparelho tipo="iphone" x={320} y={1230} largura={380} em={a.ini} de="esquerda" giro={14} telas={[{ em: 0, src: 'telas/real-trilha.png' }]} />
      <Aparelho tipo="android" x={760} y={1260} largura={380} em={a.ini + 6} de="direita" giro={-14} telas={[{ em: 0, src: 'telas/real-inicio.png' }]} />
      <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={1700} tamanho={180} em={quando(a, 'estudar')} />
      <Efeito nome="whoosh" em={a.ini} volume={0.4} />
      <Efeito nome="ding" em={quando(a, 'estudar')} volume={0.35} />
    </FundoMarca>
  );
};

export const V86 = {
  cenas: { gancho: Gancho, iphone: Iphone, android: Android, entrar: Entrar, gratis: Gratis, app: App, fecho: Fecho, marca: CenaMarcaSite },
  transicoes: [cortina()],
};
