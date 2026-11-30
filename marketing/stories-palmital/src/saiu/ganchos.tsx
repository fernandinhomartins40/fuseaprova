import React from 'react';
import { interpolate, random, useCurrentFrame } from 'remotion';
import { Aviso, Em, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { Cabeca, em } from '../campanha/Cabeca';
import { Placa } from '../contagem';
import { cor, fonte } from '../tema';
import { Dados, Fundo, Icone, ICONES, Linhas, Paleta, sai } from './base';

// Ganchos do kit "Saiu o concurso": a 1ª cena de cada vídeo. Todos recebem a paleta e o título (formato da Cabeca).

export type PropsGancho = PropsCena & { pal: Paleta; titulo: string };
const VERMELHO = '#E5262B';
const DIAS_SEMANA = ['DOMINGO', 'SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÁBADO'];
const MESES = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];

/** Os três dados do concurso, de uso comum embaixo dos ganchos. */
const dadosConcurso = (a: { ini: number; fim: number }, pal: Paleta, primeiro = { valor: '49', legenda: 'CARGOS' }) => [
  { ...primeiro, marca: pal.destaque === '#FFC233' ? cor.laranjaVivo : pal.destaque, em: em(a, 0.5) },
  { valor: '27/12', legenda: 'INSCRIÇÕES', marca: cor.azul, em: em(a, 0.68) },
  { valor: '21/02', legenda: 'PROVA', marca: cor.verde, em: em(a, 0.86) },
];
const popDados = (a: { ini: number; fim: number }) => [0.5, 0.68, 0.86].map((f) => <Efeito key={f} nome="pop" em={em(a, f)} volume={0.4} />);

/* TV de tela plana com vinheta e jornal ------------------------------------------------ */
const W = 952;
const H = 536;

