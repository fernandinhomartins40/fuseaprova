// Convites do grupo de Sengés que abrem com um diálogo gerado por IA (8-grupo-sala e 9-grupo-paroquia), no molde do
// 7-apresentador aprovado: o clipe sem logo, a enquete grande e legível, o app rápido (sem preço) e o encerramento com o
// logo grande e o botão do grupo. Cada um com uma estética própria (pedido do dono: cidade pequena cansa do mesmo visual).
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { Clarao, luzQuente, Poeira } from '../mundos/kit';
import { type Ambiente, Celular, Etiqueta, FundoMarca, M, Obj, Titulo } from '../mundos/marca';
import { BotaoGrupo, type DadosAnuncio, type Questao } from './anuncio12';
import { Aviso, q, useD } from './molde';
import { cenaApp, cenaClipe, Faisca } from './piloto';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });
const useQ = () => (useD() as DadosAnuncio).questao as Questao;
const VERDE = '#25D366';
const VERDE_ESC = '#128C7E';
const ZAP = '#075E54';

const SALA: Ambiente = { fundo: ['#FFFBF2', '#F4EFE2', '#D9F1E3'], luz: 'rgba(37,211,102,0.2)', vinheta: 'rgba(18,140,126,0.2)', claro: true };
const POENTE: Ambiente = { fundo: ['#072B33', '#5E2A16', '#E8692B'], luz: 'rgba(255,170,90,0.38)', vinheta: 'rgba(4,14,18,0.5)' };

/* ---- transições da sala --------------------------------------------------------------------------- */
type SP = Record<string, never>;
type PT = TransitionPresentationComponentProps<SP>;
/** Balão de conversa: a cena nova abre num balão que cresce do canto de baixo. */
const Balao: React.FC<PT> = ({ children, presentationDirection, presentationProgress: p }) => {
  const e = Easing.bezier(0.65, 0, 0.35, 1)(p);
  if (presentationDirection === 'exiting') return <AbsoluteFill style={{ transform: `scale(${1 - e * 0.06})`, filter: `brightness(${1 - e * 0.25})` }}>{children}</AbsoluteFill>;
  const r = e * 2300;
  return <AbsoluteFill style={{ clipPath: `circle(${r}px at 86% 84%)` }}>{children}</AbsoluteFill>;
};
const balao = (): TransitionPresentation<SP> => ({ component: Balao, props: {} as SP });

/** Notificação: a cena nova desce do topo como um aviso do celular, com borda arredondada e sombra. */
const Notifica: React.FC<PT> = ({ children, presentationDirection, presentationProgress: p }) => {
  const e = Easing.bezier(0.7, 0, 0.25, 1)(p);
  if (presentationDirection === 'exiting') return <AbsoluteFill style={{ transform: `translateY(${e * 260}px) scale(${1 - e * 0.08})`, filter: `blur(${e * 8}px) brightness(${1 - e * 0.3})` }}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ transform: `translateY(${-(1 - e) * 1920}px)`, borderRadius: `0 0 ${(1 - e) * 120}px ${(1 - e) * 120}px`, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.35)' }}>
      {children}
    </AbsoluteFill>
  );
};
const notifica = (): TransitionPresentation<SP> => ({ component: Notifica, props: {} as SP });

