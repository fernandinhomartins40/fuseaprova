import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Aviso, Em, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { cores } from '../contagem';
import { Cabeca, em, FechoPalmital } from '../campanha/Cabeca';
import { CelularApp } from '../campanha/CelularApp';
import { cor, fonte } from '../tema';
import { Cartao } from '../v7/cenas';
import { FundoVivo } from '../vivo';

// V49 · "Plantão" — a TV de tela plana liga na vinheta do PLANTÃO e corta para o jornal: saiu o concurso da Prefeitura de Palmital;
// três cartas viram com o jeito de se preparar; o celular gira com as telas reais; o cartão gira e solta as 6 parcelas.
// Voz Lucas. Paleta: azul-marinho de estúdio com o vermelho do plantão.

const VERMELHO = '#E5262B';

/** Estúdio: marinho limpo com uma luz que deriva devagar e vinheta nas bordas. */
const Estudio: React.FC<{ luz?: string; children?: React.ReactNode }> = ({ luz = 'rgba(229,38,43,0.35)', children }) => {
  const frame = useCurrentFrame();
  const lx = 540 + Math.sin(frame / 60) * 200;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0A1230 0%, #13205A 55%, #070C22 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: lx - 700, top: 560, width: 1400, height: 1400, borderRadius: '50%', background: `radial-gradient(circle, ${luz} 0%, transparent 62%)` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.45) 100%)' }} />
      {children}
    </AbsoluteFill>
  );
};

/* O plantão de verdade: TV de tela plana, vinheta, estúdio, tarja e letreiro ------- */
const LETREIRO = 'SAIU O CONCURSO DA PREFEITURA DE PALMITAL   •   49 CARGOS   •   INSCRIÇÕES ATÉ 27/12   •   PROVA EM 21/02   •   ';
const W = 952;
const H = 536;
const sai = { ...limita, easing: (x: number) => 1 - (1 - x) ** 3 };

/** Vinheta do plantão: vermelho com faixas de luz cruzando e a palavra que se fecha no centro. */
const Vinheta: React.FC<{ f: number }> = ({ f }) => {
  const esp = interpolate(f, [0, 16], [60, 10], sai);
  const esc = interpolate(f, [0, 16], [1.25, 1], sai);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, #F0353B 0%, #B5101A 55%, #5E0509 100%)', overflow: 'hidden' }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: 'absolute', top: -100, height: H + 200, width: 60 + i * 40, left: interpolate(f, [i * 3, 22 + i * 3], [-300, W + 200]), background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)', transform: 'skewX(-24deg)' }} />
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: H / 2 + 70, height: 6, background: '#fff', transform: `scaleX(${interpolate(f, [2, 14], [0, 1], sai)})`, opacity: 0.9 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: H / 2 - 92, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: esp, color: '#fff', transform: `scale(${esc})`, opacity: interpolate(f, [2, 8], [0, 1], limita), textShadow: '0 10px 30px rgba(0,0,0,0.35)' }}>
        PLANTÃO
      </div>
    </div>
  );
};