const Vinheta: React.FC<{ f: number; palavra: string }> = ({ f, palavra }) => {
  const esp = interpolate(f, [0, 16], [60, 10], sai);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, #F0353B 0%, #B5101A 55%, #5E0509 100%)', overflow: 'hidden' }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: 'absolute', top: -100, height: H + 200, width: 60 + i * 40, left: interpolate(f, [i * 3, 22 + i * 3], [-300, W + 200]), background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)', transform: 'skewX(-24deg)' }} />
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: H / 2 + 70, height: 6, background: '#fff', transform: `scaleX(${interpolate(f, [2, 14], [0, 1], sai)})`, opacity: 0.9 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: H / 2 - 92, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: palavra.length > 8 ? 116 : 150, lineHeight: 1, letterSpacing: esp, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${interpolate(f, [0, 16], [1.25, 1], sai)})`, opacity: interpolate(f, [2, 8], [0, 1], limita), textShadow: '0 10px 30px rgba(0,0,0,0.35)' }}>
        {palavra}
      </div>
    </div>
  );
};

const Jornal: React.FC<{ f: number; selo: string; manchete: string; sub: string; letreiro: string; doc: string; carimbo: string; bloco: [string, string, string] }> = ({ f, selo, manchete, sub, letreiro, doc: tituloDoc, carimbo: textoCarimbo, bloco }) => {
  const frame = useCurrentFrame();
  const doc = interpolate(f, [4, 20], [0, 1], sai);
  const carimbo = interpolate(f, [26, 32], [2.4, 1], sai);
  const tarja = interpolate(f, [10, 22], [0, 1], sai);
  const barra = interpolate(f, [16, 30], [0, 1], sai);
  const subP = interpolate(f, [26, 38], [0, 1], sai);
  const varre = ((frame % 120) / 120) * (W + 600) - 300;
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #0B1E4F 0%, #0F2F78 60%, #081638 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: 360, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, padding: 6, opacity: 0.55 }}>
        {Array.from({ length: 18 }, (_, i) => (
          <div key={i} style={{ borderRadius: 4, background: `linear-gradient(180deg, rgba(77,141,255,${0.18 + (i % 3) * 0.06}), rgba(20,60,160,0.12))` }} />
        ))}
      </div>
      <div style={{ position: 'absolute', top: 0, height: 360, left: varre, width: 220, background: 'linear-gradient(90deg, transparent, rgba(140,190,255,0.25), transparent)', transform: 'skewX(-18deg)' }} />
      <div style={{ position: 'absolute', left: 92, top: 74, width: 210, height: 270, borderRadius: 10, background: '#FBFAF6', boxShadow: '0 20px 40px rgba(0,0,0,0.45)', padding: '22px 20px', transform: `translateY(${(1 - doc) * 60}px) rotate(${-6 + Math.sin(frame / 30) * 1.2}deg)`, opacity: doc }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 30, color: cor.tinta, textAlign: 'center' }}>{tituloDoc}</div>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 13, color: cor.muted, textAlign: 'center', marginBottom: 12 }}>{`${bloco[1]} ${bloco[2]}`}</div>
        <Linhas n={7} altura={8} gap={10} />
        <div style={{ position: 'absolute', left: 10, top: 150, padding: '4px 12px', border: '5px solid #D21F26', borderRadius: 8, color: '#D21F26', fontFamily: fonte.display, fontWeight: 800, fontSize: textoCarimbo.length > 9 ? 24 : 30, whiteSpace: 'nowrap', transform: `rotate(-14deg) scale(${carimbo})`, opacity: f >= 26 ? 0.92 : 0, background: 'rgba(251,250,246,0.6)' }}>
          {textoCarimbo}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 370, top: 118, opacity: doc, transform: `translateX(${(1 - doc) * 40}px)` }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: 5, color: cor.ouro }}>{bloco[0]}</div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 66, lineHeight: 1.02, color: '#fff', marginTop: 8 }}>
          {bloco[1]}
          <br />
          {bloco[2]}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 22, top: 20, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 6, background: VERMELHO, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: '#fff' }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', opacity: Math.floor(frame / 15) % 2 ? 0.3 : 1 }} />
        AO VIVO
      </div>
      <div style={{ position: 'absolute', left: 0, top: 372, width: W }}>
        <div style={{ display: 'flex', alignItems: 'stretch', height: 72 }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '4px 22px 0', background: VERMELHO, fontFamily: fonte.display, fontWeight: 800, fontSize: 34, color: '#fff', whiteSpace: 'nowrap', transform: `translateX(${(tarja - 1) * 300}px)`, zIndex: 1 }}>{selo}</div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '4px 22px 0', background: '#fff', clipPath: `inset(0 ${(1 - barra) * 100}% 0 0)`, fontFamily: fonte.display, fontWeight: 800, fontSize: 33, color: cor.tinta, whiteSpace: 'nowrap', overflow: 'hidden' }}>{manchete}</div>
        </div>
        <div style={{ display: 'inline-block', padding: '7px 22px', background: '#0A1A44', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 24, color: '#fff', opacity: subP, transform: `translateY(${(1 - subP) * -20}px)` }}>{sub}</div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 44, background: '#05091A', borderTop: `3px solid ${cor.ouro}`, overflow: 'hidden', display: 'flex' }}>
        <div style={{ flex: 'none', zIndex: 1, padding: '0 14px', display: 'flex', alignItems: 'center', background: cor.ouro, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: cor.tinta }}>ÚLTIMAS</div>
        <div style={{ whiteSpace: 'nowrap', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, lineHeight: '41px', color: '#fff', transform: `translateX(${W - f * 5}px)` }}>{(letreiro + '   •   ').repeat(4)}</div>
      </div>
    </div>
  );
};

export const GTV: React.FC<PropsGancho & { vinheta: string; selo: string; manchete: string; sub: string; letreiro: string; doc?: string; carimbo?: string; bloco?: [string, string, string] }> = ({ falas, pal, titulo, vinheta, selo, manchete, sub, letreiro, doc = 'EDITAL', carimbo = 'PUBLICADO', bloco = ['CONCURSO PÚBLICO', 'Prefeitura', 'de Palmital'] }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const liga = a.ini + 4;
  const f = frame - liga;
  const CORTE = 34;
  const p = useMola(a.ini - 10, { damping: 15, stiffness: 120 });
  const cortina = interpolate(f, [CORTE - 6, CORTE + 6], [-1, 1], limita);
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={690}>
        <div style={{ width: W + 28, transform: `perspective(2000px) translateY(${(1 - p) * 300 + Math.sin(frame / 40) * 4}px) rotateX(${(1 - p) * 30}deg) scale(${interpolate(p, [0, 1], [0.85, 1])})`, opacity: Math.min(1, p * 2) }}>
          <div style={{ width: W + 28, height: H + 28, padding: 14, borderRadius: 18, background: 'linear-gradient(180deg, #1C1F26, #0A0B0E)', boxShadow: '0 0 0 2px #2E323B, 0 50px 90px rgba(0,0,0,0.6)' }}>
            <div style={{ position: 'relative', width: W, height: H, borderRadius: 4, overflow: 'hidden', background: '#050608' }}>
              {f >= 0 && f < CORTE && <Vinheta f={f} palavra={vinheta} />}
              {f >= CORTE && <Jornal f={f - CORTE} selo={selo} manchete={manchete} sub={sub} letreiro={letreiro} doc={doc} carimbo={carimbo} bloco={bloco} />}
              {f >= CORTE - 6 && f <= CORTE + 6 && <div style={{ position: 'absolute', top: 0, bottom: 0, width: W * 1.2, left: cortina * W * 1.1 - W * 0.1, background: 'linear-gradient(90deg, transparent, #fff 25%, #fff 75%, transparent)', transform: 'skewX(-18deg)' }} />}
              {f >= 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: interpolate(f, [0, 6], [0.9, 0], limita) }} />}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.10) 0%, transparent 35%)' }} />
            </div>
          </div>
          <div style={{ width: 150, height: 34, margin: '0 auto', background: 'linear-gradient(90deg, #5A5F69, #B9BEC8, #5A5F69)' }} />
          <div style={{ width: 380, height: 14, margin: '0 auto', borderRadius: 8, background: 'linear-gradient(90deg, #5A5F69, #C9CED8, #5A5F69)', boxShadow: '0 16px 26px rgba(0,0,0,0.5)' }} />
        </div>
      </Em>
      <Dados y={1380} itens={dadosConcurso(a, pal)} />
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      <Efeito nome="whoosh" em={liga} volume={0.4} />
      <Efeito nome="ding" em={liga + 12} volume={0.5} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Calendário de mesa: as folhas voam até o dia de hoje ---------------------------------- */
export const GCalendario: React.FC<PropsGancho & { dia: number; mes?: number; faltam: string; legenda: string }> = ({ falas, pal, titulo, dia, mes = 12, faltam, legenda }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const p = useMola(a.ini - 10, { damping: 14, stiffness: 120 });
  const VOLTA = 5;
  const t0 = a.ini + 6;
  const passo = 6;
  const atual = Math.min(dia, dia - VOLTA + Math.floor(Math.max(0, frame - t0) / passo));
  const voando = frame >= t0 && atual < dia ? (frame - t0) % passo : -1;
  const chegou = t0 + VOLTA * passo;
  const pulo = useMola(chegou, { damping: 9, stiffness: 220 });
  const semana = (d: number) => DIAS_SEMANA[new Date(Date.UTC(2026, mes - 1, d)).getUTCDay()];
  const circulo = interpolate(frame, [chegou + 6, chegou + 22], [0, 1], sai);
  const Folha: React.FC<{ d: number; style?: React.CSSProperties }> = ({ d, style }) => (
    <div style={{ position: 'absolute', left: 0, top: 150, width: 600, height: 520, borderRadius: '0 0 34px 34px', background: 'linear-gradient(180deg, #FFFFFF, #F1EEE6)', display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }}>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 330, lineHeight: 1, color: cor.tinta, marginTop: 50, letterSpacing: -6 }}>{String(d).padStart(2, '0')}</div>
      <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 40, letterSpacing: 8, color: cor.muted, marginTop: -14 }}>{semana(d)}</div>
    </div>
  );
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={660}>
        <div style={{ position: 'relative', width: 600, height: 680, transform: `perspective(1800px) translateY(${(1 - p) * 700}px) rotateX(${8 + (1 - p) * 30}deg) rotate(${-3 + Math.sin(frame / 36) * 0.8}deg)`, filter: 'drop-shadow(0 50px 60px rgba(0,0,0,0.5))' }}>
          {/* páginas de baixo (espessura do bloco) */}
          {[3, 2, 1].map((k) => (
            <div key={k} style={{ position: 'absolute', left: k * 3, top: 150 + k * 8, width: 600 - k * 6, height: 520, borderRadius: '0 0 34px 34px', background: k % 2 ? '#E4DFD3' : '#EDE8DD' }} />
          ))}
          <Folha d={voando >= 0 ? atual + 1 : atual} style={{ transform: `scale(${1 + (frame >= chegou ? (1 - pulo) * 0.06 : 0)})` }} />
          {/* círculo vermelho de caneta em volta do número */}
          <svg width="600" height="520" viewBox="0 0 600 520" style={{ position: 'absolute', left: 0, top: 150 }}>
            <ellipse cx="300" cy="215" rx="230" ry="150" fill="none" stroke={VERMELHO} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circulo} transform="rotate(-6 300 215)" opacity={0.9} />
          </svg>
          {voando >= 0 ? (
            <Folha d={atual} style={{ transformOrigin: '50% 0%', transform: `rotateX(${interpolate(voando, [0, passo], [0, 110])}deg) translateY(${interpolate(voando, [0, passo], [0, -120])}px) rotate(${interpolate(voando, [0, passo], [0, -12])}deg)`, opacity: voando >= passo - 1 ? 0 : 1 }} />
          ) : null}
          {/* topo: mês e argolas */}
          <div style={{ position: 'absolute', left: 0, top: 0, width: 600, height: 160, borderRadius: '34px 34px 0 0', background: `linear-gradient(180deg, #F0353B, #B5101A)`, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 76, letterSpacing: 6, color: '#fff', paddingTop: 20 }}>
            {MESES[mes - 1]}
          </div>
          {[120, 240, 360, 480].map((x) => (
            <div key={x} style={{ position: 'absolute', left: x - 14, top: -26, width: 28, height: 70, borderRadius: 14, background: 'linear-gradient(90deg, #8D939E, #E6E9EE, #8D939E)', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
          ))}
        </div>
      </Em>
      <FaixaFaltam em={em(a, 0.6)} y={1400} faltam={faltam} legenda={legenda} destaque={pal.destaque === '#FFC233' ? cor.laranjaVivo : pal.destaque} />
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      {Array.from({ length: VOLTA }, (_, i) => (
        <Efeito key={i} nome="pop" em={t0 + i * passo} volume={0.22} />
      ))}
      <Efeito nome="ding" em={chegou} volume={0.5} />
      <Efeito nome="pop" em={em(a, 0.6)} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/** Faixa branca "FALTAM 21 DIAS · para o fim das inscrições". */
export const FaixaFaltam: React.FC<{ em: number; y: number; faltam: string; legenda: string; destaque: string }> = ({ em: t0, y, faltam, legenda, destaque }) => {
  const p = useMola(t0, { damping: 13, stiffness: 160 });
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '20px 40px 18px', borderRadius: 34, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: '0 24px 44px rgba(0,0,0,0.45)', transform: `translateY(${(1 - p) * 200}px) scale(${interpolate(p, [0, 1], [0.8, 1])})`, opacity: Math.min(1, p * 2) }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 84, lineHeight: 1, color: destaque, whiteSpace: 'nowrap', paddingTop: 8 }}>{faltam}</div>
        <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, background: '#DADDE5' }} />
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: cor.tinta, whiteSpace: 'pre-line', paddingTop: 4 }}>{legenda}</div>
      </div>
    </div>
  );
};

