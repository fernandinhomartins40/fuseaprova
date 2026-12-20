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

/* ---- montagem ------------------------------------------------------------------------------------------ */
const ordem = ['gancho', 'enquete', 'app', 'botao'];
const sobra = { gancho: -12, enquete: -6, app: -8, botao: 16 };
export const GRUPO_IA = {
  'grupo-sala': { ordem, sobra, cenas: { gancho: cenaClipe({ y: 1330, cor: VERDE_ESC, sombraCor: 'rgba(7,94,84,0.45)' }), enquete: EnqueteSala, app: AppSala, botao: FechoSala }, transicoes: [notifica(), balao(), balao()], trilha: 'audio/concursos/_trilha/2.wav' },
  'grupo-paroquia': { ordem, sobra, cenas: { gancho: cenaClipe({ y: 250, cor: M.laranjaVivo }), enquete: EnqueteParoquia, app: AppParoquia, botao: FechoParoquia }, transicoes: [luzQuente(), luzQuente(), luzQuente()], trilha: 'audio/concursos/_trilha/5.wav' },
};