/** O estúdio do jornal: telão de LED ao fundo, o edital com o carimbo de publicado, tarja e letreiro. */
const Jornal: React.FC<{ f: number }> = ({ f }) => {
  const frame = useCurrentFrame();
  const doc = interpolate(f, [4, 20], [0, 1], sai);
  const carimbo = interpolate(f, [26, 32], [2.4, 1], sai);
  const tarja = interpolate(f, [10, 22], [0, 1], sai);
  const barra = interpolate(f, [16, 30], [0, 1], sai);
  const sub = interpolate(f, [26, 38], [0, 1], sai);
  const varre = ((frame % 120) / 120) * (W + 600) - 300;
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #0B1E4F 0%, #0F2F78 60%, #081638 100%)', overflow: 'hidden' }}>
      {/* telão de LED: painéis com uma luz que varre */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: 360, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, padding: 6, opacity: 0.55 }}>
        {Array.from({ length: 18 }, (_, i) => (
          <div key={i} style={{ borderRadius: 4, background: `linear-gradient(180deg, rgba(77,141,255,${0.18 + (i % 3) * 0.06}), rgba(20,60,160,0.12))` }} />
        ))}
      </div>
      <div style={{ position: 'absolute', top: 0, height: 360, left: varre, width: 220, background: 'linear-gradient(90deg, transparent, rgba(140,190,255,0.25), transparent)', transform: 'skewX(-18deg)' }} />
      {/* o edital */}
      <div style={{ position: 'absolute', left: 92, top: 74, width: 210, height: 270, borderRadius: 10, background: '#FBFAF6', boxShadow: '0 20px 40px rgba(0,0,0,0.45)', padding: '22px 20px', transform: `translateY(${(1 - doc) * 60}px) rotate(${-6 + Math.sin(frame / 30) * 1.2}deg)`, opacity: doc }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 30, color: cor.tinta, textAlign: 'center' }}>EDITAL</div>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 13, color: cor.muted, textAlign: 'center', marginBottom: 12 }}>Prefeitura de Palmital</div>
        {[1, 0.9, 1, 0.75, 1, 0.85, 0.6].map((w, i) => (
          <div key={i} style={{ height: 8, width: `${w * 100}%`, borderRadius: 4, background: '#D9D5CB', marginBottom: 10 }} />
        ))}
        <div style={{ position: 'absolute', left: 16, top: 150, padding: '4px 12px', border: '5px solid #D21F26', borderRadius: 8, color: '#D21F26', fontFamily: fonte.display, fontWeight: 800, fontSize: 30, transform: `rotate(-14deg) scale(${carimbo})`, opacity: f >= 26 ? 0.92 : 0, background: 'rgba(251,250,246,0.6)' }}>
          PUBLICADO
        </div>
      </div>
      <div style={{ position: 'absolute', left: 370, top: 118, opacity: doc, transform: `translateX(${(1 - doc) * 40}px)` }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: 5, color: cor.ouro }}>CONCURSO PÚBLICO</div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 66, lineHeight: 1.02, color: '#fff', marginTop: 8 }}>
          Prefeitura
          <br />
          de Palmital
        </div>
      </div>
      {/* selos de canto: ao vivo e hora */}
      <div style={{ position: 'absolute', left: 22, top: 20, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 6, background: VERMELHO, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: '#fff' }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', opacity: Math.floor(frame / 15) % 2 ? 0.3 : 1 }} />
        AO VIVO
      </div>
      <div style={{ position: 'absolute', right: 22, top: 20, padding: '6px 14px', borderRadius: 6, background: 'rgba(0,0,0,0.45)', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: '#fff' }}>12:00</div>
      {/* tarja: PLANTÃO + manchete + linha fina */}
      <div style={{ position: 'absolute', left: 0, top: 372, width: W }}>
        <div style={{ display: 'flex', alignItems: 'stretch', height: 72 }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '4px 22px 0', background: VERMELHO, fontFamily: fonte.display, fontWeight: 800, fontSize: 34, color: '#fff', transform: `translateX(${(tarja - 1) * 260}px)`, zIndex: 1 }}>PLANTÃO</div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '4px 22px 0', background: '#fff', clipPath: `inset(0 ${(1 - barra) * 100}% 0 0)`, fontFamily: fonte.display, fontWeight: 800, fontSize: 33, color: cor.tinta, whiteSpace: 'nowrap', overflow: 'hidden' }}>
            Saiu o concurso da Prefeitura de Palmital
          </div>
        </div>
        <div style={{ display: 'inline-block', padding: '7px 22px', background: '#0A1A44', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 24, color: '#fff', opacity: sub, transform: `translateY(${(1 - sub) * -20}px)` }}>
          49 cargos · Inscrições até 27/12 · Prova em 21/02
        </div>
      </div>
      {/* letreiro */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 44, background: '#05091A', borderTop: `3px solid ${cor.ouro}`, overflow: 'hidden', display: 'flex' }}>
        <div style={{ flex: 'none', zIndex: 1, padding: '0 14px', display: 'flex', alignItems: 'center', background: cor.ouro, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: cor.tinta }}>ÚLTIMAS</div>
        <div style={{ whiteSpace: 'nowrap', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, lineHeight: '41px', color: '#fff', transform: `translateX(${W - f * 5}px)` }}>{LETREIRO.repeat(3)}</div>
      </div>
    </div>
  );
};

