import React from 'react';
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import { Aviso, Em, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { cores } from '../contagem';
import { Cabeca, em, FechoPalmital } from '../campanha/Cabeca';
import { CelularApp } from '../campanha/CelularApp';
import { cor, fonte } from '../tema';
import { Cartao } from '../v7/cenas';
import { FundoVivo } from '../vivo';

// V51 · "Notificação" — o celular vibra e as notificações chegam na tela de bloqueio: saiu o concurso da Prefeitura de Palmital;
// a lista de tarefas do preparo se completa; o celular gira com as telas reais e os selos entram ao lado;
// o seletor de parcelas desliza de 1x a 6x sem juros. Voz Ana Alice. Paleta: roxo-noite com laranja.

const LARANJA = cor.laranjaVivo;

/** Noite roxa com luzes desfocadas (bokeh) subindo devagar. */
const Noite: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #160A35 0%, #34197F 55%, #0F0626 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 540 + Math.sin(frame / 50) * 280 - 650, top: 650, width: 1300, height: 1300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,106,31,0.32), transparent 60%)' }} />
      {Array.from({ length: 8 }, (_, i) => {
        const r = 30 + random(`r${i}`) * 90;
        const y = ((random(`y${i}`) * 2200 - frame * (0.6 + random(`v${i}`))) % 2200 + 2200) % 2200 - 140;
        const c = i % 3 ? 'rgba(167,139,250,0.14)' : 'rgba(255,138,76,0.16)';
        return <div key={i} style={{ position: 'absolute', left: random(`x${i}`) * 1080 - r, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${c}, transparent 70%)` }} />;
      })}
      {children}
    </AbsoluteFill>
  );
};

/* 1. O celular vibra e as notificações chegam na tela de bloqueio ------------------ */
export type Notif = { titulo: string; texto: string; frac: number };
const NOTIFICACOES: Notif[] = [
  { titulo: 'Saiu o edital!', texto: 'Concurso da Prefeitura de Palmital', frac: 0.05 },
  { titulo: '49 cargos', texto: 'Inscrições abertas no site da FAU', frac: 0.42 },
  { titulo: 'Inscrições até 27/12', texto: 'Não deixe para a última hora', frac: 0.72 },
  { titulo: 'Prova em 21/02', texto: 'Prova objetiva do concurso', frac: 0.9 },
];
const ALTURA_NOTIF = 120;

const Notificacao: React.FC<{ n: Notif; p: number; y: number }> = ({ n, p, y }) => {
  return (
    <div style={{ position: 'absolute', left: 16, right: 16, top: y, display: 'flex', alignItems: 'center', gap: 16, padding: '16px 18px', borderRadius: 30, background: 'rgba(255,255,255,0.9)', boxShadow: '0 14px 30px rgba(10,4,30,0.35)', transform: `translateY(${(1 - p) * -70}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ flex: 'none', width: 72, height: 72, borderRadius: 20, background: `linear-gradient(180deg, ${LARANJA}, ${cor.laranja})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile('img/icone-localizacao.webp')} style={{ width: 50, height: 50 }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 19, letterSpacing: 1.5, color: cor.muted }}>
          <span>FUSE APROVA</span>
          <span>agora</span>
        </div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 36, lineHeight: 1.08, color: cor.tinta, paddingTop: 2, whiteSpace: 'nowrap' }}>{n.titulo}</div>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 22, color: '#4B5060', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.texto}</div>
      </div>
    </div>
  );
};

/** Celular na tela de bloqueio: acende, mostra a hora e recebe as notificações (a mais nova entra no topo). */
const Bloqueio: React.FC<{ acende: number; quando: number[]; notifs: Notif[] }> = ({ acende, quando, notifs }) => {
  const frame = useCurrentFrame();
  const luz = interpolate(frame, [acende, acende + 8], [0, 1], limita);
  const molas = [useMola(quando[0] ?? 99999, { damping: 14, stiffness: 170 }), useMola(quando[1] ?? 99999, { damping: 14, stiffness: 170 }), useMola(quando[2] ?? 99999, { damping: 14, stiffness: 170 }), useMola(quando[3] ?? 99999, { damping: 14, stiffness: 170 })];
  const treme = quando.reduce((s, t) => s + (frame >= t && frame < t + 10 ? Math.sin((frame - t) * 2.6) * (10 - (frame - t)) * 1.2 : 0), 0);
  return (
    <div style={{ position: 'relative', width: 560, height: 1000, borderRadius: 86, padding: 16, background: 'linear-gradient(145deg, #6B6F7A 0%, #1D1F24 38%, #0E0F12 62%, #454953 100%)', boxShadow: '0 0 0 2px rgba(255,255,255,0.18) inset, 0 60px 100px rgba(0,0,0,0.55)', transform: `translateX(${treme}px) rotate(${treme * 0.12}deg)` }}>
      {[{ t: 200, h: 70 }, { t: 300, h: 110 }].map((b) => (
        <div key={b.t} style={{ position: 'absolute', left: -6, top: b.t, width: 6, height: b.h, borderRadius: 3, background: '#3A3D45' }} />
      ))}
      <div style={{ position: 'absolute', right: -6, top: 260, width: 6, height: 140, borderRadius: 3, background: '#3A3D45' }} />
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 72, overflow: 'hidden', background: '#05040A' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: luz, background: 'radial-gradient(circle at 30% 18%, #FF9A5C 0%, #C2378A 42%, #3B1E8F 76%, #1A0B3D 100%)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center', opacity: luz, color: '#fff' }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 26, opacity: 0.9 }}>Palmital · PR</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: -2 }}>12:00</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 300, opacity: luz }}>
          {notifs.map((n, i) => {
            // cada notificação nova empurra as anteriores para baixo
            const y = molas.slice(i + 1).reduce((s, m) => s + m * (ALTURA_NOTIF + 12), 0);
            return frame >= quando[i] ? <Notificacao key={i} n={n} p={molas[i]} y={y} /> : null;
          })}
        </div>
        {/* lanterna, câmera e barra de início */}
        {[-1, 1].map((l) => (
          <div key={l} style={{ position: 'absolute', bottom: 60, [l < 0 ? 'left' : 'right']: 50, width: 74, height: 74, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)', opacity: luz }} />
        ))}
        <div style={{ position: 'absolute', left: 190, bottom: 18, width: 148, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.85)', opacity: luz }} />
        <div style={{ position: 'absolute', left: 206, top: 24, width: 116, height: 34, borderRadius: 17, background: '#000' }} />
        <div style={{ position: 'absolute', left: -80, top: -80, width: 420, height: 420, borderRadius: '50%', background: 'linear-gradient(160deg, rgba(255,255,255,0.14), transparent 60%)' }} />
      </div>
    </div>
  );
};

export const CenaGancho: React.FC<PropsCena & { titulo?: string; notifs?: Notif[] }> = ({ falas, titulo = 'Atenção, / *Palmital!*', notifs = NOTIFICACOES }) => {
  const [a] = falas;
  const quando = notifs.map((n) => em(a, n.frac));
  const cel = useMola(a.ini - 10, { damping: 15, stiffness: 110 });
  return (
    <Noite>
      <Cabeca texto={titulo} em={a.ini} tamanho={124} faixa={LARANJA} corFaixa={cor.branco} />
      <div style={{ position: 'absolute', left: 540 - 280, top: 640, transform: `translateY(${(1 - cel) * 1000}px)` }}>
        <Bloqueio acende={quando[0] - 4} quando={quando} notifs={notifs} />
      </div>
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.45} />
      ))}
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      <Aviso />
    </Noite>
  );
};

/* 2. A lista de tarefas do preparo ------------------------------------------- */
const TAREFAS = ['Escolher o seu cargo', 'Treinar com questões da banca', 'Revisar até não errar mais'];

const Tarefa: React.FC<{ texto: string; entra: number; marca: number }> = ({ texto, entra, marca }) => {
  const frame = useCurrentFrame();
  const p = useMola(entra, { damping: 14, stiffness: 160 });
  const ok = useMola(marca, { damping: 9, stiffness: 220 });
  const traco = interpolate(frame, [marca, marca + 10], [0, 1], limita);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '26px 30px', borderRadius: 30, background: frame >= marca ? 'linear-gradient(180deg, #F2FFF6, #E3F8EA)' : '#F6F5FB', boxShadow: 'inset 0 -5px 0 rgba(0,0,0,0.05)', transform: `translateX(${(1 - p) * -120}px) scale(${1 + Math.max(0, Math.sin(Math.min(Math.PI, (frame - marca) / 4))) * 0.04 * (frame >= marca ? 1 : 0)})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ flex: 'none', position: 'relative', width: 70, height: 70, borderRadius: 22, border: `6px solid ${frame >= marca ? '#16A34A' : '#C9C5DA'}`, background: frame >= marca ? 'radial-gradient(circle at 35% 30%, #4ADE80, #15803D)' : '#fff', transform: `scale(${frame >= marca ? interpolate(ok, [0, 1], [0.6, 1]) : 1})` }}>
        <svg width="58" height="58" viewBox="0 0 24 24" style={{ position: 'absolute', left: 0, top: 0 }}>
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${traco} 1`} />
        </svg>
      </div>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, lineHeight: 1.05, color: cor.tinta, whiteSpace: 'nowrap' }}>{texto}</div>
    </div>
  );
};

export const CenaPreparar: React.FC<PropsCena> = ({ falas }) => {
  const [a, b] = falas;
  const frame = useCurrentFrame();
  const painel = useMola(a.ini - 6, { damping: 14, stiffness: 120 });
  const marcas = [em(b, 0.12), em(b, 0.45), em(b, 0.78)];
  const pct = interpolate(frame, [marcas[0], marcas[0] + 10, marcas[1], marcas[1] + 10, marcas[2], marcas[2] + 10], [0, 33, 33, 67, 67, 100], limita);
  return (
    <Noite>
      <Cabeca texto="E agora, / *o que fazer?*" em={a.ini} tamanho={120} faixa={LARANJA} corFaixa={cor.branco} />
      <Em y={700}>
        <div style={{ width: 920, padding: '36px 34px 40px', borderRadius: 50, background: 'linear-gradient(180deg, #FFFFFF, #F1EEFA)', boxShadow: 'inset 0 -10px 0 rgba(0,0,0,0.05), 0 50px 90px rgba(10,4,30,0.6)', transform: `perspective(1600px) rotateX(${(1 - painel) * 40 + 4}deg) scale(${interpolate(painel, [0, 1], [0.6, 1])}) rotate(${Math.sin(frame / 30) * 0.8}deg)`, opacity: Math.min(1, painel * 2) }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: cor.tinta }}>Meu preparo</div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: pct >= 100 ? '#16A34A' : cor.roxo }}>{Math.round(pct)}%</div>
          </div>
          <div style={{ height: 26, borderRadius: 13, background: '#E7E3F3', overflow: 'hidden', marginBottom: 30 }}>
            <div style={{ width: `${pct}%`, height: '100%', borderRadius: 13, background: 'linear-gradient(90deg, #8B5CF6, #FF6A1F)', boxShadow: '0 0 18px rgba(255,106,31,0.6)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {TAREFAS.map((t, i) => (
              <Tarefa key={t} texto={t} entra={a.ini + 4 + i * 5} marca={marcas[i]} />
            ))}
          </div>
        </div>
      </Em>
      {marcas.map((m) => (
        <Efeito key={m} nome="pop" em={m} volume={0.45} />
      ))}
      <Efeito nome="ding" em={marcas[2] + 8} volume={0.45} />
      <Aviso />
    </Noite>
  );
};

/* 3. O celular gira com as telas reais e os selos entram ao lado ------------------- */
const SELOS = [
  { t: 'Lições curtas', d: 'M13 2L4 14h7l-1 8 9-12h-7z' },
  { t: 'No seu ritmo', d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2' },
  { t: 'Até 21/02', d: 'M3 5h18v16H3zM16 3v4M8 3v4M3 10h18' },
];

const Selo: React.FC<{ i: number; em: number }> = ({ i, em: t0 }) => {
  const frame = useCurrentFrame();
  const p = useMola(t0, { damping: 13, stiffness: 160 });
  const s = SELOS[i];
  return (
    <div style={{ position: 'absolute', left: 580, top: 850 + i * 170, display: 'flex', alignItems: 'center', gap: 18, width: 420, padding: '18px 22px', borderRadius: 30, background: 'linear-gradient(180deg, #FFFFFF, #F1EEFA)', boxShadow: '0 22px 44px rgba(10,4,30,0.5)', transform: `translateX(${(1 - p) * 300}px) translateY(${Math.sin(frame / 22 + i * 1.7) * 5}px)`, opacity: Math.min(1, p * 2) }}>
      <div style={{ flex: 'none', width: 64, height: 64, borderRadius: 20, background: `linear-gradient(180deg, ${LARANJA}, ${cor.laranja})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={s.d} />
        </svg>
      </div>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 44, lineHeight: 1, color: cor.tinta, whiteSpace: 'nowrap', paddingTop: 4 }}>{s.t}</div>
    </div>
  );
};

