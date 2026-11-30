import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Aviso, Em, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { Cabeca } from '../campanha/Cabeca';
import { cor, fonte } from '../tema';
import { Fundo, Icone, ICONES, Marca, marcas, Paleta, sai } from './base';

// Cenas do meio do kit "Saiu o concurso": como se preparar. Cada uma recebe a paleta e o título.
export type PropsMeio = PropsCena & { pal: Paleta; titulo: string };
const CORES = [cor.azul, cor.laranjaVivo, cor.verde, cor.roxo];
const cabeca = (titulo: string, ini: number, pal: Paleta) => <Cabeca texto={titulo} em={ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />;
const pops = (qs: number[], vol = 0.4) => qs.map((q) => <Efeito key={q} nome="pop" em={q} volume={vol} />);
const cartaoBranco: React.CSSProperties = { background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.05), 0 40px 70px rgba(0,0,0,0.45)' };

/* Três cartas que viram com os passos ------------------------------------------------ */
export const MCartas: React.FC<PropsMeio & { cartas: { t: string; icone: string }[] }> = ({ falas, pal, titulo, cartas }) => {
  const frame = useCurrentFrame();
  const qs = marcas(falas, cartas.length, 0.2, 0.8);
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <div style={{ position: 'absolute', left: 0, top: 800, width: 1080, display: 'flex', justifyContent: 'center', gap: 34 }}>
        {cartas.map((c, i) => (
          <Carta key={c.t} i={i} t={c.t} icone={c.icone} em={qs[i]} frame={frame} />
        ))}
      </div>
      {pops(qs)}
      <Aviso />
    </Fundo>
  );
};

