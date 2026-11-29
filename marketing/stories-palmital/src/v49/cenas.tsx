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

// V49 · "Plantão" — a TV antiga liga com chiado e entra o PLANTÃO: saiu o concurso da Prefeitura de Palmital;
// três cartas viram com o jeito de se preparar; o celular gira com as telas reais; o cartão gira e solta as 6 parcelas.
// Voz Lucas. Paleta: azul-marinho de estúdio com o vermelho do plantão.

const VERMELHO = '#E5262B';

/** Estúdio: marinho com uma luz que deriva, grade em perspectiva no chão e partículas subindo. */
const Estudio: React.FC<{ luz?: string; children?: React.ReactNode }> = ({ luz = 'rgba(229,38,43,0.45)', children }) => {
  const frame = useCurrentFrame();
  const lx = 540 + Math.sin(frame / 45) * 260;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0A1230 0%, #14215A 55%, #070C22 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: lx - 700, top: 500, width: 1400, height: 1400, borderRadius: '50%', background: `radial-gradient(circle, ${luz} 0%, transparent 62%)` }} />
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, opacity: 0.22 }}>
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`v${i}`} x1={540 + (i - 6) * 40} y1={1180} x2={540 + (i - 6) * 260} y2={1920} stroke="#7FA7FF" strokeWidth={2} />
        ))}
        {Array.from({ length: 8 }, (_, i) => {
          const z = ((i / 8 + frame / 240) % 1) ** 2;
          return <line key={`h${i}`} x1={0} y1={1180 + z * 740} x2={1080} y2={1180 + z * 740} stroke="#7FA7FF" strokeWidth={2} />;
        })}
      </svg>
      {Array.from({ length: 22 }, (_, i) => {
        const y = 1920 - ((frame * (1 + random(`v${i}`) * 2) + random(`y${i}`) * 1920) % 2000);
        return <div key={i} style={{ position: 'absolute', left: random(`x${i}`) * 1080, top: y, width: 6, height: 6, borderRadius: '50%', background: '#fff', opacity: 0.15 + random(`o${i}`) * 0.35 }} />;
      })}
      {children}
    </AbsoluteFill>
  );
};

/** Pílula de informação com ícone redondo; entra com mola no quadro `em`. */
const Pilula: React.FC<{ texto: string; em: number; marca?: string; icone: React.ReactNode }> = ({ texto, em: t0, marca = VERMELHO, icone }) => {
  const p = useMola(t0, { damping: 12, stiffness: 170 });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 30px 14px 14px', borderRadius: 999, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: 'inset 0 -5px 0 rgba(0,0,0,0.07), 0 18px 34px rgba(0,0,0,0.4)', transform: `scale(${interpolate(p, [0, 1], [0.4, 1])}) translateY(${(1 - p) * 60}px)`, opacity: Math.min(1, p * 2.5) }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, ${marca}CC, ${marca})`, boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icone}</div>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1, color: cor.tinta, whiteSpace: 'nowrap', paddingTop: 6 }}>{texto}</div>
    </div>
  );
};

const ic = (d: string) => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const ICONE = {
  pessoas: ic('M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8'),
  calendario: ic('M3 5h18v16H3zM16 3v4M8 3v4M3 10h18'),
  lapis: ic('M4 20h4L20 8l-4-4L4 16zM14 6l4 4'),
};

/* A TV de tubo ---------------------------------------------------------------- */
const TICKER = 'SAIU O CONCURSO DA PREFEITURA DE PALMITAL  •  49 CARGOS  •  INSCRIÇÕES ATÉ 27/12  •  PROVA EM 21/02  •  ';