/* Placas de aeroporto: o número de dias vira ------------------------------------------- */
export const GPlacas: React.FC<PropsGancho & { de: number; para: number; rotulo: string; legenda: string }> = ({ falas, pal, titulo, de, para, rotulo, legenda }) => {
  const [a] = falas;
  const vira = em(a, 0.28);
  const dois = (n: number) => String(n).padStart(2, '0');
  const caixa = useMola(a.ini - 6, { damping: 14, stiffness: 120 });
  const leg = useMola(em(a, 0.5), { damping: 14, stiffness: 150 });
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={640}>
        <div style={{ padding: '36px 54px 24px', borderRadius: 50, background: 'linear-gradient(180deg, #1A1C22, #0C0D10)', boxShadow: '0 0 0 3px #2E323B, inset 0 2px 0 rgba(255,255,255,0.08), 0 60px 90px rgba(0,0,0,0.6)', transform: `translateY(${(1 - caixa) * 600}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 36, letterSpacing: 12, color: cor.ouro, marginBottom: 26 }}>FALTAM</div>
          <div style={{ display: 'flex', gap: 22 }}>
            {[0, 1].map((k) => (
              <Placa key={k} de={dois(de)[k]} para={dois(para)[k]} em={vira + k * 3} entra={a.ini - 4 + k * 3} largura={300} altura={440} />
            ))}
          </div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 84, letterSpacing: 10, color: '#fff', marginTop: 24 }}>{rotulo}</div>
        </div>
      </Em>
      <Em y={1490}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, lineHeight: 1.1, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line', opacity: Math.min(1, leg * 2), transform: `translateY(${(1 - leg) * 60}px)` }}>{legenda}</div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      <Efeito nome="ding" em={vira + 14} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/* Jornal impresso que gira e para na tela (edição extra) ----------------------------- */
const Prefeitura: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="ceuJ" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7FB4E8" />
        <stop offset="1" stopColor="#D8E9F7" />
      </linearGradient>
    </defs>
    <rect width="400" height="220" fill="url(#ceuJ)" />
    <rect y="186" width="400" height="34" fill="#5E8B4A" />
    <rect x="70" y="92" width="260" height="96" fill="#F1E6CF" />
    <polygon points="60,94 200,40 340,94" fill="#E2D2B0" />
    {[95, 140, 185, 230, 275].map((x) => (
      <rect key={x} x={x} y="102" width="14" height="84" fill="#FBF6EA" />
    ))}
    <rect x="182" y="140" width="36" height="48" fill="#7A5A3A" />
    <line x1="200" y1="40" x2="200" y2="8" stroke="#555" strokeWidth="3" />
    <rect x="200" y="8" width="34" height="20" fill="#1B8A3B" />
    <rect x="200" y="15" width="34" height="6" fill="#FFF" opacity={0.85} />
    <rect x="60" y="184" width="280" height="8" fill="#CFC2A6" />
  </svg>
);

export const GJornalImpresso: React.FC<PropsGancho & { manchete: string; data: string; chamada: string }> = ({ falas, pal, titulo, manchete, data, chamada }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const t = interpolate(frame, [a.ini - 8, a.ini + 22], [0, 1], sai);
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={650}>
        <div style={{ width: 800, padding: '28px 40px 30px', background: 'linear-gradient(180deg, #F7F3E8, #ECE6D6)', boxShadow: '0 60px 90px rgba(0,0,0,0.55)', borderRadius: 6, transform: `perspective(1800px) rotate(${(1 - t) * 900 - 3 + Math.sin(frame / 40) * 0.6}deg) scale(${interpolate(t, [0, 1], [0.08, 1])}) rotateX(${(1 - t) * 20 + 4}deg)`, opacity: t > 0 ? 1 : 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '4px solid #2D2F36', paddingBottom: 6 }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, whiteSpace: 'nowrap', color: '#2D2F36' }}>Notícias da Cidade</div>
            <div style={{ padding: '6px 14px 2px', background: VERMELHO, fontFamily: fonte.display, fontWeight: 800, fontSize: 26, whiteSpace: 'nowrap', color: '#fff' }}>EDIÇÃO EXTRA</div>
          </div>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 22, color: '#6B6558', margin: '8px 0 14px', borderBottom: '2px solid #CFC7B3', paddingBottom: 8 }}>{data}</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 70, lineHeight: 1, color: '#1E1F25', whiteSpace: 'pre-line', marginBottom: 18 }}>{manchete}</div>
          <div style={{ display: 'flex', gap: 24 }}>
            <div style={{ flex: 1.25, height: 250, borderRadius: 4, overflow: 'hidden', boxShadow: 'inset 0 0 0 2px rgba(0,0,0,0.15)' }}>
              <Prefeitura />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 30, lineHeight: 1.05, color: '#2D2F36', marginBottom: 12 }}>{chamada}</div>
              <Linhas n={7} cor="#CFC7B3" altura={9} gap={11} />
            </div>
          </div>
        </div>
      </Em>
      <Dados y={1450} itens={dadosConcurso(a, pal)} />
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.45} />
      <Efeito nome="ding" em={a.ini + 22} volume={0.45} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Quadro de cortiça: edital pregado e post-its com as datas ---------------------------- */
const POSTIT = ['#FFE066', '#FF9EC4', '#8FD3FF', '#A6F0A0'];
export const GCortica: React.FC<PropsGancho & { notas: string[] }> = ({ falas, pal, titulo, notas }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const quadro = useMola(a.ini - 8, { damping: 15, stiffness: 120 });
  const edital = useMola(a.ini + 4, { damping: 12, stiffness: 150 });
  const posicoes = [
    { x: 520, y: 70, r: 5 },
    { x: 560, y: 330, r: -4 },
    { x: 90, y: 470, r: 3 },
    { x: 520, y: 560, r: -6 },
  ];
  const quando = notas.map((_, i) => em(a, 0.3 + i * 0.2));
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={650}>
        <div style={{ position: 'relative', width: 940, height: 860, borderRadius: 26, padding: 26, background: 'linear-gradient(160deg, #A0703F, #6E4522)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.25), 0 60px 90px rgba(0,0,0,0.55)', transform: `translateY(${(1 - quadro) * 900}px) rotate(${Math.sin(frame / 50) * 0.4}deg)` }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden', background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.12), transparent 50%), repeating-radial-gradient(circle at 13px 17px, #C9965C 0 2px, #BE8A50 2px 5px), #C48F55', boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.35)' }}>
            {/* edital */}
            <div style={{ position: 'absolute', left: 60, top: 50, width: 400, height: 420, padding: '30px 30px', background: '#FBFAF6', boxShadow: '0 16px 30px rgba(0,0,0,0.35)', transform: `rotate(-4deg) translateY(${(1 - edital) * -500}px)` }}>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: cor.tinta, textAlign: 'center' }}>EDITAL</div>
              <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, color: cor.muted, textAlign: 'center', marginBottom: 20 }}>Concurso · Prefeitura de Palmital</div>
              <Linhas n={8} altura={11} gap={14} />
              <Tacha x={190} y={-14} c="#E5262B" />
            </div>
            {notas.map((n, i) => {
              const q = quando[i];
              const p = interpolate(frame, [q - 6, q + 4], [0, 1], sai);
              const pos = posicoes[i];
              return (
                <div key={n} style={{ position: 'absolute', left: pos.x, top: pos.y, width: 300, height: 250, padding: '40px 26px 20px', background: `linear-gradient(180deg, ${POSTIT[i % 4]}, ${POSTIT[i % 4]}DD)`, boxShadow: '0 18px 24px rgba(0,0,0,0.3)', transform: `rotate(${pos.r}deg) scale(${interpolate(p, [0, 1], [1.6, 1])})`, opacity: p, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 48, lineHeight: 1.02, color: cor.tinta, textAlign: 'center', whiteSpace: 'pre-line' }}>
                  {n}
                  <Tacha x={136} y={8} c={['#1D6FE0', '#15803D', '#E5262B', '#8B5CF6'][i % 4]} />
                </div>
              );
            })}
          </div>
        </div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.35} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.45} />
      ))}
      <Aviso />
    </Fundo>
  );
};

const Tacha: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 30, height: 30, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #fff8, ${c} 45%, #0006)`, boxShadow: '0 6px 8px rgba(0,0,0,0.4)' }} />
);