/* ---- peças ------------------------------------------------------------------------------------------- */
const IconeZap: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ width: t, height: t, borderRadius: t * 0.26, background: `linear-gradient(160deg, ${VERDE}, ${VERDE_ESC})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <svg width={t * 0.6} height={t * 0.6} viewBox="0 0 24 24">
      <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2h9A3.5 3.5 0 0 1 20 5.5v7a3.5 3.5 0 0 1-3.5 3.5H10l-4.5 4v-4A3.5 3.5 0 0 1 4 12.5z" fill="#fff" />
    </svg>
  </div>
);

/** Notificação do celular que cai do topo e assenta. */
const Notificacao: React.FC<{ em: number; y: number; hora: string; titulo: string; texto: string }> = ({ em, y, hora, titulo, texto }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 13, stiffness: 150 });
  return (
    <div style={{ position: 'absolute', left: 50, right: 50, top: y, display: 'flex', alignItems: 'center', gap: 26, padding: '24px 30px', borderRadius: 40, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)', boxShadow: '0 24px 50px rgba(0,60,50,0.22)', transform: `translateY(${-(1 - m) * 320}px) scale(${0.9 + 0.1 * m})`, opacity: Math.min(1, m * 2), filter: m < 0.7 ? `blur(${(0.7 - m) * 10}px)` : undefined }}>
      <IconeZap t={96} />
      <div style={{ flex: 1, fontFamily: fonte.corpo }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 800, color: '#1C2B2D' }}>
          <span>{titulo}</span>
          <span style={{ fontWeight: 600, color: '#7A8A8C' }}>{hora}</span>
        </div>
        <div style={{ fontSize: 34, fontWeight: 700, color: '#33484B', marginTop: 4 }}>{texto}</div>
      </div>
    </div>
  );
};

/** Enquete do WhatsApp com a questão real da banca, desenhada no tamanho do vídeo (legível, sem celular). */
const EnqueteGrande: React.FC<{ em: number; top: number }> = ({ em, top }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qq = useQ();
  const m = mola(f, fps, em, { damping: 14, stiffness: 110 });
  return (
    <div style={{ position: 'absolute', left: 70, right: 70, top, padding: '34px 40px 26px', borderRadius: '44px 44px 44px 12px', background: '#fff', boxShadow: '0 40px 80px rgba(0,60,50,0.22), inset 0 -8px 0 rgba(0,0,0,0.04)', fontFamily: fonte.corpo, transform: `translateY(${(1 - m) * 500}px) rotate(${(1 - m) * -4}deg)`, opacity: Math.min(1, m * 2) }}>
      <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: '0.06em', color: VERDE_ESC }}>QUESTÃO DO DIA · {qq.banca.toUpperCase()}</div>
      <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.18, color: '#14231F', marginTop: 12 }}>{qq.enunciado}</div>
      {qq.alternativas.map(([l, t], i) => {
        const o = interpolate(f, [em + 8 + i * 4, em + 16 + i * 4], [0, 1], CLAMP);
        return (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 20, opacity: o, transform: `translateX(${(1 - o) * 40}px)` }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, border: `5px solid ${VERDE_ESC}`, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 44, fontWeight: 700, color: '#14231F' }}>{l}) {t}</div>
              <div style={{ marginTop: 10, height: 10, borderRadius: 5, background: '#E6ECEA' }} />
            </div>
          </div>
        );
      })}
      <div style={{ fontSize: 26, color: '#7A8A8C', marginTop: 18, textAlign: 'right' }}>ENQUETE · 08:00 ✓✓</div>
    </div>
  );
};

/** A mesma enquete como tela de celular (390×844), com letra grande para ler no celular inclinado. */
const TelaEnquete: React.FC<{ em: number }> = ({ em }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qq = useQ();
  const d = useD();
  const m = mola(f, fps, em, { damping: 15, stiffness: 120 });
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#ECE5DD', fontFamily: fonte.corpo }}>
      <div style={{ height: 104, background: ZAP, display: 'flex', alignItems: 'flex-end', padding: '0 14px 12px', gap: 10 }}>
        <IconeZap t={42} />
        <div style={{ color: '#fff' }}>
          <div style={{ fontWeight: 800, fontSize: 18 }}>Fuse Aprova · {d.cidade}</div>
          <div style={{ fontSize: 12, opacity: 0.85 }}>grupo de estudos</div>
        </div>
      </div>
      <div style={{ margin: '14px auto 0', width: 190, padding: '6px 10px', borderRadius: 8, background: '#FFF3C4', fontSize: 14, fontWeight: 700, color: '#5B4B12', textAlign: 'center' }}>Questão do dia · 8h</div>
      <div style={{ margin: '12px 10px 0 22px', padding: 14, borderRadius: 14, background: '#fff', boxShadow: '0 1px 1px rgba(0,0,0,0.12)', transform: `translateY(${(1 - m) * 60}px)`, opacity: m }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: VERDE_ESC }}>Banca {qq.banca}</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#111', lineHeight: 1.22, marginTop: 4 }}>{qq.enunciado}</div>
        {qq.alternativas.map(([l, t]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 12, fontSize: 19, fontWeight: 600, color: '#111' }}>
            <div style={{ width: 19, height: 19, borderRadius: 10, border: `2.5px solid ${VERDE_ESC}` }} />
            <span>{l}) {t}</span>
          </div>
        ))}
        <div style={{ fontSize: 12, color: '#667781', marginTop: 10, textAlign: 'right' }}>ENQUETE · 08:00</div>
      </div>
      <div style={{ margin: '14px 22px 0 60px', padding: '10px 14px', borderRadius: 14, background: '#D9FDD3', fontSize: 16, color: '#111', opacity: interpolate(f, [em + 40, em + 50], [0, 1], CLAMP) }}>
        <b>20h</b> · resposta comentada ✅
      </div>
    </div>
  );
};

/** Balões de conversa 3D flutuando nas bordas (profundidade com desfoque). */
const Baloes: React.FC = () => {
  const f = useCurrentFrame();
  const itens = [
    { x: 70, y: 1480, l: 150, verde: true, z: 0.2 },
    { x: 880, y: 560, l: 120, verde: false, z: 0.6 },
    { x: 900, y: 1600, l: 100, verde: false, z: 0.9 },
    { x: 40, y: 380, l: 90, verde: true, z: 1 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {itens.map((b, i) => {
        const fase = random(`b${i}`) * 6;
        const dy = Math.sin(f / (30 + i * 7) + fase) * 18;
        return (
          <div key={i} style={{ position: 'absolute', left: b.x, top: b.y + dy, width: b.l, height: b.l * 0.72, borderRadius: `${b.l * 0.36}px ${b.l * 0.36}px ${b.l * 0.36}px 8px`, background: b.verde ? `linear-gradient(160deg, #7BE8A6, ${VERDE})` : '#fff', boxShadow: `0 ${10 + b.z * 10}px 30px rgba(0,60,50,0.2), inset 0 -6px 0 rgba(0,0,0,0.06)`, filter: b.z > 0.8 ? 'blur(3px)' : undefined, opacity: 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: b.l * 0.08 }}>
            {[0, 1, 2].map((k) => (
              <div key={k} style={{ width: b.l * 0.1, height: b.l * 0.1, borderRadius: '50%', background: b.verde ? '#fff' : '#9AB0AC', opacity: 0.5 + 0.5 * Math.max(0, Math.sin(f / 5 - k)) }} />
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** O logo grande num cartão branco (só no encerramento). */
const LogoGrande: React.FC<{ em: number; y: number }> = ({ em, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 9, stiffness: 170 });
  const brilho = interpolate(f, [em + 6, em + 34], [-40, 140], CLAMP);
  return (
    <>
      <div style={{ position: 'absolute', left: 540 - 420, top: y - 160, width: 840, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 54, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.3)', transform: `scale(${0.5 + 0.5 * m}) rotate(${(1 - m) * -6}deg)`, opacity: Math.min(1, m * 2) }}>
        <Img src={staticFile('img/logo-completa.webp')} style={{ width: 720 }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${brilho - 15}%, rgba(255,255,255,0.8) ${brilho}%, transparent ${brilho + 15}%)` }} />
      </div>
      <Faisca em={em + 2} x={540} y={y} raio={430} />
      <Efeito nome="pop" em={em + 2} volume={0.45} />
    </>
  );
};

const itensApp = (d: DadosAnuncio) => {
  const mil = Math.floor((d.questao?.questoes_banca ?? 0) / 1000);
  return [
    { icone: 'icone_especificos_cargo' as const, texto: 'Trilha do seu cargo', k: 'trilha' },
    { icone: 'icone_acerto' as const, texto: mil ? `+${mil} mil questões da ${d.banca}` : `Questões da ${d.banca}`, k: 'questoes' },
    { icone: 'icone_simulados' as const, texto: `Simulados no estilo da ${d.banca}`, k: 'simulados' },
  ];
};

/* ---- 8 · grupo na sala: marfim quente, verde WhatsApp suave e petróleo ---------------------------------- */
const EnqueteSala: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const qq = useQ();
  const vinte = q(a, 'graca', 0.75);
  return (
    <FundoMarca a={SALA}>
      <Notificacao em={a.ini - 8} y={205} hora="08:00" titulo={`Fuse Aprova · ${d.cidade}`} texto={`Questão do dia da ${qq.banca}`} />
      <Notificacao em={vinte} y={375} hora="20:00" titulo={`Fuse Aprova · ${d.cidade}`} texto="Resposta comentada ✅" />
      <EnqueteGrande em={a.ini} top={575} />
      <Obj nome="icone_relogio" x={930} y={1560} tamanho={190} em={a.ini + 14} de="gira" />
      <Efeito nome="pop" em={a.ini - 8} volume={0.35} />
      <Efeito nome="whoosh" em={a.ini} volume={0.3} />
      <Efeito nome="pop" em={vinte} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

const AppSala = cenaApp('Quer ir além? / *Tem o curso no app.*', itensApp, SALA, <Baloes />);

const FechoSala: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={SALA}>
      <Baloes />
      <Titulo texto="Toque no botão / *e entre no grupo.*" em={a.ini - 8} tamanho={100} claro />
      <LogoGrande em={a.ini - 6} y={760} />
      <BotaoGrupo em={a.ini + 6} y={1040} />
      <Obj nome="mascote_celebrando" x={540} y={1460} tamanho={420} em={a.ini + 10} de="baixo" />
      <Efeito nome="pop" em={a.ini + 6} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* ---- 9 · grupo na paróquia: pôr do sol, laranja da torre, petróleo profundo, partículas de luz ------------- */
const Sol: React.FC = () => (
  <>
    <Clarao x={540} y={1760} cor="255,150,70" raio={900} forca={0.55} />
    <Poeira n={36} cor="255,196,130" />
  </>
);

const EnqueteParoquia: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const vinte = q(a, 'graca', 0.7);
  const titulo = `Todo dia, no grupo / *de ${d.cidade}.*`;
  return (
    <FundoMarca a={POENTE}>
      <Sol />
      <Titulo texto={titulo} em={a.ini - 8} tamanho={100} />
      <Celular modelo="cel-esquerda" x={735} y={1130} largura={590} em={a.ini - 6} de="direita" sombra="rgba(0,0,0,0.55)" telas={[{ em: -999, conteudo: <TelaEnquete em={a.ini} /> }]} />
      <Etiqueta icone="icone_relogio" texto="8h · a questão" em={a.ini + 8} x={36} y={760} largura={400} letra={38} de="esquerda" />
      <Etiqueta icone="icone_acerto" texto="20h · a resposta comentada" em={vinte} x={36} y={920} largura={400} letra={36} de="esquerda" />
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      <Efeito nome="pop" em={a.ini + 8} volume={0.3} />
      <Efeito nome="pop" em={vinte} volume={0.3} />
      <Aviso />
    </FundoMarca>
  );
};

const AppParoquia = cenaApp('Quer ir além? / *O curso está no app.*', itensApp, POENTE, <Sol />);

const FechoParoquia: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  return (
    <FundoMarca a={POENTE}>
      <Sol />
      <Titulo texto="Toque no botão / *e entre no grupo.*" em={a.ini - 8} tamanho={100} />
      <LogoGrande em={a.ini - 6} y={720} />
      <BotaoGrupo em={a.ini + 6} y={1000} />
      <Etiqueta icone="icone_localizacao" texto={d.cidade} em={a.ini + 12} x={110} y={1250} largura={400} letra={42} de="esquerda" />
      <Etiqueta icone="icone_calendario" texto={`Prova ${d.prova.slice(8, 10)}/${d.prova.slice(5, 7)}`} em={a.ini + 16} x={570} y={1250} largura={400} letra={42} />
      <Efeito nome="pop" em={a.ini + 6} volume={0.4} />
      <Aviso />
    </FundoMarca>
  );
};

/* ---- telas do WhatsApp por cima do diálogo (pedido do dono em 19/12) ------------------------------------- */
// índices das palavras do diálogo (legendas.json): 21 "É o grupo…" até 41 "Nossa"; 44 "Me manda o link?" até 50 "A prova"
type Msg = { em: number; lado: 'e' | 'd' | 'meio'; h: number; quem?: string; cor?: string; hora?: string; c: React.ReactNode };

/** Corta o clipe para uma tela cheia: entra com zoom e desfoque, sai do mesmo jeito; o áudio do diálogo continua. */
const Inserto: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  if (f < de - 1 || f > ate + 8) return null;
  const e = interpolate(f, [de, de + 9], [0, 1], { ...CLAMP, easing: Easing.bezier(0.2, 0.8, 0.2, 1) }) * interpolate(f, [ate, ate + 7], [1, 0], CLAMP);
  return (
    <AbsoluteFill style={{ backdropFilter: `blur(${e * 34}px) brightness(${1 - e * 0.5})` }}>
      <AbsoluteFill style={{ opacity: e, transform: `scale(${1.08 - 0.08 * e})`, filter: e < 0.8 ? `blur(${(0.8 - e) * 16}px)` : undefined }}>{children}</AbsoluteFill>
      <Efeito nome="whoosh" em={de - 2} volume={0.3} />
    </AbsoluteFill>
  );
};

/** Conversa do WhatsApp em tela grande: cada mensagem cai de baixo e empurra as anteriores para cima. */
const Conversa: React.FC<{ titulo: string; sub: string; msgs: Msg[]; destaque: string }> = ({ titulo, sub, msgs, destaque }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = msgs.map((m) => (f < m.em ? 0 : mola(f, fps, m.em, { damping: 14, stiffness: 170 })));
  return (
    <div style={{ position: 'absolute', left: 56, right: 56, top: 170, height: 1240, borderRadius: 60, overflow: 'hidden', background: '#ECE5DD', boxShadow: `0 50px 110px rgba(0,0,0,0.45), 0 0 0 8px ${destaque}`, fontFamily: fonte.corpo }}>
      <div style={{ height: 150, background: ZAP, display: 'flex', alignItems: 'center', gap: 24, padding: '0 34px' }}>
        <IconeZap t={88} />
        <div style={{ color: '#fff' }}>
          <div style={{ fontWeight: 800, fontSize: 40 }}>{titulo}</div>
          <div style={{ fontSize: 26, opacity: 0.85 }}>{sub}</div>
        </div>
      </div>
      {msgs.map((m, i) => {
        if (!ms[i]) return null;
        const acima = msgs.reduce((s, o, k) => (k > i ? s + (o.h + 22) * ms[k] : s), 0);
        const base = 1240 - 40 - m.h - acima;
        const lado = m.lado === 'meio' ? { left: '50%', transform: `translate(-50%, ${(1 - ms[i]) * 140}px)` } : m.lado === 'e' ? { left: 34, transform: `translateY(${(1 - ms[i]) * 140}px) scale(${0.85 + 0.15 * ms[i]})`, transformOrigin: '0 100%' } : { right: 34, transform: `translateY(${(1 - ms[i]) * 140}px) scale(${0.85 + 0.15 * ms[i]})`, transformOrigin: '100% 100%' };
        return (
          <div key={i} style={{ position: 'absolute', top: base, maxWidth: m.lado === 'meio' ? undefined : 800, minHeight: m.h, opacity: Math.min(1, ms[i] * 2), padding: m.lado === 'meio' ? '10px 26px' : '18px 26px 14px', borderRadius: m.lado === 'meio' ? 18 : 30, background: m.lado === 'd' ? '#D9FDD3' : m.lado === 'meio' ? '#FFF3C4' : '#fff', boxShadow: '0 2px 2px rgba(0,0,0,0.12)', boxSizing: 'border-box', ...lado }}>
            {m.quem && <div style={{ fontSize: 28, fontWeight: 800, color: m.cor ?? VERDE_ESC }}>{m.quem}</div>}
            <div style={{ fontSize: m.lado === 'meio' ? 28 : 38, fontWeight: m.lado === 'meio' ? 700 : 500, color: m.lado === 'meio' ? '#5B4B12' : '#111', lineHeight: 1.25 }}>{m.c}</div>
            {m.hora && <div style={{ fontSize: 22, color: '#667781', textAlign: 'right', marginTop: 4 }}>{m.hora}</div>}
          </div>
        );
      })}
      {msgs.map((m, i) => <Efeito key={i} nome="pop" em={m.em} volume={0.22} />)}
    </div>
  );
};

/** Prévia do convite do grupo (sem link real), com o toque do dedo e o "Entrar no grupo" pulsando. */
const Convite: React.FC<{ toque: number }> = ({ toque }) => {
  const d = useD();
  const f = useCurrentFrame();
  const pulso = f > toque ? 1 + 0.05 * Math.sin((f - toque) / 3) : 1;
  const onda = interpolate(f, [toque, toque + 16], [0, 1], CLAMP);
  return (
    <div style={{ width: 640 }}>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center', padding: 18, borderRadius: 20, background: 'rgba(0,0,0,0.05)' }}>
        <IconeZap t={110} />
        <div>
          <div style={{ fontSize: 34, fontWeight: 800 }}>Fuse Aprova · {d.cidade}</div>
          <div style={{ fontSize: 26, color: '#667781' }}>Convite para grupo do WhatsApp</div>
        </div>
      </div>
      <div style={{ position: 'relative', marginTop: 16, padding: '16px 0', borderRadius: 18, background: VERDE, color: '#fff', fontSize: 34, fontWeight: 800, textAlign: 'center', transform: `scale(${pulso})` }}>
        Entrar no grupo
        {f > toque && onda < 1 && <div style={{ position: 'absolute', left: '50%', top: '50%', width: 300 * onda, height: 300 * onda, marginLeft: -150 * onda, marginTop: -150 * onda, borderRadius: '50%', border: `6px solid rgba(255,255,255,${1 - onda})` }} />}
      </div>
    </div>
  );
};

const meioGrupo = (destaque: string): React.FC<{ t: (i: number) => number }> => ({ t }) => {
  const d = useD();
  const qq = useQ();
  const grupo: Msg[] = [
    { em: t(21), lado: 'meio', h: 56, c: 'Questão do dia · 8h' },
    { em: t(27), lado: 'e', h: 140, quem: 'Fuse Aprova', hora: '08:00', c: `☀️ Bom dia! A questão de hoje é da ${qq.banca}.` },
    { em: t(30), lado: 'e', h: 330, quem: 'Enquete', hora: '08:00', c: (
      <>
        <div style={{ fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{qq.enunciado}</div>
        {qq.alternativas.slice(0, 3).map(([l, x]) => <div key={l} style={{ fontSize: 32, marginTop: 8, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 700 }}>◯ {l}) {x}</div>)}
      </>
    ) },
    { em: t(34), lado: 'd', h: 100, hora: '08:12 ✓✓', c: 'Marquei! 🙋‍♀️' },
    { em: t(36), lado: 'e', h: 140, quem: 'Fuse Aprova', hora: '20:00', c: 'Resposta comentada ✅ Veja por que a certa é a certa.' },
    { em: t(39) + 6, lado: 'd', h: 100, hora: '20:03 ✓✓', c: 'Acertei! 🎉' },
  ];
  const link: Msg[] = [
    { em: t(44), lado: 'e', h: 100, hora: '20:10', c: 'Me manda o link? 🙏' },
    { em: t(48), lado: 'd', h: 330, hora: '20:10 ✓✓', c: <Convite toque={t(49) + 10} /> },
  ];
  return (
    <>
      <Inserto de={t(21) - 4} ate={t(41) - 6}>
        <Conversa titulo={`Fuse Aprova · ${d.cidade}`} sub="grupo de estudos · de graça" msgs={grupo} destaque={destaque} />
      </Inserto>
      <Inserto de={t(44) - 4} ate={t(50) - 4}>
        <Conversa titulo="Amiga" sub="online" msgs={link} destaque={destaque} />
      </Inserto>
      <Etiqueta icone="icone_calendario" texto={`Prova ${d.prova.slice(8, 10)}/${d.prova.slice(5, 7)}`} em={t(53)} x={40} y={200} largura={400} letra={40} de="esquerda" />
      <Etiqueta icone="icone_acerto" texto="Grupo de graça" em={t(55)} x={640} y={200} largura={400} letra={40} />
    </>
  );
};

/* ---- montagem ------------------------------------------------------------------------------------------ */
const ordem = ['gancho', 'enquete', 'app', 'botao'];
const sobra = { gancho: -12, enquete: -6, app: -8, botao: 16 };
export const GRUPO_IA = {
  'grupo-sala': { ordem, sobra, cenas: { gancho: cenaClipe({ y: 1540, cor: VERDE_ESC, sombraCor: 'rgba(7,94,84,0.45)', letra: 0.7, Meio: meioGrupo(VERDE) }), enquete: EnqueteSala, app: AppSala, botao: FechoSala }, transicoes: [notifica(), balao(), balao()], trilha: 'audio/concursos/_trilha/2.wav' },
  'grupo-paroquia': { ordem, sobra, cenas: { gancho: cenaClipe({ y: 1540, cor: M.laranjaVivo, letra: 0.7, Meio: meioGrupo(M.laranjaVivo) }), enquete: EnqueteParoquia, app: AppParoquia, botao: FechoParoquia }, transicoes: [luzQuente(), luzQuente(), luzQuente()], trilha: 'audio/concursos/_trilha/5.wav' },
};