const Tela: React.FC<{ liga: number }> = ({ liga }) => {
  const frame = useCurrentFrame();
  const f = frame - liga;
  const linha = interpolate(f, [0, 3, 7], [0, 0.012, 1], limita);
  const chiado = f >= 4 && f < 16;
  const pulso = 1 + Math.sin(f / 6) * 0.015;
  return (
    <div style={{ position: 'absolute', inset: 0, borderRadius: 46, overflow: 'hidden', background: '#0B0D10' }}>
      {f >= 0 && (
        <div style={{ position: 'absolute', inset: 0, transform: `scaleY(${linha})`, background: f < 4 ? '#fff' : 'transparent' }}>
          {chiado && (
            <div style={{ position: 'absolute', inset: 0, background: `repeating-radial-gradient(circle at ${random(`cx${f}`) * 600}px ${random(`cy${f}`) * 440}px, #E8E8E8 0 1px, #3A3A3A 2px 3px, #9A9A9A 4px 5px)` }} />
          )}
          {f >= 16 && (
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 40%, #FF4A4F, ${VERMELHO} 45%, #7A0B10)` }}>
              <div style={{ position: 'absolute', left: 26, top: 22, display: 'flex', alignItems: 'center', gap: 10, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, letterSpacing: 3, color: '#fff' }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', opacity: Math.floor(f / 12) % 2 ? 0.25 : 1 }} />
                AO VIVO
              </div>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 104, lineHeight: 1, color: '#fff', letterSpacing: 2, textShadow: '0 8px 0 rgba(0,0,0,0.25)', transform: `scale(${interpolate(f, [16, 26], [1.6, 1], limita) * pulso})` }}>
                PLANTÃO
              </div>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: 2, color: 'rgba(255,255,255,0.92)', opacity: interpolate(f, [24, 32], [0, 1], limita) }}>
                PREFEITURA DE PALMITAL
              </div>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 74, background: '#0E0F14', borderTop: `5px solid ${cor.ouro}`, overflow: 'hidden' }}>
                <div style={{ position: 'absolute', left: 0, top: 14, whiteSpace: 'nowrap', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 34, color: cor.ouro, transform: `translateX(${600 - (f - 16) * 7}px)` }}>
                  {TICKER.repeat(3)}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {/* linhas de varredura, vinheta do tubo e reflexo do vidro */}
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(180deg, rgba(0,0,0,0.16) 0 2px, transparent 2px 5px)', transform: `translateY(${(frame % 5) * 1}px)` }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 46, boxShadow: 'inset 0 0 70px 18px rgba(0,0,0,0.65)' }} />
      <div style={{ position: 'absolute', left: -40, top: -120, width: 420, height: 320, borderRadius: '50%', background: 'linear-gradient(160deg, rgba(255,255,255,0.28), transparent 60%)', transform: 'rotate(-18deg)' }} />
    </div>
  );
};