/* Celular com conversa de grupo -------------------------------------------------------- */
export type Mensagem = { de?: string; texto: string; eu?: boolean; frac: number };
export const GConversa: React.FC<PropsGancho & { grupo: string; mensagens: Mensagem[] }> = ({ falas, pal, titulo, grupo, mensagens }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const cel = useMola(a.ini - 10, { damping: 15, stiffness: 110 });
  const quando = mensagens.map((m) => em(a, m.frac));
  const molas = [0, 1, 2, 3, 4].map((i) => useMola(quando[i] ?? 99999, { damping: 14, stiffness: 180 })); // eslint-disable-line react-hooks/rules-of-hooks
  const alto = (m: Mensagem) => (m.de ? 30 : 0) + Math.ceil(m.texto.length / 21) * 41 + 30 + 18;
  // quantas já chegaram: o balão "digitando" aparece 14 quadros antes de cada uma
  const proxima = quando.findIndex((q) => frame < q);
  const digitando = proxima >= 0 && frame >= quando[proxima] - 14 && !mensagens[proxima].eu;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 300, top: 630, transform: `translateY(${(1 - cel) * 1000}px) perspective(1600px) rotateY(${-6 + Math.sin(frame / 40) * 2}deg)` }}>
        <div style={{ width: 600, height: 980, borderRadius: 86, padding: 16, background: 'linear-gradient(145deg, #6B6F7A 0%, #1D1F24 38%, #0E0F12 62%, #454953 100%)', boxShadow: '0 0 0 2px rgba(255,255,255,0.18) inset, 0 60px 100px rgba(0,0,0,0.55)' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 72, overflow: 'hidden', background: 'linear-gradient(180deg, #EFE9E1, #E6DED3)' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 170, background: '#1F2937', display: 'flex', alignItems: 'flex-end', padding: '0 30px 22px', gap: 18 }}>
              <div style={{ width: 74, height: 74, borderRadius: '50%', background: `linear-gradient(180deg, ${cor.laranjaVivo}, ${cor.laranja})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icone d="M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM21 19v-1a3 3 0 0 0-3-3M3 19v-1a3 3 0 0 1 3-3" tamanho={44} />
              </div>
              <div>
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: '#fff', lineHeight: 1 }}>{grupo}</div>
                <div style={{ fontFamily: fonte.corpo, fontWeight: 700, fontSize: 22, color: 'rgba(255,255,255,0.65)' }}>{digitando ? 'digitando…' : 'online'}</div>
              </div>
            </div>
            <div style={{ position: 'absolute', left: 206 + 16, top: 24 - 16, width: 116, height: 34, borderRadius: 17, background: '#000' }} />
            {/* balões: os novos entram por baixo e empurram os antigos pra cima */}
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 124, height: 640 }}>
              {mensagens.map((m, i) => {
                if (frame < quando[i]) return null;
                const sobe = mensagens.slice(i + 1).reduce((s, x, k) => s + molas[i + 1 + k] * alto(x), 0);
                const p = molas[i];
                return (
                  <div key={i} style={{ position: 'absolute', bottom: sobe, [m.eu ? 'right' : 'left']: 24, maxWidth: 440, padding: '14px 22px 16px', borderRadius: m.eu ? '28px 28px 6px 28px' : '28px 28px 28px 6px', background: m.eu ? '#FFE3CC' : '#FFFFFF', boxShadow: '0 4px 10px rgba(0,0,0,0.12)', transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`, transformOrigin: m.eu ? '100% 100%' : '0% 100%', opacity: Math.min(1, p * 2) }}>
                    {m.de ? <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, color: ['#C2410C', '#1D6FE0', '#15803D', '#8B5CF6'][i % 4] }}>{m.de}</div> : null}
                    <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 34, lineHeight: 1.2, color: cor.tinta }}>{m.texto}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ position: 'absolute', left: 20, right: 20, bottom: 26, height: 76, borderRadius: 38, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: fonte.corpo, fontWeight: 700, fontSize: 28, color: '#9CA3AF' }}>Mensagem</div>
          </div>
        </div>
      </div>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.4} />
      ))}
      <Aviso />
    </Fundo>
  );
};