export const CenaApp: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const cel = useMola(a.ini - 6, { damping: 14, stiffness: 110 });
  const quando = [em(a, 0.35), em(a, 0.55), em(a, 0.82)];
  const giro = interpolate(frame, [0, duracao], [16, 4]);
  return (
    <Noite>
      <Cabeca texto="Tudo no / *seu celular.*" em={a.ini} tamanho={120} faixa={LARANJA} corFaixa={cor.branco} />
      <div style={{ position: 'absolute', left: 110, top: 690, transform: `translateY(${(1 - cel) * 1100 + Math.sin(frame / 24) * 8}px) perspective(1600px) rotateY(${(1 - cel) * 60 + giro}deg) rotateX(4deg)` }}>
        <CelularApp
          largura={400}
          fim={duracao}
          telas={[
            { tipo: 'licao', em: a.ini },
            { tipo: 'questao', em: quando[1] },
            { tipo: 'trilha', em: quando[2] },
          ]}
        />
      </div>
      {quando.map((q, i) => (
        <Selo key={i} i={i} em={q} />
      ))}
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.35} />
      ))}
      <Aviso />
    </Noite>
  );
};

/* 4. O seletor de parcelas desliza de 1x a 6x ---------------------------------- */
const VALORES = ['197,00', '98,50', '65,67', '49,25', '39,40', '32,83'];

