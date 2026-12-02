import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import { AcaoBio, Aviso, Carimbo, limita, type PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { em } from '../campanha/Cabeca';
import { MolduraCelular } from '../campanha/CelularApp';
import { Manchete } from '../v8/cinema';
import { cor, fonte } from '../tema';
import { Linhas } from './base';

// v80: vídeo "misterioso" só do grupo de estudos, sem marca e sem oferta (teste de campanha, D51).
// Noite, grão de filme, luz verde de WhatsApp e texto que aparece como se fosse segredo.

const VERDE = '#2BD47A';
const AVISO = 'Grupo de estudos sem vínculo com a Prefeitura de Palmital nem com a FAU-Unicentro.';

/** Fundo escuro com foco de luz, poeira no ar, grão e uma leve oscilação de luz (lâmpada fraca). */
const Noite: React.FC<{ luz?: { x: number; y: number }; children?: React.ReactNode }> = ({ luz = { x: 540, y: 980 }, children }) => {
  const frame = useCurrentFrame();
  const pisca = 0.9 + random(`p${Math.floor(frame / 3)}`) * 0.1;
  const lx = luz.x + Math.sin(frame / 50) * 60;
  return (
    <AbsoluteFill style={{ background: '#05060A', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: lx - 800, top: luz.y - 800, width: 1600, height: 1600, borderRadius: '50%', opacity: pisca, background: `radial-gradient(circle, rgba(43,212,122,0.2) 0%, rgba(43,212,122,0.06) 35%, transparent 62%)` }} />
      {Array.from({ length: 22 }, (_, i) => {
        const y = ((random(`y${i}`) * 2000 - frame * (0.3 + random(`v${i}`) * 0.6)) % 2000 + 2000) % 2000 - 40;
        const r = 2 + random(`r${i}`) * 4;
        return <div key={i} style={{ position: 'absolute', left: random(`x${i}`) * 1080 + Math.sin(frame / 40 + i) * 20, top: y, width: r, height: r, borderRadius: '50%', background: 'rgba(220,255,235,0.5)', opacity: 0.25 + random(`o${i}`) * 0.4, filter: 'blur(1px)' }} />;
      })}
      {children}
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, opacity: 0.13, mixBlendMode: 'overlay', pointerEvents: 'none' }}>
        <filter id="grao">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 12} />
        </filter>
        <rect width="1080" height="1920" filter="url(#grao)" />
      </svg>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 48%, transparent 40%, rgba(0,0,0,0.88) 100%)' }} />
      <Aviso texto={AVISO} corTexto="rgba(255,255,255,0.6)" />
    </AbsoluteFill>
  );
};

/** Texto batido à máquina, com cursor piscando. */
const Digita: React.FC<{ texto: string; em: number; por?: number; style?: React.CSSProperties }> = ({ texto, em: t0, por = 1.4, style }) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.min(texto.length, Math.floor((frame - t0) / por)));
  const cursor = frame >= t0 && Math.floor(frame / 8) % 2 === 0;
  return (
    <div style={{ fontFamily: fonte.corpo, fontWeight: 900, color: 'rgba(255,255,255,0.85)', whiteSpace: 'pre', ...style }}>
      {texto.slice(0, n)}
      <span style={{ opacity: cursor ? 1 : 0, color: VERDE }}>▌</span>
    </div>
  );
};