/* Navegador: a busca é digitada e os resultados aparecem ------------------------------- */
export const GBusca: React.FC<PropsGancho & { consulta: string; resultados: { titulo: string; texto: string }[] }> = ({ falas, pal, titulo, consulta, resultados }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const jan = useMola(a.ini - 10, { damping: 15, stiffness: 120 });
  const dig0 = a.ini + 6;
  const dig1 = em(a, 0.42);
  const letras = Math.round(interpolate(frame, [dig0, dig1], [0, consulta.length], limita));
  const clique = dig1 + 6;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={660}>
        <div style={{ width: 960, borderRadius: 34, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 60px 100px rgba(0,0,0,0.55)', transform: `perspective(1800px) translateY(${(1 - jan) * 700}px) rotateX(${(1 - jan) * 20 + 3}deg)` }}>
          <div style={{ height: 70, background: '#E9ECF1', display: 'flex', alignItems: 'center', gap: 12, padding: '0 26px' }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
              <div key={c} style={{ width: 20, height: 20, borderRadius: '50%', background: c }} />
            ))}
            <div style={{ flex: 1, marginLeft: 20, height: 40, borderRadius: 20, background: '#fff' }} />
          </div>
          <div style={{ padding: '40px 40px 46px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, height: 104, borderRadius: 52, padding: '0 34px', border: '3px solid #DADDE5', boxShadow: frame >= clique ? '0 6px 18px rgba(0,0,0,0.12)' : 'none' }}>
              <Icone d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5" cor="#6B7079" tamanho={46} />
              <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 40, color: cor.tinta, whiteSpace: 'nowrap', overflow: 'hidden' }}>
                {consulta.slice(0, letras)}
                <span style={{ opacity: Math.floor(frame / 8) % 2 && frame < clique ? 1 : 0, color: cor.azul }}>|</span>
              </div>
            </div>
            <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 26 }}>
              {resultados.map((r, i) => {
                const p = interpolate(frame, [clique + 4 + i * 7, clique + 14 + i * 7], [0, 1], sai);
                return (
                  <div key={r.titulo} style={{ opacity: p, transform: `translateY(${(1 - p) * 40}px)`, padding: i === 0 ? '18px 22px' : '0 22px', borderRadius: 22, background: i === 0 ? '#FFF4EC' : 'transparent', border: i === 0 ? `3px solid ${cor.laranjaVivo}` : '3px solid transparent' }}>
                    <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: '#1A4FBF' }}>{r.titulo}</div>
                    <div style={{ fontFamily: fonte.corpo, fontWeight: 700, fontSize: 28, lineHeight: 1.25, color: '#4B5060' }}>{r.texto}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      <Efeito nome="pop" em={clique} volume={0.45} />
      <Dados y={1400} itens={dadosConcurso(a, pal)} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Envelope que abre (ou caixa de presente) e a carta sobe ------------------------------- */
export const GEnvelope: React.FC<PropsGancho & { tipo?: 'envelope' | 'presente'; cabecalho: string; linhas: string[] }> = ({ falas, pal, titulo, tipo = 'envelope', cabecalho, linhas }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const chega = useMola(a.ini - 10, { damping: 14, stiffness: 120 });
  const abre = interpolate(frame, [a.ini + 10, a.ini + 24], [0, 1], sai);
  const sobe = useMola(a.ini + 22, { damping: 14, stiffness: 110 });
  const presente = tipo === 'presente';
  // a carta só aparece da base do envelope para cima
  const Carta = (
    <div style={{ position: 'absolute', left: 0, right: 0, top: -900, bottom: 12, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 60, top: 940, width: 600, height: 640, padding: '44px 46px', borderRadius: 18, background: 'linear-gradient(180deg, #FFFFFF, #F6F3EC)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', transform: `translateY(${interpolate(sobe, [0, 1], [380, -330])}px)` }}>
      <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: 6, color: cor.laranja }}>{cabecalho}</div>
      <div style={{ height: 4, width: 90, borderRadius: 2, background: cor.laranjaVivo, margin: '14px 0 26px' }} />
      {linhas.map((l, i) => {
        const p = interpolate(frame, [em(a, 0.45 + i * 0.13), em(a, 0.45 + i * 0.13) + 10], [0, 1], sai);
        return (
          <div key={l} style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 22, opacity: p, transform: `translateX(${(1 - p) * 30}px)` }}>
            <div style={{ flex: 'none', width: 46, height: 46, borderRadius: 14, background: cor.verde, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icone d={ICONES.check} tamanho={30} traco={3.4} />
            </div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 44, lineHeight: 1.05, color: cor.tinta, paddingTop: 4 }}>{l}</div>
          </div>
        );
      })}
    </div>
    </div>
  );
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 360, top: 960, width: 720, height: 480, transform: `translateY(${(1 - chega) * 900}px) rotate(${(1 - chega) * 10 + Math.sin(frame / 40) * 0.8}deg)` }}>
        {presente ? (
          <>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(180deg, #E5262B, #9E1A16)', boxShadow: '0 50px 80px rgba(0,0,0,0.5)' }} />
            {Carta}
            <div style={{ position: 'absolute', left: 0, right: 0, top: 120, bottom: 0, borderRadius: '0 0 24px 24px', background: 'linear-gradient(180deg, #E5262B, #B3161C)', boxShadow: 'inset 0 6px 0 rgba(255,255,255,0.15)' }} />
            <div style={{ position: 'absolute', left: 330, top: 120, width: 60, bottom: 0, background: 'linear-gradient(90deg, #E8B21C, #FFD54A, #E8B21C)' }} />
            {/* tampa que salta */}
            <div style={{ position: 'absolute', left: -20, top: -10, width: 760, height: 130, borderRadius: 20, background: 'linear-gradient(180deg, #F0353B, #C0161C)', boxShadow: '0 16px 24px rgba(0,0,0,0.35)', transform: `translate(${abre * 900}px, ${-abre * 160}px) rotate(${abre * 40}deg)`, opacity: abre >= 1 ? 0 : 1, zIndex: 5 }}>
              <div style={{ position: 'absolute', left: 350, top: 0, width: 60, height: '100%', background: 'linear-gradient(90deg, #E8B21C, #FFD54A, #E8B21C)' }} />
              <div style={{ position: 'absolute', left: 300, top: -70, width: 160, height: 90 }}>
                <div style={{ position: 'absolute', left: 0, top: 10, width: 80, height: 70, borderRadius: '50% 10% 50% 50%', border: '16px solid #FFD54A', transform: 'rotate(-20deg)' }} />
                <div style={{ position: 'absolute', right: 0, top: 10, width: 80, height: 70, borderRadius: '10% 50% 50% 50%', border: '16px solid #FFD54A', transform: 'rotate(20deg)' }} />
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 20, background: 'linear-gradient(180deg, #F4E9D4, #E6D6B8)', boxShadow: '0 50px 80px rgba(0,0,0,0.5)' }} />
            {/* aba de trás, que abre para cima */}
            <svg width="720" height="300" viewBox="0 0 720 300" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50% 0%', transform: `rotateX(${abre * 180}deg)`, zIndex: abre > 0.5 ? 0 : 3 }}>
              <polygon points="0,0 720,0 360,270" fill={abre > 0.5 ? '#D9C7A3' : '#EADBBE'} />
            </svg>
            {Carta}
            <svg width="720" height="480" viewBox="0 0 720 480" style={{ position: 'absolute', left: 0, top: 0 }}>
              <polygon points="0,0 360,250 720,0 720,480 0,480" fill="#EFE3CA" />
              <polyline points="0,480 360,230 720,480" fill="none" stroke="#D6C29C" strokeWidth="4" />
            </svg>
            <div style={{ position: 'absolute', left: 300, top: 214, width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #F0484D, #9E1A16)', boxShadow: '0 8px 14px rgba(0,0,0,0.35)', opacity: 1 - abre, transform: `scale(${1 + abre * 0.4})`, zIndex: 4 }} />
          </>
        )}
      </div>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      <Efeito nome="pop" em={a.ini + 10} volume={0.45} />
      <Efeito nome="whoosh" em={a.ini + 22} volume={0.3} />
      {linhas.map((_, i) => (
        <Efeito key={i} nome="pop" em={em(a, 0.45 + i * 0.13)} volume={0.3} />
      ))}
      <Aviso />
    </Fundo>
  );
};