const Carta: React.FC<{ i: number; t: string; icone: string; em: number; frame: number }> = ({ i, t, icone, em: t0, frame }) => {
  const p = useMola(t0, { damping: 13, stiffness: 110 });
  const ok = useMola(t0 + 16, { damping: 9, stiffness: 220 });
  const giro = interpolate(p, [0, 1], [180, 0]);
  const c = CORES[i % 4];
  return (
    <div style={{ width: 300, height: 470, transform: `perspective(1400px) rotateY(${giro}deg) translateY(${Math.sin(frame / 20 + i * 2) * 10 + (1 - p) * -120}px)`, opacity: Math.min(1, p * 3) }}>
      {giro < 90 ? (
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 40, ...cartaoBranco, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 50 }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: 4, color: cor.muted }}>PASSO {i + 1}</div>
          <div style={{ marginTop: 22, width: 150, height: 150, borderRadius: 44, background: `radial-gradient(circle at 35% 25%, ${c}AA, ${c})`, boxShadow: 'inset 0 4px 0 rgba(255,255,255,0.35), inset 0 -8px 0 rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icone d={ICONES[icone] ?? icone} tamanho={92} traco={2} />
          </div>
          <div style={{ marginTop: 30, fontFamily: fonte.display, fontWeight: 800, fontSize: 46, lineHeight: 1.02, color: cor.tinta, textAlign: 'center', whiteSpace: 'pre-line' }}>{t}</div>
          <div style={{ position: 'absolute', right: -18, top: -18, width: 80, height: 80, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #4ADE80, #15803D)', border: '5px solid #fff', transform: `scale(${ok})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icone d={ICONES.check} tamanho={44} traco={3.6} />
          </div>
        </div>
      ) : (
        <div style={{ width: '100%', height: '100%', borderRadius: 40, background: `repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 14px, transparent 14px 28px), linear-gradient(160deg, ${cor.laranjaVivo}, ${cor.laranja})`, border: '8px solid #fff', boxShadow: '0 40px 60px rgba(0,0,0,0.45)' }} />
      )}
    </div>
  );
};

/* Lista de tarefas que se completa ------------------------------------------------------ */
export const MChecklist: React.FC<PropsMeio & { painel: string; tarefas: string[] }> = ({ falas, pal, titulo, painel, tarefas }) => {
  const frame = useCurrentFrame();
  const entra = useMola(falas[0].ini - 6, { damping: 14, stiffness: 120 });
  const qs = marcas(falas, tarefas.length, 0.25, 0.85);
  const n = tarefas.length;
  const pct = interpolate(frame, qs.flatMap((q, i) => [q, q + 10]), qs.flatMap((_, i) => [(i / n) * 100, ((i + 1) / n) * 100]), limita);
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <Em y={700}>
        <div style={{ width: 920, padding: '36px 34px 40px', borderRadius: 50, ...cartaoBranco, transform: `perspective(1600px) rotateX(${(1 - entra) * 40 + 4}deg) scale(${interpolate(entra, [0, 1], [0.6, 1])})`, opacity: Math.min(1, entra * 2) }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: cor.tinta }}>{painel}</div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: pct >= 100 ? '#16A34A' : cor.laranja }}>{Math.round(pct)}%</div>
          </div>
          <div style={{ height: 26, borderRadius: 13, background: '#E7E3F3', overflow: 'hidden', marginBottom: 30 }}>
            <div style={{ width: `${pct}%`, height: '100%', borderRadius: 13, background: `linear-gradient(90deg, ${cor.laranjaVivo}, #16A34A)` }} />
          </div>
          {tarefas.map((t, i) => {
            const ok = useMola(qs[i], { damping: 10, stiffness: 220 }); // eslint-disable-line react-hooks/rules-of-hooks
            const feito = frame >= qs[i];
            return (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '20px 22px', marginBottom: 18, borderRadius: 28, background: feito ? '#E9F8EE' : '#F4F5F8', border: `3px solid ${feito ? '#86E0A6' : '#E2E4EA'}` }}>
                <div style={{ flex: 'none', width: 64, height: 64, borderRadius: 20, border: feito ? 'none' : '4px solid #C9CDD6', background: feito ? 'linear-gradient(180deg, #4ADE80, #16A34A)' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${feito ? ok : 1})` }}>
                  {feito ? <Icone d={ICONES.check} tamanho={42} traco={3.6} /> : null}
                </div>
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, lineHeight: 1.05, color: cor.tinta, whiteSpace: 'nowrap', paddingTop: 4 }}>{t}</div>
              </div>
            );
          })}
        </div>
      </Em>
      {pops(qs, 0.45)}
      <Efeito nome="ding" em={qs[qs.length - 1] + 8} volume={0.4} />
      <Aviso />
    </Fundo>
  );
};

/* Escada: cada degrau é um passo, a bandeira no topo ----------------------------------- */
export const MEscada: React.FC<PropsMeio & { degraus: string[]; topo: string }> = ({ falas, pal, titulo, degraus, topo }) => {
  const frame = useCurrentFrame();
  const n = degraus.length;
  const qs = marcas(falas, n + 1, 0.12, 0.88);
  const ALT = 150;
  const LARG = 230;
  const x0 = 540 - (LARG * (n + 1)) / 2;
  const base = 1560;
  // bolinha que pula de degrau em degrau
  const k = interpolate(frame, qs.flatMap((q) => [q, q + 10]), qs.flatMap((_, i) => [i, i + 1]).map((v) => v - 1), limita);
  const salto = Math.abs(Math.sin((k % 1) * Math.PI)) * 60;
  const bx = x0 + (Math.max(0, k) + 0.5) * LARG;
  const by = base - (Math.max(0, k) + 1) * ALT - 40 - salto;
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      {[...degraus, topo].map((d, i) => {
        const p = useMola(qs[i] - 8, { damping: 14, stiffness: 150 }); // eslint-disable-line react-hooks/rules-of-hooks
        const ult = i === n;
        const c = ult ? cor.ouro : CORES[i % 4];
        return (
          <div key={d} style={{ position: 'absolute', left: x0 + i * LARG, top: base - (i + 1) * ALT, width: LARG - 8, height: (i + 1) * ALT, borderRadius: '24px 24px 0 0', background: `linear-gradient(180deg, ${c}, ${c}CC)`, boxShadow: 'inset 0 6px 0 rgba(255,255,255,0.35), 0 30px 50px rgba(0,0,0,0.4)', transformOrigin: '50% 100%', transform: `scaleY(${p})`, display: 'flex', justifyContent: 'center' }}>
            <div style={{ marginTop: 22, fontFamily: fonte.display, fontWeight: 800, fontSize: 34, lineHeight: 1.02, color: ult ? cor.tinta : '#fff', textAlign: 'center', whiteSpace: 'pre-line', opacity: p > 0.8 ? 1 : 0 }}>{d}</div>
          </div>
        );
      })}
      <svg width="90" height="120" viewBox="0 0 90 120" style={{ position: 'absolute', left: x0 + n * LARG + LARG / 2 - 30, top: base - (n + 1) * ALT - 120 }}>
        <line x1="10" y1="4" x2="10" y2="120" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d={`M12 8 Q45 ${0 + Math.sin(frame / 6) * 6} 80 14 L80 54 Q45 ${46 + Math.sin(frame / 6) * 6} 12 48Z`} fill="#E5262B" />
      </svg>
      {k >= 0 ? <div style={{ position: 'absolute', left: bx - 34, top: by, width: 68, height: 68, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #fff, ${cor.laranjaVivo} 45%, ${cor.laranja})`, boxShadow: '0 14px 20px rgba(0,0,0,0.4)' }} /> : null}
      {pops(qs)}
      <Aviso />
    </Fundo>
  );
};