export const CenaOferta: React.FC<PropsCena> = ({ falas }) => {
  const [a, b] = falas;
  const frame = useCurrentFrame();
  const painel = useMola(a.ini - 6, { damping: 14, stiffness: 130 });
  const desliza = interpolate(frame, [em(a, 0.45), em(a, 0.8)], [0, 5], { ...limita, easing: (x) => x * x * (3 - 2 * x) });
  const n = Math.round(desliza);
  const semJuros = useMola(em(a, 0.82), { damping: 10, stiffness: 200 });
  const cartao = useMola(a.ini + 10, { damping: 14, stiffness: 110 });
  const depois = useMola(b.ini + 2, { damping: 13, stiffness: 150 });
  return (
    <Noite>
      <Cabeca texto="Parcele / *em até 6x.*" em={a.ini} tamanho={124} faixa={LARANJA} corFaixa={cor.branco} />
      <Em y={680}>
        <div style={{ position: 'relative', width: 900, padding: '34px 50px 50px', borderRadius: 50, background: 'linear-gradient(180deg, #FFFFFF, #F4F1FB)', boxShadow: 'inset 0 -10px 0 rgba(0,0,0,0.05), 0 50px 90px rgba(10,4,30,0.6)', transform: `translateY(${(1 - painel) * 200}px) scale(${interpolate(painel, [0, 1], [0.8, 1])})`, opacity: Math.min(1, painel * 2) }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: 3, color: cor.muted }}>VALOR PROMOCIONAL ATÉ 05/12</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 120, lineHeight: 1.05, color: cor.laranja }}>R$ 197</div>
            <div style={{ padding: '14px 28px 10px', borderRadius: 999, background: 'linear-gradient(180deg, #4ADE80, #16A34A)', color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 44, boxShadow: '0 8px 0 #0F5F2D', transform: `scale(${interpolate(semJuros, [0, 1], [0.3, 1])})`, opacity: Math.min(1, semJuros * 3) }}>
              sem juros
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 6 }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 90, lineHeight: 1, color: cor.tinta }}>{n + 1}x</div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 70, lineHeight: 1, color: cor.tinta }}>de R$ {VALORES[n]}</div>
          </div>
          {/* trilho com os 6 pontos e o botão deslizante */}
          <div style={{ position: 'relative', height: 60, marginTop: 40 }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 22, height: 16, borderRadius: 8, background: '#E4E0F0' }} />
            <div style={{ position: 'absolute', left: 0, top: 22, height: 16, width: `${(desliza / 5) * 100}%`, borderRadius: 8, background: 'linear-gradient(90deg, #8B5CF6, #FF6A1F)' }} />
            {VALORES.map((_, i) => (
              <div key={i} style={{ position: 'absolute', left: `${(i / 5) * 100}%`, top: 14, width: 32, height: 32, marginLeft: -16, borderRadius: '50%', background: i <= desliza ? LARANJA : '#D3CEE4', border: '5px solid #fff', boxShadow: '0 3px 6px rgba(0,0,0,0.15)' }} />
            ))}
            <div style={{ position: 'absolute', left: `${(desliza / 5) * 100}%`, top: -6, width: 72, height: 72, marginLeft: -36, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFFFFF, #E9E6F2)', border: `8px solid ${LARANJA}`, boxShadow: '0 10px 20px rgba(0,0,0,0.3)' }} />
            {VALORES.map((_, i) => (
              <div key={`r${i}`} style={{ position: 'absolute', left: `${(i / 5) * 100}%`, top: 74, transform: 'translateX(-50%)', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, color: i === n ? cor.tinta : cor.muted }}>{i + 1}x</div>
            ))}
          </div>
        </div>
      </Em>
      <div style={{ position: 'absolute', left: 540 - 196, top: 1190, transform: `translateY(${(1 - cartao) * 500}px) perspective(1400px) rotateX(${12 - cartao * 4}deg) rotateY(${Math.sin(frame / 30) * 8}deg) scale(0.7)`, transformOrigin: '0 0' }}>
        <Cartao em={a.ini + 10} />
      </div>
      <Em y={1510}>
        <div style={{ padding: '16px 36px', borderRadius: 999, background: 'linear-gradient(180deg, #F87171, #DC2626)', color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, boxShadow: '0 9px 0 #991B1B, 0 20px 30px rgba(0,0,0,0.4)', transform: `translateY(${(1 - depois) * 260}px)`, opacity: Math.min(1, depois * 2) }}>
          Depois de 05/12: R$ 297
        </div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.3} />
      <Efeito nome="pop" em={em(a, 0.82)} volume={0.5} />
      <Efeito nome="whoosh" em={b.ini + 2} volume={0.3} />
      <Aviso />
    </Noite>
  );
};

/* 5. Fecho -------------------------------------------------------------------- */
export const CenaFecho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <FundoVivo paleta={cores.roxo} duracao={duracao}>
      <FechoPalmital manchete="Comece / *hoje mesmo.*" em={a.ini} len={a.fim - a.ini} />
    </FundoVivo>
  );
};