/* Painel de partidas (aeroporto): letras que giram até assentar ------------------------ */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/';
const Letras: React.FC<{ texto: string; assenta: number; cor?: string; tam?: number }> = ({ texto, assenta, cor: c = '#FFD54A', tam = 40 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[...texto].map((ch, i) => {
        const fim = assenta + i * 1.5;
        const mostra = ch === ' ' || frame >= fim ? ch : frame < assenta - 20 ? ' ' : ABC[Math.floor(random(`${i}-${Math.floor(frame / 2)}`) * ABC.length)];
        return (
          <div key={i} style={{ position: 'relative', width: tam * 0.78, height: tam * 1.3, borderRadius: 5, background: 'linear-gradient(180deg, #23262D 49%, #17191E 51%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: tam, color: c, paddingTop: 2 }}>
            {mostra}
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: 'rgba(0,0,0,0.6)' }} />
          </div>
        );
      })}
    </div>
  );
};

export const GPartidas: React.FC<PropsGancho & { linhas: { destino: string; data: string; status: string; corStatus?: string }[] }> = ({ falas, pal, titulo, linhas }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const painel = useMola(a.ini - 10, { damping: 15, stiffness: 120 });
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={700}>
        <div style={{ width: 1000, padding: '30px 26px 36px', borderRadius: 30, background: 'linear-gradient(180deg, #101217, #07080A)', boxShadow: '0 0 0 4px #2B2F37, 0 60px 100px rgba(0,0,0,0.6)', transform: `perspective(1800px) translateY(${(1 - painel) * 700}px) rotateX(${(1 - painel) * 25 + 6}deg)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22, padding: '0 6px' }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#FFD54A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icone d="M2 16l20-6-2-3-7 2-6-6-2 1 4 6-5 2-2-2-2 1z" cor={cor.tinta} tamanho={40} traco={2.2} />
            </div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 54, letterSpacing: 4, color: '#FFD54A', paddingTop: 6 }}>PARTIDAS</div>
            <div style={{ marginLeft: 'auto', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, color: 'rgba(255,255,255,0.6)' }}>Palmital · SP</div>
          </div>
          <div style={{ display: 'flex', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, letterSpacing: 3, color: 'rgba(255,255,255,0.45)', padding: '0 6px 10px', borderBottom: '2px solid #2B2F37', marginBottom: 18 }}>
            <span style={{ width: 400 }}>DESTINO</span>
            <span style={{ width: 200 }}>DATA</span>
            <span>STATUS</span>
          </div>
          {linhas.map((l, i) => {
            const t = em(a, 0.12 + i * 0.18);
            return (
              <div key={l.destino} style={{ display: 'flex', alignItems: 'center', padding: '26px 6px', borderBottom: '2px solid #1B1E24' }}>
                <div style={{ width: 400 }}>
                  <Letras texto={l.destino} assenta={t} tam={42} />
                </div>
                <div style={{ width: 200 }}>
                  <Letras texto={l.data} assenta={t + 6} tam={40} cor="#fff" />
                </div>
                <div style={{ opacity: frame >= t + 18 ? 1 : 0, padding: '8px 16px 4px', borderRadius: 10, background: l.corStatus ?? '#15803D', fontFamily: fonte.display, fontWeight: 800, fontSize: 30, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${frame >= t + 18 ? 1 + Math.max(0, 1 - (frame - t - 18) / 6) * 0.2 : 1})`, boxShadow: l.corStatus === VERMELHO && Math.floor(frame / 10) % 2 ? `0 0 24px ${VERMELHO}` : 'none' }}>
                  {l.status}
                </div>
              </div>
            );
          })}
        </div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      {linhas.map((_, i) => (
        <Efeito key={i} nome="pop" em={em(a, 0.12 + i * 0.18) + 18} volume={0.4} />
      ))}
      <Dados y={1330} itens={dadosConcurso(a, pal)} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Outdoor na estrada à noite: os refletores acendem ------------------------------------ */