const TV: React.FC<{ entra: number; liga: number }> = ({ entra, liga }) => {
  const frame = useCurrentFrame();
  const p = useMola(entra, { damping: 12, stiffness: 120 });
  const balanco = Math.sin(frame / 26) * 1.5;
  const knob = (giro: number) => (
    <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #F5F1E8, #B9B2A2 60%, #6E6758)', boxShadow: 'inset 0 -4px 6px rgba(0,0,0,0.35), 0 6px 10px rgba(0,0,0,0.45)', position: 'relative', transform: `rotate(${giro}deg)` }}>
      <div style={{ position: 'absolute', left: 38, top: 8, width: 8, height: 26, borderRadius: 4, background: '#3A352C' }} />
    </div>
  );
  return (
    <div style={{ position: 'relative', width: 820, height: 640, transform: `scale(${interpolate(p, [0, 1], [0.55, 1])}) translateY(${(1 - p) * 500}px) rotate(${(1 - p) * -10 + balanco}deg)`, opacity: Math.min(1, p * 2) }}>
      {/* antenas */}
      {[-1, 1].map((l) => (
        <div key={l} style={{ position: 'absolute', left: 405, top: -150, width: 8, height: 190, borderRadius: 4, background: 'linear-gradient(90deg, #8E939C, #E8EBF0, #8E939C)', transformOrigin: '50% 100%', transform: `rotate(${l * (28 + Math.sin(frame / 18 + l) * 3)}deg)` }}>
          <div style={{ position: 'absolute', left: -8, top: -14, width: 24, height: 24, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff, #9AA0AA)' }} />
        </div>
      ))}
      <div style={{ position: 'absolute', left: 340, top: 10, width: 140, height: 50, borderRadius: '70px 70px 0 0', background: 'linear-gradient(180deg, #4A4F5A, #23262D)' }} />
      {/* gabinete */}
      <div style={{ position: 'absolute', left: 0, top: 50, width: 820, height: 560, borderRadius: 64, background: 'linear-gradient(160deg, #F2543F 0%, #C4271F 45%, #7E1210 100%)', boxShadow: 'inset 0 4px 0 rgba(255,255,255,0.35), inset 0 -12px 0 rgba(0,0,0,0.25), 0 60px 90px rgba(0,0,0,0.55)' }}>
        <div style={{ position: 'absolute', left: 34, top: 34, width: 600, height: 492, borderRadius: 54, background: 'linear-gradient(180deg, #2B2E35, #121419)', boxShadow: 'inset 0 6px 14px rgba(0,0,0,0.7)', padding: 24 }}>
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Tela liga={liga} />
          </div>
        </div>
        <div style={{ position: 'absolute', left: 660, top: 60, width: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
          {knob(interpolate(frame, [liga - 10, liga], [-120, 30], limita))}
          {knob(-40 + Math.sin(frame / 40) * 4)}
          <div style={{ width: 104, height: 170, borderRadius: 18, background: 'repeating-linear-gradient(180deg, #5A0E0C 0 8px, #9D1D18 8px 16px)', boxShadow: 'inset 0 3px 8px rgba(0,0,0,0.5)' }} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 60, borderRadius: '64px 64px 0 0', background: 'linear-gradient(180deg, rgba(255,255,255,0.22), transparent)' }} />
      </div>
      {[150, 600].map((x) => (
        <div key={x} style={{ position: 'absolute', left: x, top: 600, width: 70, height: 40, background: 'linear-gradient(180deg, #3A3D45, #15171C)', clipPath: 'polygon(15% 0, 85% 0, 100% 100%, 0 100%)' }} />
      ))}
    </div>
  );
};

/* 1. Plantão: saiu o concurso ------------------------------------------------- */
export const CenaGancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <Estudio>
      <Cabeca texto="Saiu o / *concurso!*" em={a.ini} tamanho={128} faixa={VERMELHO} corFaixa={cor.branco} />
      <Em y={740}>
        <div style={{ transform: 'scale(0.88)', transformOrigin: '50% 0' }}>
          <TV entra={a.ini - 8} liga={a.ini + 6} />
        </div>
      </Em>
      <div style={{ position: 'absolute', left: 0, top: 1350, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
        <div style={{ display: 'flex', gap: 22 }}>
          <Pilula texto="49 cargos" em={em(a, 0.5)} icone={ICONE.pessoas} />
          <Pilula texto="Prova 21/02" em={em(a, 0.82)} icone={ICONE.lapis} marca={cor.laranjaVivo} />
        </div>
        <Pilula texto="Inscrições até 27/12" em={em(a, 0.95)} icone={ICONE.calendario} marca={cor.azul} />
      </div>
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.35} />
      <Efeito nome="ding" em={a.ini + 22} volume={0.5} />
      <Efeito nome="pop" em={em(a, 0.5)} volume={0.4} />
      <Efeito nome="pop" em={em(a, 0.82)} volume={0.4} />
      <Efeito nome="pop" em={em(a, 0.95)} volume={0.4} />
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
    <div style={{ width: 300, height: 450, transform: `perspective(1400px) rotateY(${giro}deg) translateY(${Math.sin(frame / 20 + i * 2) * 10 + (1 - p) * -120}px) rotate(${(i - 1) * 4}deg)`, opacity: Math.min(1, p * 3) }}>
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

/** Barra até a prova: enche um terço a cada passo falado; a bandeira de 21/02 espera no fim. */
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
      <div style={{ position: 'absolute', right: 6, top: -112, transformOrigin: '100% 100%', transform: `rotate(${Math.sin(frame / 8) * 3}deg)` }}>
        <div style={{ width: 8, height: 130, borderRadius: 4, background: '#E5E7EB' }} />
        <div style={{ position: 'absolute', right: 8, top: 0, padding: '8px 16px', background: 'linear-gradient(180deg, #F87171, #DC2626)', color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 32, whiteSpace: 'nowrap', boxShadow: '0 8px 16px rgba(0,0,0,0.4)' }}>Prova 21/02</div>
      </div>
      <div style={{ marginTop: 22, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, letterSpacing: 3, color: 'rgba(255,255,255,0.85)' }}>SEU CAMINHO ATÉ A PROVA</div>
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
const Etiqueta: React.FC<{ texto: string; em: number; lado: 1 | -1; y: number }> = ({ texto, em: t0, lado, y }) => {
  const frame = useCurrentFrame();
  const p = useMola(t0, { damping: 12, stiffness: 160 });
  return (
    <div style={{ position: 'absolute', top: y, [lado < 0 ? 'right' : 'left']: lado < 0 ? 680 : 640, transform: `translateX(${(1 - p) * lado * 300}px) translateY(${Math.sin(frame / 18 + y) * 6}px)`, opacity: Math.min(1, p * 2) }}>
      <div style={{ padding: '18px 30px', borderRadius: 26, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: 'inset 0 -5px 0 rgba(0,0,0,0.07), 0 20px 40px rgba(0,0,0,0.45)', fontFamily: fonte.display, fontWeight: 800, fontSize: 44, lineHeight: 1.05, color: cor.tinta, whiteSpace: 'nowrap', borderLeft: lado > 0 ? `10px solid ${cor.laranjaVivo}` : undefined, borderRight: lado < 0 ? `10px solid ${cor.laranjaVivo}` : undefined }}>
        {texto}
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
      <div style={{ position: 'absolute', left: 540 - 195, top: 680, transform: `translateY(${(1 - cel) * 1100 + Math.sin(frame / 22) * 8}px) perspective(1600px) rotateY(${(1 - cel) * 70 + Math.sin(frame / 30) * 10}deg) rotateX(4deg)` }}>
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
      <Etiqueta texto="Trilha do cargo" em={quando[0]} lado={-1} y={800} />
      <Etiqueta texto="+10 mil questões" em={quando[1]} lado={1} y={1020} />
      <Etiqueta texto="Simulados" em={quando[2]} lado={-1} y={1240} />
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