/* Agenda da semana: um bloco de estudo por dia ------------------------------------------ */
export const MAgenda: React.FC<PropsMeio & { bloco: string; rodape: string }> = ({ falas, pal, titulo, bloco, rodape }) => {
  const frame = useCurrentFrame();
  const entra = useMola(falas[0].ini - 6, { damping: 14, stiffness: 120 });
  const dias = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
  const ini = falas[0].ini + 10;
  const fim = falas[falas.length - 1].fim - 20;
  const qs = dias.map((_, i) => Math.round(ini + ((fim - ini) * i) / 7));
  const rod = useMola(fim, { damping: 13, stiffness: 160 });
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <Em y={680}>
        <div style={{ width: 960, padding: '30px 26px 34px', borderRadius: 44, ...cartaoBranco, transform: `translateY(${(1 - entra) * 700}px)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22, paddingLeft: 10 }}>
            <Marca icone="calendario" tamanho={60} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: cor.tinta, paddingTop: 6 }}>Minha semana</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12 }}>
            {dias.map((d, i) => {
              const p = interpolate(frame, [qs[i], qs[i] + 8], [0, 1], sai);
              return (
                <div key={d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, color: cor.muted }}>{d}</div>
                  <div style={{ position: 'relative', width: '100%', height: 420, borderRadius: 20, background: '#F1F2F6', overflow: 'hidden' }}>
                    {[0, 1, 2, 3, 4].map((h) => (
                      <div key={h} style={{ position: 'absolute', left: 0, right: 0, top: 70 + h * 80, height: 2, background: '#E2E4EA' }} />
                    ))}
                    <div style={{ position: 'absolute', left: 8, right: 8, top: 150, height: 110, borderRadius: 16, background: `linear-gradient(180deg, ${cor.laranjaVivo}, ${cor.laranja})`, transform: `scale(${p})`, opacity: p, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icone d={ICONES.check} tamanho={46} traco={3.4} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: cor.laranjaVivo }} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 42, color: cor.tinta, paddingTop: 4 }}>{bloco}</div>
          </div>
        </div>
      </Em>
      <Em y={1500}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: '#fff', whiteSpace: 'nowrap', opacity: Math.min(1, rod * 2), transform: `translateY(${(1 - rod) * 60}px)` }}>{rodape}</div>
      </Em>
      {pops(qs, 0.25)}
      <Aviso />
    </Fundo>
  );
};

/* Gráfico de barras: o progresso de semana a semana ----------------------------------- */
export const MGrafico: React.FC<PropsMeio & { barras: number[]; rotulos: string[]; legenda: string }> = ({ falas, pal, titulo, barras, rotulos, legenda }) => {
  const frame = useCurrentFrame();
  const entra = useMola(falas[0].ini - 6, { damping: 14, stiffness: 120 });
  const qs = marcas(falas, barras.length, 0.15, 0.8);
  const max = Math.max(...barras);
  const ALT = 560;
  const ultima = qs[qs.length - 1] + 14;
  const seta = interpolate(frame, [ultima, ultima + 16], [0, 1], sai);
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <Em y={680}>
        <div style={{ position: 'relative', width: 940, height: 840, padding: '34px 40px', borderRadius: 44, ...cartaoBranco, transform: `translateY(${(1 - entra) * 700}px)` }}>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: cor.tinta }}>{legenda}</div>
          <div style={{ position: 'absolute', left: 60, right: 60, bottom: 110, height: ALT, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            {[0.25, 0.5, 0.75, 1].map((g) => (
              <div key={g} style={{ position: 'absolute', left: 0, right: 0, bottom: g * ALT, height: 2, background: '#E2E4EA' }} />
            ))}
            {barras.map((b, i) => {
              const p = interpolate(frame, [qs[i], qs[i] + 14], [0, 1], sai);
              return (
                <div key={i} style={{ position: 'relative', width: 120, height: (b / max) * ALT * p, borderRadius: '20px 20px 0 0', background: `linear-gradient(180deg, ${i === barras.length - 1 ? '#4ADE80' : cor.laranjaVivo}, ${i === barras.length - 1 ? '#15803D' : cor.laranja})`, boxShadow: 'inset 0 4px 0 rgba(255,255,255,0.35)' }}>
                  <div style={{ position: 'absolute', left: 0, right: 0, top: -58, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 44, color: cor.tinta, opacity: p > 0.9 ? 1 : 0 }}>{Math.round(b * p)}</div>
                </div>
              );
            })}
          </div>
          <div style={{ position: 'absolute', left: 60, right: 60, bottom: 50, display: 'flex', justifyContent: 'space-between' }}>
            {rotulos.map((r) => (
              <div key={r} style={{ width: 120, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, color: cor.muted }}>{r}</div>
            ))}
          </div>
          <svg width="940" height="840" viewBox="0 0 940 840" style={{ position: 'absolute', left: 0, top: 0 }}>
            <path d={`M120 ${730 - (barras[0] / max) * ALT - 40} Q470 ${640 - ALT * 0.5} 800 ${730 - ALT - 40}`} fill="none" stroke={cor.verde} strokeWidth="8" strokeLinecap="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - seta} opacity={0.9} />
          </svg>
        </div>
      </Em>
      {pops(qs)}
      <Efeito nome="ding" em={ultima} volume={0.4} />
      <Aviso />
    </Fundo>
  );
};

/* Quebra-cabeça: três peças voam e se encaixam -------------------------------------- */
const PECA = 'M0 0 H150 C150 -40 210 -40 210 0 H360 V150 C320 150 320 210 360 210 V360 H0Z';
export const MQuebra: React.FC<PropsMeio & { pecas: string[]; selo: string }> = ({ falas, pal, titulo, pecas, selo }) => {
  const frame = useCurrentFrame();
  const qs = marcas(falas, 3, 0.2, 0.75);
  const pos = [
    { x: 160, y: 760, dx: -700, dy: -200, r: -40 },
    { x: 520, y: 760, dx: 700, dy: -300, r: 30 },
    { x: 340, y: 1110, dx: 0, dy: 800, r: 60 },
  ];
  const fecha = qs[2] + 18;
  const brilho = useMola(fecha, { damping: 10, stiffness: 180 });
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      {pecas.slice(0, 3).map((t, i) => {
        const p = interpolate(frame, [qs[i] - 4, qs[i] + 14], [0, 1], sai);
        const c = CORES[i];
        const o = pos[i];
        return (
          <div key={t} style={{ position: 'absolute', left: o.x, top: o.y, width: 400, height: 360, transform: `translate(${(1 - p) * o.dx}px, ${(1 - p) * o.dy}px) rotate(${(1 - p) * o.r}deg)`, opacity: Math.min(1, p * 3), filter: 'drop-shadow(0 24px 30px rgba(0,0,0,0.45))' }}>
            <svg width="400" height="400" viewBox="-20 -60 420 440" style={{ position: 'absolute', left: -20, top: -60 }}>
              <path d={PECA} fill={c} stroke="rgba(255,255,255,0.5)" strokeWidth="6" />
              <path d={PECA} fill="url(#brilhoPeca)" />
              <defs>
                <linearGradient id="brilhoPeca" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="rgba(255,255,255,0.3)" />
                  <stop offset="1" stopColor="rgba(0,0,0,0.12)" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 360, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1.02, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line', textShadow: '0 4px 0 rgba(0,0,0,0.15)' }}>{t}</div>
          </div>
        );
      })}
      <Em y={1510}>
        <div style={{ padding: '14px 40px 8px', borderRadius: 999, background: 'linear-gradient(180deg, #4ADE80, #16A34A)', boxShadow: '0 10px 0 #0F5F2D, 0 20px 30px rgba(0,0,0,0.4)', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${brilho})`, opacity: Math.min(1, brilho * 2) }}>{selo}</div>
      </Em>
      {qs.map((q) => (
        <Efeito key={q} nome="whoosh" em={q - 4} volume={0.3} />
      ))}
      <Efeito nome="ding" em={fecha} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/* Linha do tempo: hoje → inscrição → prova -------------------------------------------- */
export const MLinha: React.FC<PropsMeio & { pontos: { rotulo: string; data: string; nota?: string }[] }> = ({ falas, pal, titulo, pontos }) => {
  const frame = useCurrentFrame();
  const qs = marcas(falas, pontos.length, 0.1, 0.8);
  const x = (i: number) => 140 + (800 * i) / (pontos.length - 1);
  const anda = interpolate(frame, qs.flatMap((q) => [q, q + 14]), qs.flatMap((_, i) => [Math.max(0, i - 1), i]), limita);
  const linha = interpolate(frame, [qs[0], qs[qs.length - 1] + 10], [0, 1], limita);
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <div style={{ position: 'absolute', left: 140, top: 1046, width: 800, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.15)' }} />
      <div style={{ position: 'absolute', left: 140, top: 1046, width: 800 * linha, height: 16, borderRadius: 8, background: `linear-gradient(90deg, ${cor.ouro}, ${cor.laranjaVivo})`, boxShadow: '0 0 24px rgba(255,138,76,0.6)' }} />
      {pontos.map((pt, i) => {
        const p = useMola(qs[i], { damping: 11, stiffness: 180 }); // eslint-disable-line react-hooks/rules-of-hooks
        const acima = i % 2 === 0;
        const c = i === pontos.length - 1 ? cor.verde : i === 0 ? cor.laranjaVivo : cor.azul;
        return (
          <React.Fragment key={pt.rotulo}>
            <div style={{ position: 'absolute', left: x(i) - 40, top: 1014, width: 80, height: 80, borderRadius: '50%', background: '#fff', border: `12px solid ${c}`, transform: `scale(${p})`, boxShadow: '0 10px 20px rgba(0,0,0,0.4)' }} />
            <div style={{ position: 'absolute', left: x(i) - 160, width: 320, top: acima ? 720 : 1140, display: 'flex', justifyContent: 'center', opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * (acima ? -60 : 60)}px)` }}>
              <div style={{ padding: '20px 26px 18px', borderRadius: 30, ...cartaoBranco, borderTop: `8px solid ${c}`, textAlign: 'center', minWidth: 260 }}>
                <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, letterSpacing: 3, color: c }}>{pt.rotulo}</div>
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 72, lineHeight: 1, color: cor.tinta, paddingTop: 6 }}>{pt.data}</div>
                {pt.nota ? <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 24, color: cor.muted, marginTop: 4 }}>{pt.nota}</div> : null}
              </div>
            </div>
            <div style={{ position: 'absolute', left: x(i) - 2, top: acima ? 1000 - 40 : 1094, width: 4, height: 40, background: 'rgba(255,255,255,0.4)', opacity: p }} />
          </React.Fragment>
        );
      })}
      <div style={{ position: 'absolute', left: x(anda) - 30, top: 960, fontSize: 0 }}>
        <svg width="60" height="60" viewBox="0 0 24 24" style={{ filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.4))' }}>
          <path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z" fill="#E5262B" stroke="#fff" strokeWidth="1.5" />
          <circle cx="12" cy="10" r="2.6" fill="#fff" />
        </svg>
      </div>
      {pops(qs)}
      <Aviso />
    </Fundo>
  );
};

/* Revisão: a carta errada volta e, na segunda vez, vira acerto ------------------------- */
export const MRevisao: React.FC<PropsMeio & { pergunta: string; dica: string }> = ({ falas, pal, titulo, pergunta, dica }) => {
  const frame = useCurrentFrame();
  const qs = marcas(falas, 3, 0.15, 0.8);
  const entra = useMola(falas[0].ini - 6, { damping: 14, stiffness: 120 });
  // 0: aparece; 1: errou e sai para a pilha de revisão; 2: volta e acerta
  const sai1 = interpolate(frame, [qs[1], qs[1] + 14], [0, 1], sai);
  const volta = interpolate(frame, [qs[2] - 10, qs[2] + 6], [0, 1], sai);
  const errou = frame >= qs[0] + 14 && frame < qs[2];
  const acertou = frame >= qs[2] + 8;
  const x = interpolate(sai1, [0, 1], [0, 900]) * (1 - volta);
  const rot = interpolate(sai1, [0, 1], [0, 24]) * (1 - volta);
  const c = acertou ? '#16A34A' : errou ? '#DC2626' : cor.tinta;
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      {/* pilha "revisão" à direita */}
      <div style={{ position: 'absolute', right: -80, top: 900, width: 260, height: 380, borderRadius: 34, background: 'rgba(255,255,255,0.08)', border: '4px dashed rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(8deg)' }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: 3, color: 'rgba(255,255,255,0.6)', transform: 'rotate(-90deg)', whiteSpace: 'nowrap' }}>VOLTA NA REVISÃO</div>
      </div>
      <Em y={720}>
        <div style={{ width: 820, padding: '40px 44px 44px', borderRadius: 46, ...cartaoBranco, border: `6px solid ${acertou ? '#4ADE80' : errou ? '#F87171' : 'transparent'}`, transform: `translateX(${x}px) rotate(${rot}deg) translateY(${(1 - entra) * 700}px)` }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, letterSpacing: 3, color: cor.muted }}>QUESTÃO</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1.1, color: cor.tinta, margin: '10px 0 28px' }}>{pergunta}</div>
          {['A', 'B', 'C'].map((l, i) => {
            const marcada = (errou && i === 0) || (acertou && i === 2);
            const bg = marcada ? (acertou ? '#E9F8EE' : '#FDECEC') : '#F4F5F8';
            return (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '16px 20px', marginBottom: 14, borderRadius: 22, background: bg, border: `3px solid ${marcada ? c : '#E2E4EA'}` }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, background: marcada ? c : '#fff', border: marcada ? 'none' : '3px solid #D3D7E0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 30, color: marcada ? '#fff' : cor.muted, paddingTop: 4 }}>{l}</div>
                <div style={{ flex: 1, height: 14, borderRadius: 7, background: '#D9DCE4', maxWidth: [420, 360, 460][i] }} />
              </div>
            );
          })}
          <div style={{ marginTop: 10, minHeight: 60, fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: c }}>{acertou ? 'Acertou na revisão!' : errou ? dica : ' '}</div>
        </div>
      </Em>
      <Efeito nome="pop" em={qs[0] + 14} volume={0.4} />
      <Efeito nome="whoosh" em={qs[1]} volume={0.35} />
      <Efeito nome="whoosh" em={qs[2] - 10} volume={0.35} />
      <Efeito nome="ding" em={qs[2] + 8} volume={0.5} />
      <Aviso />
    </Fundo>
  );
};

/* Alvo: os dardos acertam o centro, que é o seu cargo ---------------------------------- */
export const MAlvo: React.FC<PropsMeio & { centro: string; dardos: string[] }> = ({ falas, pal, titulo, centro, dardos }) => {
  const frame = useCurrentFrame();
  const entra = useMola(falas[0].ini - 6, { damping: 14, stiffness: 120 });
  const qs = marcas(falas, dardos.length, 0.25, 0.8);
  const anel = ['#E5262B', '#FFFFFF', '#E5262B', '#FFFFFF', '#E5262B'];
  const alvos = [
    { x: -40, y: -30, ang: -30 },
    { x: 30, y: 10, ang: 20 },
    { x: -10, y: 40, ang: 60 },
  ];
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <div style={{ position: 'absolute', left: 540 - 320, top: 700, width: 640, height: 640, transform: `scale(${entra}) rotate(${(1 - entra) * -90}deg)`, filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.5))' }}>
        {anel.map((c, i) => (
          <div key={i} style={{ position: 'absolute', inset: i * 56, borderRadius: '50%', background: c, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.1)' }} />
        ))}
        <div style={{ position: 'absolute', inset: 250, borderRadius: '50%', background: cor.ouro, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.15)' }} />
        {dardos.map((d, i) => {
          const p = interpolate(frame, [qs[i] - 8, qs[i]], [0, 1], { ...limita, easing: (x) => x * x });
          const a = alvos[i % 3];
          const tremor = frame >= qs[i] && frame < qs[i] + 10 ? Math.sin((frame - qs[i]) * 3) * (10 - (frame - qs[i])) * 0.8 : 0;
          return (
            <div key={d} style={{ position: 'absolute', left: 320 + a.x, top: 320 + a.y, width: 0, height: 0, transform: `translate(${(1 - p) * 900}px, ${(1 - p) * -500}px) rotate(${a.ang + tremor}deg)`, opacity: p > 0 ? 1 : 0 }}>
              <div style={{ position: 'absolute', left: 0, top: -6, width: 220, height: 12, borderRadius: 6, background: 'linear-gradient(90deg, #8D939E, #E6E9EE 40%, #3A3F48)' }} />
              <div style={{ position: 'absolute', left: 180, top: -26, width: 60, height: 52, background: CORES[i % 4], clipPath: 'polygon(0 50%, 100% 0, 80% 50%, 100% 100%)' }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1400, width: 1080, display: 'flex', justifyContent: 'center', gap: 20 }}>
        {dardos.map((d, i) => {
          const p = interpolate(frame, [qs[i], qs[i] + 10], [0, 1], sai);
          return (
            <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px 10px', borderRadius: 24, background: '#fff', boxShadow: '0 14px 26px rgba(0,0,0,0.4)', opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: CORES[i % 4] }} />
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 38, color: cor.tinta, whiteSpace: 'nowrap' }}>{d}</div>
            </div>
          );
        })}
      </div>
      <Em y={1540}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: '#fff', whiteSpace: 'nowrap', opacity: interpolate(frame, [qs[qs.length - 1] + 10, qs[qs.length - 1] + 20], [0, 1], limita) }}>{centro}</div>
      </Em>
      {pops(qs, 0.5)}
      <Aviso />
    </Fundo>
  );
};

/* Comparativo: estudo solto × com plano ---------------------------------------------- */
export const MComparativo: React.FC<PropsMeio & { esq: string; dir: string; pares: [string, string][] }> = ({ falas, pal, titulo, esq, dir, pares }) => {
  const frame = useCurrentFrame();
  const qs = marcas(falas, pares.length + 1, 0.1, 0.85);
  const col = (lado: 0 | 1) => {
    const p = useMola(lado ? qs[0] + 8 : qs[0], { damping: 14, stiffness: 140 }); // eslint-disable-line react-hooks/rules-of-hooks
    const bom = lado === 1;
    return (
      <div style={{ width: 450, padding: '30px 26px 20px', borderRadius: 40, background: bom ? 'linear-gradient(180deg, #FFFFFF, #EFFAF3)' : 'rgba(255,255,255,0.1)', border: bom ? '5px solid #4ADE80' : '4px solid rgba(255,255,255,0.2)', boxShadow: bom ? '0 40px 70px rgba(0,0,0,0.45)' : 'none', transform: `translateY(${(1 - p) * 600}px) scale(${bom ? 1.03 : 0.97})`, opacity: Math.min(1, p * 2) }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: bom ? cor.verde : 'rgba(255,255,255,0.8)', textAlign: 'center', marginBottom: 18 }}>{bom ? dir : esq}</div>
        {pares.map((par, i) => {
          const pi = interpolate(frame, [qs[i + 1] + (bom ? 6 : 0), qs[i + 1] + (bom ? 16 : 10)], [0, 1], sai);
          return (
            <div key={par[lado]} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 14px', marginBottom: 12, borderRadius: 22, background: bom ? '#E9F8EE' : 'rgba(0,0,0,0.2)', opacity: pi, transform: `translateX(${(1 - pi) * (bom ? 40 : -40)}px)` }}>
              <div style={{ flex: 'none', width: 46, height: 46, borderRadius: 14, background: bom ? '#16A34A' : '#7F1D1D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icone d={bom ? ICONES.check : 'M6 6l12 12M18 6L6 18'} tamanho={28} traco={3.4} />
              </div>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 36, lineHeight: 1.05, color: bom ? cor.tinta : 'rgba(255,255,255,0.75)', paddingTop: 4 }}>{par[lado]}</div>
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <div style={{ position: 'absolute', left: 0, top: 700, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 30 }}>
        {col(0)}
        {col(1)}
      </div>
      {pops(qs.slice(1), 0.35)}
      <Aviso />
    </Fundo>
  );
};

/* Caixa do preparo: os itens caem dentro e a tampa fecha com o selo ------------------ */
export const MCaixa: React.FC<PropsMeio & { itens: { t: string; icone: string }[]; rotulo: string }> = ({ falas, pal, titulo, itens, rotulo }) => {
  const frame = useCurrentFrame();
  const qs = marcas(falas, itens.length, 0.15, 0.75);
  const caixa = useMola(falas[0].ini - 6, { damping: 14, stiffness: 120 });
  const fecha = qs[qs.length - 1] + 22;
  const tampa = interpolate(frame, [fecha, fecha + 10], [0, 1], sai);
  const selo = useMola(fecha + 10, { damping: 9, stiffness: 200 });
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      {itens.map((it, i) => {
        const cai = interpolate(frame, [qs[i], qs[i] + 18], [0, 1], { ...limita, easing: (x) => x * x });
        const mostra = interpolate(frame, [qs[i] - 10, qs[i]], [0, 1], sai);
        const x = 540 - 210 + (i % 2) * 120 - 60 + i * 20;
        return (
          <div key={it.t} style={{ position: 'absolute', left: x, top: interpolate(cai, [0, 1], [700, 1150]), display: 'flex', alignItems: 'center', gap: 14, padding: '14px 22px 12px', borderRadius: 26, background: '#fff', boxShadow: '0 16px 28px rgba(0,0,0,0.4)', transform: `rotate(${(i % 2 ? 1 : -1) * (6 + cai * 10)}deg) scale(${mostra})`, opacity: cai > 0.95 ? 0 : 1 }}>
            <Marca icone={it.icone} tamanho={56} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: cor.tinta, whiteSpace: 'nowrap', paddingTop: 4 }}>{it.t}</div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 540 - 340, top: 1120, width: 680, height: 400, transform: `translateY(${(1 - caixa) * 700}px)` }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '0 0 30px 30px', background: 'linear-gradient(180deg, #C98A4B, #9A6232)', boxShadow: 'inset 0 8px 0 rgba(255,255,255,0.15), 0 50px 80px rgba(0,0,0,0.5)' }} />
        <div style={{ position: 'absolute', left: 290, top: 0, width: 100, height: '100%', background: 'rgba(255,255,255,0.12)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 58, color: '#FFF6E8', textShadow: '0 4px 0 rgba(0,0,0,0.2)' }}>{rotulo}</div>
        {/* abas abertas que fecham */}
        {[-1, 1].map((l) => (
          <div key={l} style={{ position: 'absolute', top: -2, [l < 0 ? 'left' : 'right']: 0, width: 340, height: 120, background: 'linear-gradient(180deg, #D99A5B, #B57440)', transformOrigin: l < 0 ? '0% 0%' : '100% 0%', transform: `rotateX(${interpolate(tampa, [0, 1], [180, 0])}deg) rotateZ(${l * interpolate(tampa, [0, 1], [-25, 0])}deg)`, borderRadius: 6, zIndex: tampa > 0.5 ? 2 : 0, opacity: 0.98 }} />
        ))}
        <div style={{ position: 'absolute', left: 540 - 540 + 250, top: -90, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #4ADE80, #15803D)', border: '8px solid #fff', boxShadow: '0 16px 28px rgba(0,0,0,0.4)', transform: `scale(${selo}) rotate(${(1 - selo) * -40}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3 }}>
          <Icone d={ICONES.check} tamanho={100} traco={3.4} />
        </div>
      </div>
      {pops(qs, 0.35)}
      <Efeito nome="whoosh" em={fecha} volume={0.35} />
      <Efeito nome="ding" em={fecha + 10} volume={0.5} />
      <Aviso />
    </Fundo>
  );
};

/* Cronômetro de 15 minutos: o anel enche em três fatias ------------------------------ */
export const MCronometro: React.FC<PropsMeio & { minutos: number; fatias: string[] }> = ({ falas, pal, titulo, minutos, fatias }) => {
  const frame = useCurrentFrame();
  const entra = useMola(falas[0].ini - 6, { damping: 14, stiffness: 120 });
  const qs = marcas(falas, fatias.length, 0.15, 0.75);
  const fim = qs[qs.length - 1] + 30;
  const t = interpolate(frame, [qs[0], fim], [0, 1], limita);
  const R = 250;
  const C = 2 * Math.PI * R;
  const restantes = Math.ceil(minutos * 60 * (1 - t));
  const cores3 = [cor.laranjaVivo, cor.azul, cor.verde];
  return (
    <Fundo p={pal}>
      {cabeca(titulo, falas[0].ini, pal)}
      <div style={{ position: 'absolute', left: 540 - 300, top: 660, width: 600, height: 600, transform: `scale(${entra})`, filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.5))' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)' }} />
        <div style={{ position: 'absolute', left: 270, top: -40, width: 60, height: 50, borderRadius: 12, background: '#C9CDD6' }} />
        <svg width="600" height="600" viewBox="0 0 600 600" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
          <circle cx="300" cy="300" r={R} fill="none" stroke="#E4E6EC" strokeWidth="40" />
          {fatias.map((_, i) => {
            const de = i / fatias.length;
            const ate = (i + 1) / fatias.length;
            const parte = Math.max(0, Math.min(t, ate) - de);
            return <circle key={i} cx="300" cy="300" r={R} fill="none" stroke={cores3[i % 3]} strokeWidth="40" strokeDasharray={`${parte * C} ${C}`} strokeDashoffset={-de * C} />;
          })}
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 150, lineHeight: 1, color: cor.tinta, paddingTop: 20 }}>{`${Math.floor(restantes / 60)}:${String(restantes % 60).padStart(2, '0')}`}</div>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: 4, color: cor.muted }}>{t >= 1 ? 'FEITO HOJE!' : 'ESTUDO DO DIA'}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1350, width: 1080, display: 'flex', justifyContent: 'center', gap: 18 }}>
        {fatias.map((f, i) => {
          const p = interpolate(frame, [qs[i], qs[i] + 10], [0, 1], sai);
          return (
            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 24px 12px', borderRadius: 26, background: '#fff', boxShadow: '0 14px 26px rgba(0,0,0,0.4)', opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              <div style={{ width: 24, height: 24, borderRadius: 8, background: cores3[i % 3] }} />
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: cor.tinta, whiteSpace: 'nowrap' }}>{f}</div>
            </div>
          );
        })}
      </div>
      {pops(qs, 0.4)}
      <Efeito nome="ding" em={fim} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};