const Titulo: React.FC<{ texto: string; em: number; rotulo: string; top?: number }> = ({ texto, em: t0, rotulo, top = 230 }) => (
  <div style={{ position: 'absolute', left: 40, top, width: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
    <Digita texto={rotulo} em={t0 - 14} por={1.2} style={{ fontSize: 34, letterSpacing: 8, color: VERDE }} />
    <Manchete texto={texto} atraso={t0} tamanho={112} faixa={VERDE} corFaixa="#06210F" centro />
  </div>
);

/** Tarja preta de documento censurado; `abre` de 0 a 1 encolhe a tarja. */
const Tarja: React.FC<{ largura: number; altura?: number; abre?: number }> = ({ largura, altura = 34, abre = 0 }) => (
  <span style={{ display: 'inline-block', width: largura * (1 - abre), height: altura, borderRadius: 6, background: '#0B0C10', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.06)', verticalAlign: 'middle' }} />
);

const IconeGrupo: React.FC<{ tamanho: number }> = ({ tamanho }) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M16.5 13.6c2.6.2 4.5 2 4.5 4.9" />
  </svg>
);

/* Gancho: o cartão de um grupo, desfocado e com o nome censurado ------------------------- */
export const MGancho: React.FC<PropsCena> = ({ falas }) => {
  const frame = useCurrentFrame();
  const [a, b] = falas;
  const fim = b ?? a;
  const cartao = useMola(em(a, 0.08), { damping: 20, stiffness: 70 });
  const foco = interpolate(frame, [em(a, 0.08), fim.fim], [26, 3], limita);
  const membros = Math.round(interpolate(frame, [em(fim, 0.1), em(fim, 0.9)], [0, 1], limita) * 3);
  return (
    <Noite luz={{ x: 540, y: 1080 }}>
      <Titulo texto="Tem um grupo / *que pouca gente* / conhece." em={a.ini + 4} rotulo="PALMITAL..." top={210} />
      <div style={{ position: 'absolute', left: 120, top: 860, width: 840, padding: '44px 46px', borderRadius: 48, background: 'linear-gradient(180deg, rgba(30,36,40,0.95), rgba(14,17,20,0.95))', border: '2px solid rgba(43,212,122,0.25)', boxShadow: `0 0 120px rgba(43,212,122,${0.12 + Math.sin(frame / 14) * 0.05}), 0 40px 80px rgba(0,0,0,0.6)`, opacity: cartao, transform: `translateY(${(1 - cartao) * 80}px) scale(${0.94 + cartao * 0.06}) rotateX(${(1 - cartao) * 20}deg)`, filter: `blur(${foco}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
          <div style={{ flex: 'none', width: 150, height: 150, borderRadius: '50%', background: `linear-gradient(160deg, ${VERDE}, #128A3E)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IconeGrupo tamanho={92} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: '#fff', display: 'flex', alignItems: 'center', gap: 16 }}>
              Grupo <Tarja largura={260} altura={44} />
            </div>
            <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 32, color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <Tarja largura={90} altura={28} /> participantes · Palmital
            </div>
          </div>
        </div>
        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[0.78, 0.6, 0.7].map((w, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: i < membros ? 1 : 0.15 }}>
              <div style={{ width: 54, height: 54, borderRadius: '50%', background: 'rgba(255,255,255,0.14)' }} />
              <Tarja largura={640 * w} altura={26} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontSize: 90, opacity: interpolate(frame, [em(a, 0.5), em(a, 0.7)], [0, 1], limita) * (0.75 + Math.sin(frame / 9) * 0.25) }}>🔒</div>
      <Efeito nome="whoosh" em={em(a, 0.08)} volume={0.3} />
    </Noite>
  );
};

/** Tela de bloqueio no escuro que acende com a notificação do grupo. */
const Bloqueio: React.FC<{ hora: string; acende: number; titulo: string; texto: string; noite?: boolean }> = ({ hora, acende, titulo, texto, noite }) => {
  const frame = useCurrentFrame();
  const luz = interpolate(frame, [acende, acende + 6], [0, 1], limita);
  const notif = useMola(acende + 6, { damping: 14, stiffness: 150 });
  const vibra = frame >= acende && frame < acende + 14 ? Math.sin(frame * 3.1) * 7 : 0;
  return (
    <div style={{ position: 'absolute', left: 540 - 220, top: 640, transform: `translateX(${vibra}px) rotate(${vibra * 0.15}deg)`, filter: `drop-shadow(0 0 ${40 + luz * 80}px rgba(43,212,122,${luz * 0.35}))` }}>
      <MolduraCelular largura={440} base={520} hora="" fundo={noite ? 'linear-gradient(180deg, #0B1026, #1C1440 60%, #0A0A18)' : 'linear-gradient(180deg, #0E3B4A, #1F6B6A 55%, #F2B46B)'}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 150 }}>
          <div style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: 132, color: '#fff', letterSpacing: -2 }}>{hora}</div>
          <div style={{ width: 470, marginTop: 120, padding: '22px 24px', borderRadius: 30, background: 'rgba(245,245,247,0.82)', backdropFilter: 'blur(10px)', opacity: notif, transform: `translateY(${(1 - notif) * -60}px) scale(${0.9 + notif * 0.1})`, display: 'flex', gap: 18, alignItems: 'flex-start' }}>
            <div style={{ flex: 'none', width: 62, height: 62, borderRadius: 16, background: `linear-gradient(160deg, ${VERDE}, #128A3E)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <IconeGrupo tamanho={42} />
            </div>
            <div style={{ fontFamily: 'system-ui, sans-serif', color: '#111' }}>
              <div style={{ fontWeight: 700, fontSize: 24, display: 'flex', justifyContent: 'space-between', width: 366 }}>
                <span>Grupo de estudos</span>
                <span style={{ fontWeight: 500, color: '#777', fontSize: 20 }}>agora</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 25, marginTop: 4 }}>{titulo}</div>
              <div style={{ fontWeight: 500, fontSize: 23, color: '#333', marginTop: 2 }}>{texto}</div>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: '#000', opacity: 0.93 * (1 - luz) }} />
      </MolduraCelular>
    </div>
  );
};

/* Meio: 07:59 vira 08:00 e o celular acende com a questão do dia ------------------------ */
export const MManha: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const acende = em(a, 0.32);
  const frame = useCurrentFrame();
  return (
    <Noite luz={{ x: 540, y: 1100 }}>
      <Titulo texto="Às 8h, / *a questão.*" em={a.ini + 2} rotulo="TODO DIA" />
      <Bloqueio hora={frame < acende ? '07:59' : '08:00'} acende={acende} titulo="📌 QUESTÃO DO DIA" texto="Uma questão da banca da prova..." />
      <Efeito nome="ding" em={acende} volume={0.4} />
    </Noite>
  );
};

/* App: às 20h a resposta chega borrada e entra em foco --------------------------------- */
export const MNoite: React.FC<PropsCena> = ({ falas }) => {
  const frame = useCurrentFrame();
  const [a] = falas;
  const chega = useMola(em(a, 0.2), { damping: 16, stiffness: 110 });
  const foco = interpolate(frame, [em(a, 0.45), em(a, 0.85)], [24, 0], { ...limita, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <Noite luz={{ x: 540, y: 1050 }}>
      <Titulo texto="Às 20h, / *a resposta.*" em={a.ini + 2} rotulo="TODA NOITE" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', opacity: chega }}>
        <div style={{ padding: '12px 30px', borderRadius: 999, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.2)', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 38, color: '#fff' }}>🌙 20:00</div>
      </div>
      <div style={{ position: 'absolute', left: 130, top: 760, width: 820, padding: '46px 48px', borderRadius: 34, background: '#E7FFDB', boxShadow: '0 0 110px rgba(43,212,122,0.25), 0 40px 80px rgba(0,0,0,0.6)', opacity: chega, transform: `translateY(${(1 - chega) * 120}px) rotate(${(1 - chega) * -4}deg)` }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, color: '#128A3E', letterSpacing: 2 }}>RESPOSTA COMENTADA</div>
        <div style={{ filter: `blur(${foco}px)`, marginTop: 22 }}>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 76, color: cor.tinta, lineHeight: 1.1 }}>✅ Letra B</div>
          <div style={{ marginTop: 26 }}>
            <Linhas n={4} cor="rgba(45,47,54,0.22)" altura={16} gap={18} />
          </div>
          <div style={{ marginTop: 26, fontFamily: fonte.corpo, fontWeight: 800, fontSize: 32, color: '#4B5563' }}>💡 E o porquê de cada alternativa.</div>
        </div>
      </div>
      <Efeito nome="pop" em={em(a, 0.2)} volume={0.35} />
      <Efeito nome="ding" em={em(a, 0.8)} volume={0.35} />
    </Noite>
  );
};

/* Oferta: sem custo, até a prova -------------------------------------------------------- */
export const MGratis: React.FC<PropsCena> = ({ falas }) => {
  const a = falas[0];
  const fim = falas[falas.length - 1];
  const linhas = ['📌 Uma questão por dia', '✅ Resposta comentada', '📅 Até a prova: 21/02'];
  return (
    <Noite luz={{ x: 540, y: 1000 }}>
      <Titulo texto="Sem custo. / *Até a prova.*" em={a.ini + 2} rotulo="ENTRADA LIVRE" />
      <div style={{ position: 'absolute', left: 150, top: 720, display: 'flex', flexDirection: 'column', gap: 44 }}>
        {linhas.map((t, i) => (
          <Digita key={t} texto={t} em={em(a, 0.2 + i * 0.22)} por={1.1} style={{ fontSize: 56 }} />
        ))}
      </div>
      <Carimbo em={em(fim, 0.75)} x={560} y={1230} texto="GRÁTIS" topo="★ GRUPO DE ESTUDOS ★" />
    </Noite>
  );
};

/* Fecho: o convite e o segredo ---------------------------------------------------------- */
export const MFecho: React.FC<PropsCena> = ({ falas }) => {
  const frame = useCurrentFrame();
  const [a, b] = falas;
  const sussurro = b ?? a;
  return (
    <Noite luz={{ x: 540, y: 900 }}>
      <div style={{ position: 'absolute', left: 40, top: 260, width: 1000, display: 'flex', justifyContent: 'center' }}>
        <Manchete texto="Entre / *no grupo.*" atraso={a.ini} tamanho={140} faixa={VERDE} corFaixa="#06210F" centro />
      </div>
      <AcaoBio em={em(a, 0.4)} y={880} texto="Entrar no grupo" fundo={VERDE} sombra="#128A3E" corBio="#128A3E" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center', opacity: interpolate(frame, [sussurro.ini, sussurro.ini + 10], [0, 1], limita) }}>
        <Digita texto="🤫 não conta pra todo mundo" em={sussurro.ini} por={1.3} style={{ fontSize: 50, fontStyle: 'italic', color: 'rgba(255,255,255,0.75)' }} />
      </div>
    </Noite>
  );
};