export const GOutdoor: React.FC<PropsGancho & { linha1: string; linha2: string; rodape: string; sobre?: string }> = ({ falas, pal, titulo, linha1, linha2, rodape, sobre = 'CONCURSO DE PALMITAL' }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const acende = a.ini + 14;
  const luz = interpolate(frame, [acende, acende + 3, acende + 5, acende + 7, acende + 12], [0, 1, 0.3, 1, 1], limita);
  const zoom = interpolate(frame, [a.ini - 10, a.fim], [0.92, 1.04], limita);
  return (
    <Fundo p={pal}>
      {/* céu com estrelas e chão */}
      {Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: random(`ex${i}`) * 1080, top: 120 + random(`ey${i}`) * 700, width: 3, height: 3, borderRadius: '50%', background: '#fff', opacity: 0.25 + 0.5 * Math.abs(Math.sin(frame / 20 + i)) }} />
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1360, bottom: 0, background: 'linear-gradient(180deg, #0B0D12, #050608)' }} />
      <div style={{ position: 'absolute', left: -200, right: -200, top: 1440, height: 120, background: '#1A1C22', transform: 'perspective(600px) rotateX(60deg)' }} />
      {[0, 1, 2].map((k) => {
        const x = ((frame * 22 + k * 520) % 1700) - 300;
        return <div key={k} style={{ position: 'absolute', left: x, top: 1466 + k * 10, width: 160, height: 6, borderRadius: 3, background: k % 2 ? 'linear-gradient(90deg, transparent, #FF4D4D)' : 'linear-gradient(90deg, transparent, #FFF3C4)', opacity: 0.8 }} />;
      })}
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 480, top: 700, width: 960, transform: `scale(${zoom})`, transformOrigin: '50% 100%' }}>
        {/* refletores e fachos */}
        {[200, 480, 760].map((x) => (
          <React.Fragment key={x}>
            <div style={{ position: 'absolute', left: x - 120, top: -40, width: 240, height: 520, background: 'linear-gradient(180deg, rgba(255,244,200,0.45), transparent 80%)', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', opacity: luz * 0.6 }} />
            <div style={{ position: 'absolute', left: x - 30, top: -64, width: 60, height: 28, borderRadius: 8, background: '#2B2F37' }} />
            <div style={{ position: 'absolute', left: x - 20, top: -40, width: 40, height: 10, borderRadius: 5, background: '#FFF4C8', opacity: luz, boxShadow: `0 0 30px rgba(255,244,200,${luz})` }} />
          </React.Fragment>
        ))}
        <div style={{ position: 'relative', height: 500, borderRadius: 14, border: '14px solid #2B2F37', background: `linear-gradient(135deg, ${cor.laranjaVivo}, ${cor.laranja})`, overflow: 'hidden', filter: `brightness(${0.25 + luz * 0.75})` }}>
          <div style={{ position: 'absolute', right: -120, top: -120, width: 460, height: 460, borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
          <div style={{ position: 'absolute', left: 54, top: 56, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, letterSpacing: 6, color: 'rgba(255,255,255,0.85)' }}>{sobre}</div>
          <div style={{ position: 'absolute', left: 50, top: 110, fontFamily: fonte.display, fontWeight: 800, fontSize: 120, lineHeight: 0.98, color: '#fff', textShadow: '0 8px 0 rgba(0,0,0,0.12)' }}>
            {linha1}
            <br />
            <span style={{ color: '#FFE08A' }}>{linha2}</span>
          </div>
          <div style={{ position: 'absolute', left: 54, bottom: 40, padding: '10px 24px 6px', borderRadius: 999, background: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 36, color: cor.laranja }}>{rodape}</div>
        </div>
        {[220, 740].map((x) => (
          <div key={x} style={{ position: 'absolute', left: x - 18, top: 500, width: 36, height: 300, background: 'linear-gradient(90deg, #1F2228, #3A3F48, #1F2228)' }} />
        ))}
      </div>
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.3} />
      <Efeito nome="ding" em={acende} volume={0.5} />
      <Aviso />
    </Fundo>
  );
};

/* Ampulheta: vira e a areia começa a correr ------------------------------------------- */
export const GAmpulheta: React.FC<PropsGancho & { faltam: string; legenda: string }> = ({ falas, pal, titulo, faltam, legenda }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const entra = useMola(a.ini - 10, { damping: 14, stiffness: 120 });
  const gira = interpolate(frame, [a.ini, a.ini + 18], [180, 0], sai);
  const areia = interpolate(frame, [a.ini + 18, a.fim + 60], [0, 0.7], limita);
  const filete = frame > a.ini + 18;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={650}>
        <div style={{ transform: `translateY(${(1 - entra) * 800}px) rotate(${gira}deg)`, filter: 'drop-shadow(0 50px 60px rgba(0,0,0,0.5))' }}>
          <svg width="520" height="720" viewBox="0 0 260 360">
            <defs>
              <linearGradient id="madeira" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#6E3F1C" />
                <stop offset="0.5" stopColor="#B9783F" />
                <stop offset="1" stopColor="#6E3F1C" />
              </linearGradient>
              <linearGradient id="vidro" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="rgba(255,255,255,0.25)" />
                <stop offset="0.3" stopColor="rgba(255,255,255,0.05)" />
                <stop offset="1" stopColor="rgba(255,255,255,0.18)" />
              </linearGradient>
              <clipPath id="cima">
                <path d="M50 30 H210 C210 110 140 150 132 178 H128 C120 150 50 110 50 30Z" />
              </clipPath>
              <clipPath id="baixo">
                <path d="M128 182 H132 C140 210 210 250 210 330 H50 C50 250 120 210 128 182Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#cima)">
              <rect x="40" y={30 + 148 * areia} width="180" height="160" fill="#F2B544" />
            </g>
            <g clipPath="url(#baixo)">
              <path d={`M40 330 L40 ${330 - 140 * areia} Q130 ${300 - 170 * areia} 220 ${330 - 140 * areia} L220 330Z`} fill="#F2B544" />
            </g>
            {filete ? <rect x="129" y="176" width="2.4" height={150 - 140 * areia} fill="#F2B544" /> : null}
            <path d="M50 30 H210 C210 110 140 150 132 180 C140 210 210 250 210 330 H50 C50 250 120 210 128 180 C120 150 50 110 50 30Z" fill="url(#vidro)" stroke="rgba(255,255,255,0.55)" strokeWidth="3" />
            <rect x="24" y="8" width="212" height="24" rx="8" fill="url(#madeira)" />
            <rect x="24" y="328" width="212" height="24" rx="8" fill="url(#madeira)" />
            {[34, 216].map((x) => (
              <rect key={x} x={x} y="30" width="10" height="300" rx="4" fill="url(#madeira)" />
            ))}
          </svg>
        </div>
      </Em>
      <FaixaFaltam em={em(a, 0.55)} y={1420} faltam={faltam} legenda={legenda} destaque={pal.destaque === '#FFC233' || pal.destaque === '#FFD54A' ? cor.laranjaVivo : pal.destaque} />
      <Efeito nome="whoosh" em={a.ini} volume={0.4} />
      <Efeito nome="pop" em={em(a, 0.55)} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/* Semáforo de largada: vermelho, amarelo, verde — valendo! ----------------------------- */
export const GLargada: React.FC<PropsGancho & { grito: string; legenda: string }> = ({ falas, pal, titulo, grito, legenda }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const entra = useMola(a.ini - 10, { damping: 15, stiffness: 130 });
  const luzes = [em(a, 0.12), em(a, 0.26), em(a, 0.4)];
  const verde = frame >= luzes[2];
  const grit = useMola(luzes[2] + 2, { damping: 9, stiffness: 200 });
  const leg = useMola(em(a, 0.62), { damping: 14, stiffness: 150 });
  const cores3 = ['#FF3B30', '#FFCC00', '#34C759'];
  return (
    <Fundo p={pal}>
      {verde
        ? Array.from({ length: 10 }, (_, i) => {
            const y = 640 + random(`ly${i}`) * 900;
            const x = (((frame - luzes[2]) * (40 + random(`lv${i}`) * 40) + random(`lx${i}`) * 1400) % 1600) - 300;
            return <div key={i} style={{ position: 'absolute', left: 1080 - x, top: y, width: 220, height: 5, borderRadius: 3, background: 'linear-gradient(90deg, rgba(255,255,255,0.5), transparent)' }} />;
          })
        : null}
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 150, top: 650, transform: `translateY(${(1 - entra) * -900}px)` }}>
        <div style={{ width: 300, padding: '34px 0', borderRadius: 60, background: 'linear-gradient(90deg, #1A1C22, #2E323B, #1A1C22)', boxShadow: '0 50px 80px rgba(0,0,0,0.55)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
          {cores3.map((c, i) => {
            const acesa = verde ? i === 2 : frame >= luzes[i];
            return <div key={c} style={{ width: 180, height: 180, borderRadius: '50%', background: acesa ? `radial-gradient(circle at 40% 35%, #fff, ${c} 35%, ${c}AA)` : `radial-gradient(circle at 40% 35%, ${c}55, ${c}22)`, boxShadow: acesa ? `0 0 70px ${c}, inset 0 -8px 0 rgba(0,0,0,0.2)` : 'inset 0 6px 12px rgba(0,0,0,0.6)' }} />;
          })}
        </div>
      </div>
      <Em y={1265}>
        <div style={{ padding: '10px 50px 2px', borderRadius: 30, background: 'linear-gradient(180deg, #4ADE80, #16A34A)', boxShadow: '0 12px 0 #0F5F2D, 0 30px 50px rgba(0,0,0,0.4)', fontFamily: fonte.display, fontWeight: 800, fontSize: 110, color: '#fff', transform: `scale(${grit}) rotate(${(1 - grit) * -10 - 3}deg)`, opacity: Math.min(1, grit * 3) }}>{grito}</div>
      </Em>
      <Em y={1520}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.1, opacity: Math.min(1, leg * 2), transform: `translateY(${(1 - leg) * 50}px)` }}>{legenda}</div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      {luzes.map((l, i) => (
        <Efeito key={l} nome={i === 2 ? 'ding' : 'pop'} em={l} volume={0.45} />
      ))}
      <Aviso />
    </Fundo>
  );
};