/** Tela da TV: apagada, liga num clarão, roda a vinheta e corta para o estúdio com uma cortina branca. */
const Transmissao: React.FC<{ liga: number }> = ({ liga }) => {
  const frame = useCurrentFrame();
  const f = frame - liga;
  const CORTE = 34;
  const cortina = interpolate(f, [CORTE - 6, CORTE + 6], [-1, 1], limita);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#050608', overflow: 'hidden' }}>
      {f >= 0 && f < CORTE && <Vinheta f={f} />}
      {f >= CORTE && <Jornal f={f - CORTE} />}
      {f >= CORTE - 6 && f <= CORTE + 6 && <div style={{ position: 'absolute', top: 0, bottom: 0, width: W * 1.2, left: cortina * W * 1.1 - W * 0.1, background: 'linear-gradient(90deg, transparent, #fff 25%, #fff 75%, transparent)', transform: 'skewX(-18deg)' }} />}
      {f >= 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: interpolate(f, [0, 6], [0.9, 0], limita) }} />}
    </div>
  );
};

/** TV de tela plana: moldura fina, reflexo no vidro e pé de alumínio. */
const TV: React.FC<{ entra: number; liga: number }> = ({ entra, liga }) => {
  const frame = useCurrentFrame();
  const p = useMola(entra, { damping: 15, stiffness: 120 });
  return (
    <div style={{ position: 'relative', width: W + 28, transform: `perspective(2000px) translateY(${(1 - p) * 300 + Math.sin(frame / 40) * 4}px) rotateX(${(1 - p) * 30}deg) scale(${interpolate(p, [0, 1], [0.85, 1])})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ position: 'relative', width: W + 28, height: H + 28, padding: 14, borderRadius: 18, background: 'linear-gradient(180deg, #1C1F26, #0A0B0E)', boxShadow: '0 0 0 2px #2E323B, 0 50px 90px rgba(0,0,0,0.6)' }}>
        <div style={{ position: 'relative', width: W, height: H, borderRadius: 4, overflow: 'hidden' }}>
          <Transmissao liga={liga} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.10) 0%, transparent 35%)' }} />
        </div>
      </div>
      <div style={{ width: 150, height: 34, margin: '0 auto', background: 'linear-gradient(90deg, #5A5F69, #B9BEC8, #5A5F69)' }} />
      <div style={{ width: 380, height: 14, margin: '0 auto', borderRadius: 8, background: 'linear-gradient(90deg, #5A5F69, #C9CED8, #5A5F69)', boxShadow: '0 16px 26px rgba(0,0,0,0.5)' }} />
    </div>
  );
};

/** Dado do concurso: número grande e legenda, num cartão branco alinhado. */
const Dado: React.FC<{ valor: string; legenda: string; em: number; marca: string }> = ({ valor, legenda, em: t0, marca }) => {
  const p = useMola(t0, { damping: 13, stiffness: 170 });
  return (
    <div style={{ width: 300, padding: '24px 0 18px', borderRadius: 30, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', borderTop: `8px solid ${marca}`, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', textAlign: 'center', transform: `translateY(${(1 - p) * 120}px) scale(${interpolate(p, [0, 1], [0.7, 1])})`, opacity: Math.min(1, p * 2.5) }}>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 76, lineHeight: 1, color: cor.tinta }}>{valor}</div>
      <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, letterSpacing: 2, color: marca, marginTop: 6 }}>{legenda}</div>
    </div>
  );
};

/* 1. Plantão: saiu o concurso ------------------------------------------------- */
export const CenaGancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const liga = a.ini + 4;
  return (
    <Estudio>
      <Cabeca texto="Saiu o / *concurso!*" em={a.ini} tamanho={128} faixa={VERMELHO} corFaixa={cor.branco} />
      <Em y={690}>
        <TV entra={a.ini - 10} liga={liga} />
      </Em>
      <div style={{ position: 'absolute', left: 0, top: 1380, width: 1080, display: 'flex', justifyContent: 'center', gap: 30 }}>
        <Dado valor="49" legenda="CARGOS" em={em(a, 0.5)} marca={VERMELHO} />
        <Dado valor="27/12" legenda="INSCRIÇÕES" em={em(a, 0.68)} marca={cor.azul} />
        <Dado valor="21/02" legenda="PROVA" em={em(a, 0.86)} marca={cor.laranjaVivo} />
      </div>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      <Efeito nome="whoosh" em={liga} volume={0.4} />
      <Efeito nome="ding" em={liga + 12} volume={0.5} />
      <Efeito nome="pop" em={em(a, 0.5)} volume={0.4} />
      <Efeito nome="pop" em={em(a, 0.68)} volume={0.4} />
      <Efeito nome="pop" em={em(a, 0.86)} volume={0.4} />
      <Aviso />
    </Estudio>
  );
};

/* 2. As três cartas do preparo ------------------------------------------------- */
const CARTAS = [
  { t: 'Conteúdo\ndo cargo', c: cor.azul, d: 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z' },
  { t: 'Questões\nda banca', c: cor.laranjaVivo, d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01' },
  { t: 'Revisão\ndos erros', c: cor.verde, d: 'M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8M18 2v4h-4M6 22v-4h4' },
];

const Carta: React.FC<{ i: number; em: number }> = ({ i, em: t0 }) => {
  const frame = useCurrentFrame();
  const p = useMola(t0, { damping: 13, stiffness: 110 });
  const ok = useMola(t0 + 16, { damping: 9, stiffness: 220 });
  const c = CARTAS[i];
  const giro = interpolate(p, [0, 1], [180, 0]);
  const frente = giro < 90;
  return (
    <div style={{ width: 300, height: 450, transform: `perspective(1400px) rotateY(${giro}deg) translateY(${Math.sin(frame / 20 + i * 2) * 10 + (1 - p) * -120}px)`, opacity: Math.min(1, p * 3) }}>
      {frente ? (
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 40, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.06), 0 40px 60px rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 50 }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: 4, color: cor.muted }}>PASSO {i + 1}</div>
          <div style={{ marginTop: 22, width: 150, height: 150, borderRadius: 44, background: `radial-gradient(circle at 35% 25%, ${c.c}AA, ${c.c})`, boxShadow: 'inset 0 4px 0 rgba(255,255,255,0.35), inset 0 -8px 0 rgba(0,0,0,0.2), 0 14px 24px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="92" height="92" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={c.d} />
            </svg>
          </div>
          <div style={{ marginTop: 30, fontFamily: fonte.display, fontWeight: 800, fontSize: 48, lineHeight: 1.02, color: cor.tinta, textAlign: 'center', whiteSpace: 'pre-line' }}>{c.t}</div>
          <div style={{ position: 'absolute', right: -18, top: -18, width: 80, height: 80, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #4ADE80, #15803D)', border: '5px solid #fff', boxShadow: '0 8px 16px rgba(0,0,0,0.35)', transform: `scale(${ok})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
        </div>
      ) : (
        <div style={{ width: '100%', height: '100%', borderRadius: 40, transform: 'scaleX(-1)', background: `repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 14px, transparent 14px 28px), linear-gradient(160deg, #F2543F, #9E1A16)`, border: '8px solid #fff', boxShadow: '0 40px 60px rgba(0,0,0,0.45)' }} />
      )}
    </div>
  );
};

/** Barra até a prova: enche um terço a cada passo falado, de "hoje" até "prova 21/02". */
const Progresso: React.FC<{ quando: number[] }> = ({ quando }) => {
  const frame = useCurrentFrame();
  const enche = interpolate(frame, [quando[0], quando[0] + 12, quando[1], quando[1] + 12, quando[2], quando[2] + 12], [0, 1 / 3, 1 / 3, 2 / 3, 2 / 3, 1], limita);
  const entra = interpolate(frame, [quando[0] - 10, quando[0]], [0, 1], limita);
  return (
    <div style={{ position: 'absolute', left: 120, top: 1390, width: 840, opacity: entra }}>
      <div style={{ position: 'relative', height: 44, borderRadius: 22, background: 'rgba(255,255,255,0.14)', boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.4)' }}>
        <div style={{ position: 'absolute', left: 6, top: 6, bottom: 6, width: `calc(${enche * 100}% - 12px)`, minWidth: 32, borderRadius: 16, background: 'linear-gradient(180deg, #4ADE80, #15803D)', boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.4), 0 0 24px rgba(74,222,128,0.6)' }} />
        {[1, 2].map((k) => (
          <div key={k} style={{ position: 'absolute', left: `${(k / 3) * 100}%`, top: -8, width: 6, height: 60, borderRadius: 3, background: 'rgba(255,255,255,0.5)' }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, letterSpacing: 2, color: 'rgba(255,255,255,0.8)' }}>
        <span>HOJE</span>
        <span style={{ color: enche >= 0.99 ? '#4ADE80' : 'rgba(255,255,255,0.8)', transform: `scale(${1 + Math.max(0, Math.sin(Math.min(Math.PI, (frame - quando[2] - 12) / 5))) * 0.15})`, transformOrigin: '100% 50%' }}>PROVA 21/02</span>
      </div>
    </div>
  );
};

export const CenaPreparar: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const quando = [em(a, 0.22), em(a, 0.52), em(a, 0.8)];
  return (
    <Estudio luz="rgba(29,111,224,0.5)">
      <Cabeca texto="Como se / *preparar?*" em={a.ini} tamanho={124} faixa={cor.ouro} />
      <div style={{ position: 'absolute', left: 0, top: 820, width: 1080, display: 'flex', justifyContent: 'center', gap: 34 }}>
        {quando.map((q, i) => (
          <Carta key={i} i={i} em={q} />
        ))}
      </div>
      <Progresso quando={quando} />
      {quando.map((q, i) => (
        <React.Fragment key={i}>
          <Efeito nome="whoosh" em={q} volume={0.3} />
          <Efeito nome="pop" em={q + 16} volume={0.4} />
        </React.Fragment>
      ))}
      <Aviso />
    </Estudio>
  );
};

/* 3. Já vem pronto: o celular com as telas reais ------------------------------- */
/** Item da coluna ao lado do celular: número, texto e um traço que liga ao aparelho. */
const Etiqueta: React.FC<{ n: number; texto: string; em: number; y: number }> = ({ n, texto, em: t0, y }) => {
  const p = useMola(t0, { damping: 13, stiffness: 160 });
  return (
    <div style={{ position: 'absolute', top: y, left: 560, display: 'flex', alignItems: 'center', transform: `translateX(${(1 - p) * 260}px)`, opacity: Math.min(1, p * 2) }}>
      <div style={{ width: 40 * p, height: 4, borderRadius: 2, background: cor.ouro, marginRight: 14 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, width: 420, padding: '16px 20px', borderRadius: 26, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: '0 20px 40px rgba(0,0,0,0.45)' }}>
        <div style={{ flex: 'none', width: 56, height: 56, borderRadius: 18, background: `linear-gradient(180deg, ${cor.laranjaVivo}, ${cor.laranja})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 34, color: '#fff', paddingTop: 4 }}>{n}</div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 42, lineHeight: 1.05, color: cor.tinta, whiteSpace: 'nowrap', paddingTop: 4 }}>{texto}</div>
      </div>
    </div>
  );
};

export const CenaApp: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const cel = useMola(a.ini - 6, { damping: 14, stiffness: 110 });
  const quando = [em(a, 0.3), em(a, 0.55), em(a, 0.82)];
  return (
    <Estudio luz="rgba(255,194,51,0.35)">
      <Cabeca texto="No Fuse Aprova, / *já vem pronto.*" em={a.ini} tamanho={108} faixa={cor.ouro} />
      <div style={{ position: 'absolute', left: 120, top: 690, transform: `translateY(${(1 - cel) * 1100 + Math.sin(frame / 22) * 8}px) perspective(1600px) rotateY(${(1 - cel) * 70 + 10 + Math.sin(frame / 30) * 6}deg) rotateX(4deg)` }}>
        <CelularApp
          largura={390}
          fim={duracao}
          telas={[
            { tipo: 'trilha', em: a.ini },
            { tipo: 'questao', em: quando[1] },
            { tipo: 'simulado', em: quando[2] },
          ]}
        />
      </div>
      <Etiqueta n={1} texto="Trilha do cargo" em={quando[0]} y={840} />
      <Etiqueta n={2} texto="+10 mil questões" em={quando[1]} y={1010} />
      <Etiqueta n={3} texto="Simulados" em={quando[2]} y={1180} />
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.35} />
      ))}
      <Aviso />
    </Estudio>
  );
};

/* 4. Oferta: o cartão gira e solta as 6 parcelas -------------------------------- */
const Parcela: React.FC<{ n: number; em: number }> = ({ n, em: t0 }) => {
  const p = useMola(t0, { damping: 11, stiffness: 170 });
  const col = (n - 1) % 3;
  const lin = Math.floor((n - 1) / 3);
  // sai do cartão (acima) e cai no lugar da grade
  const dx = (1 - p) * (1 - col) * 280;
  const dy = (1 - p) * -(260 + lin * 130);
  return (
    <div style={{ width: 290, padding: '14px 0', borderRadius: 24, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: 'inset 0 -5px 0 rgba(0,0,0,0.07), 0 16px 30px rgba(0,0,0,0.4)', textAlign: 'center', transform: `translate(${dx}px, ${dy}px) scale(${interpolate(p, [0, 1], [0.3, 1])}) rotate(${(1 - p) * (col - 1) * 25}deg)`, opacity: Math.min(1, p * 3) }}>
      <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: 2, color: cor.muted }}>{n}ª PARCELA</div>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, lineHeight: 1.05, color: cor.tinta }}>R$ 32,83</div>
    </div>
  );
};

export const CenaOferta: React.FC<PropsCena> = ({ falas }) => {
  const [a, b] = falas;
  const frame = useCurrentFrame();
  const preco = useMola(a.ini + 2, { damping: 11, stiffness: 150 });
  const cartao = em(a, 0.42);
  const solta = em(a, 0.62);
  const depois = useMola(b.ini + 2, { damping: 13, stiffness: 150 });
  const brilho = interpolate(frame, [a.ini + 10, a.ini + 40], [-30, 130], limita);
  return (
    <Estudio luz="rgba(255,106,31,0.45)">
      <Cabeca texto="Em até 6x / *sem juros.*" em={a.ini} tamanho={124} faixa={cor.ouro} />
      <Em y={640}>
        <div style={{ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 26, padding: '18px 44px', borderRadius: 40, background: 'linear-gradient(180deg, #FFFFFF, #FFF5EC)', boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.06), 0 30px 60px rgba(0,0,0,0.45)', transform: `scale(${interpolate(preco, [0, 1], [0.4, 1])})`, opacity: Math.min(1, preco * 2) }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: cor.muted, lineHeight: 1.2, textAlign: 'right' }}>
            ATÉ
            <br />
            05/12
          </div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 150, lineHeight: 1, color: cor.laranja, paddingTop: 12 }}>R$ 197</div>
          <div style={{ position: 'absolute', top: -20, bottom: -20, left: `${brilho}%`, width: 100, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)', transform: 'skewX(-20deg)' }} />
        </div>
      </Em>
      <div style={{ position: 'absolute', left: 540 - 280 * 0.8, top: 870, transform: 'scale(0.8)', transformOrigin: '0 0' }}>
        <Cartao em={cartao} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1190, width: 1080, display: 'grid', gridTemplateColumns: 'repeat(3, 290px)', justifyContent: 'center', gap: 20 }}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Parcela key={n} n={n} em={solta + (n - 1) * 3} />
        ))}
      </div>
      <Em y={1470}>
        <div style={{ padding: '16px 36px', borderRadius: 999, background: 'linear-gradient(180deg, #F87171, #DC2626)', color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, boxShadow: '0 9px 0 #991B1B, 0 20px 30px rgba(0,0,0,0.4)', transform: `translateY(${(1 - depois) * 260}px)`, opacity: Math.min(1, depois * 2) }}>
          Depois de 05/12: R$ 297
        </div>
      </Em>
      <Efeito nome="ding" em={a.ini + 2} volume={0.45} />
      <Efeito nome="whoosh" em={cartao} volume={0.35} />
      <Efeito nome="pop" em={solta} volume={0.45} />
      <Efeito nome="whoosh" em={b.ini + 2} volume={0.3} />
      <Aviso />
    </Estudio>
  );
};

/* 5. Fecho -------------------------------------------------------------------- */
export const CenaFecho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <FundoVivo paleta={cores.coral} duracao={duracao}>
      <FechoPalmital manchete="Garanta / *o seu agora.*" em={a.ini} len={a.fim - a.ini} />
    </FundoVivo>
  );
};
