// Convites do grupo de Sengés que abrem com um diálogo gerado por IA (8-grupo-sala e 9-grupo-paroquia), no molde do
// 7-apresentador aprovado: o clipe sem logo, a enquete grande e legível, o app rápido (sem preço) e o encerramento com o
// logo grande e o botão do grupo. Cada um com uma estética própria (pedido do dono: cidade pequena cansa do mesmo visual).
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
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
/** Como a amiga fala do órgão no chat: "da prefeitura", "da câmara", "do IMA". */
const orgaoCurto = (o: string) => (o.startsWith('Câmara') ? 'da câmara' : o.startsWith('Instituto') ? 'do IMA' : o.startsWith('Universidade') ? 'da FURB' : o.startsWith('Defensoria') ? 'da defensoria' : 'da prefeitura');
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
        <div style={{ fontSize: 14, fontWeight: 800, color: VERDE_ESC }}>{qq.autoral ? 'No estilo da' : 'Banca'} {qq.banca}</div>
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
// Dono 20/12: peças realistas; a enquete vai no celular 3D (como no 6), nada de cartão chapado nem relógio desenhado.
const EnqueteSala: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const vinte = q(a, 'graca', 0.75);
  const titulo = `Todo dia, no grupo / *de ${d.cidade}.*`;
  return (
    <FundoMarca a={SALA}>
      <Titulo texto={titulo} em={a.ini - 8} tamanho={d.cidade.length > 14 ? 86 : 100} claro />
      <Celular modelo="cel-esquerda" x={735} y={1130} largura={590} em={a.ini - 6} de="direita" sombra="rgba(0,60,50,0.35)" telas={[{ em: -999, conteudo: <TelaEnquete em={a.ini} /> }]} />
      <Etiqueta icone="icone_relogio" texto="8h · a questão" em={a.ini + 8} x={36} y={760} largura={400} letra={38} de="esquerda" />
      <Etiqueta icone="icone_acerto" texto="20h · a resposta comentada" em={vinte} x={36} y={920} largura={400} letra={36} de="esquerda" />
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      <Efeito nome="pop" em={a.ini + 8} volume={0.3} />
      <Efeito nome="pop" em={vinte} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

const AppSala = cenaApp('Quer ir além? / *Tem o curso no app.*', itensApp, SALA);

const FechoSala: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={SALA}>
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
      <Titulo texto={titulo} em={a.ini - 8} tamanho={d.cidade.length > 14 ? 86 : 100} />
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
  return (
    <FundoMarca a={POENTE}>
      <Sol />
      <Titulo texto="Toque no botão / *e entre no grupo.*" em={a.ini - 8} tamanho={100} />
      <LogoGrande em={a.ini - 6} y={720} />
      <BotaoGrupo em={a.ini + 6} y={1000} />
      <Obj nome="mascote_celebrando" x={540} y={1420} tamanho={420} em={a.ini + 10} de="baixo" />
      <Efeito nome="pop" em={a.ini + 6} volume={0.4} />
      <Aviso />
    </FundoMarca>
  );
};

/* ---- celular com o WhatsApp por cima do diálogo (pedido do dono em 19/12) --------------------------------- */
// Regra de tempo do dono: o elemento entra ANTES da fala (ANTES quadros), já cheio de conteúdo, e sai logo depois da
// última mensagem; nunca fica parado esperando a fala. Índices = palavras do diálogo (legendas.json): 21 "É o grupo…",
// 27 "Todo dia", 30 "chega", 33 "da", 36 "às 20h", 39 "resposta", 41 "Nossa", 44 "Me manda", 48 "Mando", 50 "A prova".
const ANTES = 6;
// Os índices acima só valem para o diálogo longo (Sengés). No curto (15 s, desde 21/12) cada entrada segue a palavra falada:
// índice que não existe cai no tempo zero e o convite piscava no começo do vídeo (dono, 21/12).
const CONVITE = 12;  // quadros entre a palavra "link" e a chegada do convite
const TOQUE = 30;  // do convite chegar até o dedo tocar
const LEITURA = 24;  // do toque até a cena trocar
const limpa = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
type Marcos = { entra: number; bomDia: number; enquete: number; marquei: number; resposta: number; acertei: number; sai: number; entra2: number; pede: number; convite: number; toque: number; sai2: number; prova: number; graca: number; some: number };

/** Quadro de cada entrada, a partir das palavras do diálogo. `t(i)`: quadro em que a palavra i é falada. */
export const marcosGrupo = (palavras: string[], t: (i: number) => number): Marcos => {
  const ws = palavras.map(limpa);
  const w = (i: number) => t(i) - ANTES;  // aparece um pouco antes da palavra, nunca depois
  if (ws.includes('mando')) {
    return { entra: w(21), bomDia: w(27), enquete: w(30), marquei: w(33), resposta: w(36), acertei: w(39), sai: w(39) + 26, entra2: w(44) - 4, pede: w(44), convite: w(48), toque: t(49) + 4, sai2: t(50) - 4, prova: w(52), graca: w(55), some: Infinity };
  }
  const ache = (palavra: string, desde: number) => {
    const i = ws.indexOf(palavra, desde);
    if (i < 0) throw new Error(`diálogo do grupo sem a palavra "${palavra}": ${palavras.join(' ')}`);
    return i;
  };
  const todo = ache('todo', 0);
  const questao = ache('questao', todo);
  const noite = ache('noite', questao);
  const comentada = ache('comentada', noite);
  const fuse = ache('fuse', comentada);
  const me = ache('me', fuse);
  const convite = t(ache('link', me)) + CONVITE;
  return {
    entra: w(todo) - 4, bomDia: w(todo + 1), enquete: w(questao), marquei: w(noite - 2), resposta: w(noite), acertei: w(comentada), sai: w(fuse - 2) - 2,
    entra2: w(me) - 4, pede: w(me) + 4, convite, toque: convite + TOQUE, sai2: Infinity,
    prova: w(fuse - 2) + 2, graca: w(fuse + 1), some: w(me) - 4,
  };
};
/** Quadro (contado do início da fala) até onde a cena do diálogo curto precisa ir para o convite ser lido e tocado. */
export const fimDoDialogo = (pal: [string, number][]): number | null => {
  const ws = pal.map((p) => p[0]);
  if (ws.map(limpa).includes('mando')) return null;
  return marcosGrupo(ws, (i) => Math.round(pal[i][1] * 30)).toque + LEITURA;
};
type Msg = { em: number; lado: 'e' | 'd' | 'meio'; h: number; quem?: string; hora?: string; c: React.ReactNode };

/** Altura do balão pelo texto (letra de 16,5 px, 220 px úteis, umas 26 letras por linha): com altura fixa, a mensagem de
 *  duas linhas ficava por baixo da seguinte. */
const altura = (texto: string, quem = false) => {
  let linhas = 1;
  let n = 0;
  for (const w of texto.split(' ')) {
    if (n && n + 1 + w.length > 26) { linhas++; n = w.length; } else n += (n ? 1 : 0) + w.length;
  }
  return 28 + (quem ? 18 : 0) + Math.ceil(linhas * 21.2);
};
const comAltura = (ms: Msg[]): Msg[] => ms.map((m) => (m.lado !== 'meio' && typeof m.c === 'string' ? { ...m, h: altura(m.c, !!m.quem) } : m));

/** O celular realista entra rápido de baixo (mola firme, giro e rastro), fica no ar e sai caindo com desfoque. */
const CelularZap: React.FC<{ de: number; ate: number; tela: React.ReactNode; giro: number }> = ({ de, ate, tela, giro }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < de - 1 || f > ate + 10) return null;
  const m = mola(f, fps, de, { damping: 15, stiffness: 210 });
  const s = ate === Infinity ? 0 : interpolate(f, [ate, ate + 9], [0, 1], { ...CLAMP, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  const fundo = Math.min(1, m * 1.6) * (1 - s);
  const rastro = Math.abs(1 - m) * 22 + s * 18;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backdropFilter: `blur(${fundo * 26}px) brightness(${1 - fundo * 0.45}) saturate(${1 - fundo * 0.3})` }} />
      <AbsoluteFill style={{ transform: `translateY(${(1 - m) * 1500 + s * 1500}px) rotate(${(1 - m) * 16 - s * 10}deg) scale(${0.9 + 0.1 * m})`, filter: rastro > 1 ? `blur(${Math.min(rastro, 14)}px)` : undefined }}>
        <Celular modelo="cel-frente" x={540} y={800} largura={660} em={-999} giro={giro} sombra="rgba(0,0,0,0.6)" telas={[{ em: -999, conteudo: tela }]} />
      </AbsoluteFill>
      <Efeito nome="whoosh" em={de - 3} volume={0.32} />
      {ate < Infinity && <Efeito nome="whoosh" em={ate - 1} volume={0.22} />}
    </AbsoluteFill>
  );
};

/** Tela do WhatsApp em 390×844: barra de status, cabeçalho, papel de parede, mensagens que sobem e a caixa de texto. */
const TelaZap: React.FC<{ titulo: string; sub: string; foto: React.ReactNode; msgs: Msg[] }> = ({ titulo, sub, foto, msgs }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = msgs.map((m) => (f < m.em ? 0 : mola(f, fps, m.em, { damping: 15, stiffness: 190 })));
  const Z = 1.32;
  const BASE = 844 / Z - 64;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 390 / Z, height: 844 / Z, transform: `scale(${Z})`, transformOrigin: '0 0', background: '#EFE7DD', fontFamily: fonte.corpo, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(120,100,70,0.09) 1.2px, transparent 1.4px)', backgroundSize: '18px 18px' }} />
      {msgs.map((m, i) => {
        if (!ms[i]) return null;
        const acima = msgs.reduce((s, o, k) => (k > i ? s + (o.h + 8) * ms[k] : s), 0);
        const top = BASE - 10 - m.h - acima;
        const p = ms[i];
        const pos: React.CSSProperties = m.lado === 'meio' ? { left: '50%', transform: `translate(-50%, ${(1 - p) * 40}px)` } : m.lado === 'e' ? { left: 10, transform: `translateY(${(1 - p) * 50}px) scale(${0.8 + 0.2 * p})`, transformOrigin: '0 100%' } : { right: 10, transform: `translateY(${(1 - p) * 50}px) scale(${0.8 + 0.2 * p})`, transformOrigin: '100% 100%' };
        return (
          <div key={i} style={{ position: 'absolute', top, minHeight: m.h, maxWidth: m.lado === 'meio' ? undefined : 240, boxSizing: 'border-box', opacity: Math.min(1, p * 2.2), padding: m.lado === 'meio' ? '4px 12px' : '7px 10px 5px', borderRadius: m.lado === 'meio' ? 8 : m.lado === 'e' ? '0 12px 12px 12px' : '12px 0 12px 12px', background: m.lado === 'd' ? '#D9FDD3' : m.lado === 'meio' ? '#FFF5C7' : '#fff', boxShadow: '0 1px 1.5px rgba(0,0,0,0.13)', ...pos }}>
            {m.quem && <div style={{ fontSize: 13, fontWeight: 800, color: VERDE_ESC }}>{m.quem}</div>}
            <div style={{ fontSize: m.lado === 'meio' ? 12.5 : 16.5, fontWeight: m.lado === 'meio' ? 700 : 500, color: m.lado === 'meio' ? '#5B4B12' : '#111B21', lineHeight: 1.28 }}>{m.c}</div>
            {m.hora && <div style={{ fontSize: 10.5, color: '#667781', textAlign: 'right', marginTop: 1 }}>{m.hora}</div>}
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 118, background: ZAP, boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 26px 0', color: '#fff', fontSize: 14, fontWeight: 700 }}>
          <span>20:10</span><span>▂▄▆ 5G ▮</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '16px 12px 0' }}>
          <span style={{ color: '#fff', fontSize: 26, lineHeight: 1 }}>‹</span>
          {foto}
          <div style={{ color: '#fff', flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 17 }}>{titulo}</div>
            <div style={{ fontSize: 12, opacity: 0.85 }}>{sub}</div>
          </div>
          <span style={{ color: '#fff', fontSize: 22, fontWeight: 900 }}>⋮</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 8, right: 8, bottom: 14, height: 46, display: 'flex', gap: 8 }}>
        <div style={{ flex: 1, borderRadius: 23, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 16px', color: '#8696A0', fontSize: 16, boxShadow: '0 1px 1px rgba(0,0,0,0.1)' }}>😊  Mensagem</div>
        <div style={{ width: 46, height: 46, borderRadius: 23, background: VERDE_ESC, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 20 }}>🎤</div>
      </div>
      {msgs.map((m, i) => (m.em > -900 ? <Efeito key={i} nome="pop" em={m.em} volume={0.2} /> : null))}
    </div>
  );
};

/** Prévia do convite do grupo (sem link real), com o toque e o "Entrar no grupo" pulsando. */
const Convite: React.FC<{ toque: number }> = ({ toque }) => {
  const d = useD();
  const f = useCurrentFrame();
  const pulso = f > toque ? 1 + 0.06 * Math.sin((f - toque) / 2.5) : 1;
  const onda = interpolate(f, [toque, toque + 14], [0, 1], CLAMP);
  return (
    <div style={{ width: 215 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 7, borderRadius: 8, background: 'rgba(0,0,0,0.05)' }}>
        <IconeZap t={46} />
        <div>
          <div style={{ fontSize: 14.5, fontWeight: 800, whiteSpace: 'nowrap' }}>Fuse Aprova</div>
          <div style={{ fontSize: d.cidade.length > 16 ? 11.5 : 14, fontWeight: 800, whiteSpace: 'nowrap' }}>{d.cidade}</div>
          <div style={{ fontSize: 11.5, color: '#667781', whiteSpace: 'nowrap' }}>Convite para grupo</div>
        </div>
      </div>
      <div style={{ position: 'relative', marginTop: 7, padding: '7px 0', borderRadius: 8, background: VERDE, color: '#fff', fontSize: 15, fontWeight: 800, textAlign: 'center', transform: `scale(${pulso})` }}>
        Entrar no grupo
        {f > toque && onda < 1 && <div style={{ position: 'absolute', left: '50%', top: '50%', width: 130 * onda, height: 130 * onda, marginLeft: -65 * onda, marginTop: -65 * onda, borderRadius: '50%', background: `rgba(255,255,255,${0.6 * (1 - onda)})` }} />}
      </div>
    </div>
  );
};

const Avatar: React.FC<{ letra?: string }> = ({ letra }) => (letra ? <div style={{ width: 38, height: 38, borderRadius: 19, background: '#F2A97E', color: '#fff', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{letra}</div> : <IconeZap t={38} />);

const meioGrupo = (giro: number): React.FC<{ t: (i: number) => number }> => ({ t }) => {
  const d = useD();
  const qq = useQ();
  const f = useCurrentFrame();
  const mk = marcosGrupo(((d as DadosAnuncio).apresentador as unknown as { palavras: [string, number][] }).palavras.map((p) => p[0]), t);
  // clipe em que a IA mostrou a tela do celular com letra inventada: o nosso celular fica na frente até a conversa trocar
  const cobre = !!((d as DadosAnuncio).apresentador as unknown as { cobreTela?: boolean }).cobreTela;
  const ja = -999;  // já está na tela quando o celular entra
  const grupo: Msg[] = comAltura([
    { em: ja, lado: 'meio', h: 24, c: 'ONTEM' },
    { em: ja, lado: 'e', h: 62, quem: 'Fuse Aprova', hora: '08:00', c: qq.autoral ? '☀️ Questão do dia' : `☀️ Questão do dia da ${qq.banca}` },
    { em: ja, lado: 'd', h: 44, hora: '08:20 ✓✓', c: 'Marquei a B 🤞' },
    { em: ja, lado: 'e', h: 62, quem: 'Fuse Aprova', hora: '20:00', c: 'Resposta comentada de ontem ✅' },
    { em: ja, lado: 'd', h: 44, hora: '20:02 ✓✓', c: 'Errei essa 😅' },
    { em: ja, lado: 'meio', h: 24, c: 'HOJE' },
    { em: ja, lado: 'e', h: 62, quem: 'Fuse Aprova', hora: '07:58', c: `📚 Bom dia, grupo de ${d.cidade}!` },
    { em: mk.bomDia, lado: 'e', h: 62, quem: 'Fuse Aprova', hora: '08:00', c: qq.autoral ? '☀️ Bom dia! Questão do dia' : `☀️ Bom dia! Questão do dia da ${qq.banca}` },
    { em: mk.enquete, lado: 'e', h: qq.enunciado.length > 24 ? 158 : 137, quem: 'Enquete', hora: '08:00', c: (
      <>
        <div style={{ fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{qq.enunciado}</div>
        {qq.alternativas.slice(0, 3).map(([l, x]) => <div key={l} style={{ fontSize: 14.5, marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 210 }}>◯ {l}) {x}</div>)}
      </>
    ) },
    { em: mk.marquei, lado: 'd', h: 44, hora: '08:12 ✓✓', c: 'Marquei! 🙋‍♀️' },
    { em: mk.resposta, lado: 'e', h: 62, quem: 'Fuse Aprova', hora: '20:00', c: 'Resposta comentada ✅' },
    { em: mk.acertei, lado: 'd', h: 44, hora: '20:03 ✓✓', c: 'Acertei! 🎉' },
  ]);
  const link: Msg[] = comAltura([
    { em: ja, lado: 'meio', h: 24, c: 'HOJE' },
    { em: ja, lado: 'e', h: 62, hora: '19:52', c: `Vou fazer o ${d.tipo === 'processo seletivo' ? 'seletivo' : 'concurso'} ${orgaoCurto(d.orgao)} 🙏` },
    { em: ja, lado: 'd', h: 62, hora: '20:05 ✓✓', c: 'Eu também! Tô estudando todo dia 💪' },
    { em: ja, lado: 'd', h: 44, hora: '20:09 ✓✓', c: `Viu o grupo de ${d.cidade}? 👀` },
    { em: mk.pede, lado: 'e', h: 44, hora: '20:10', c: 'Me manda o link? 🙏' },
    { em: mk.convite, lado: 'd', h: 146, hora: '20:10 ✓✓', c: <Convite toque={mk.toque} /> },
  ]);
  return (
    <>
      <CelularZap de={mk.entra} ate={cobre ? mk.entra2 : mk.sai} giro={giro} tela={<TelaZap titulo="Fuse Aprova" sub={`grupo de ${d.cidade} · de graça`} foto={<Avatar />} msgs={grupo} />} />
      <CelularZap de={mk.entra2} ate={mk.sai2} giro={-giro} tela={<TelaZap titulo="Amiga" sub="online" foto={<Avatar letra="A" />} msgs={link} />} />
      {!cobre && f < mk.some && (
        <>
          <Etiqueta icone="icone_calendario" texto={`Prova ${d.prova.slice(8, 10)}/${d.prova.slice(5, 7)}`} em={mk.prova} x={40} y={200} largura={400} letra={40} de="esquerda" />
          <Etiqueta icone="icone_acerto" texto="Grupo de graça" em={mk.graca} x={640} y={200} largura={400} letra={40} />
        </>
      )}
    </>
  );
};

/* ---- montagem ------------------------------------------------------------------------------------------ */
const ordem = ['gancho', 'enquete', 'app', 'botao'];
const sobra = { gancho: -12, enquete: -6, app: -8, botao: 16 };
export const GRUPO_IA = {
  'grupo-sala': { ordem, sobra, cenas: { gancho: cenaClipe({ y: 1540, cor: VERDE_ESC, sombraCor: 'rgba(7,94,84,0.45)', letra: 0.7, Meio: meioGrupo(-3) }), enquete: EnqueteSala, app: AppSala, botao: FechoSala }, transicoes: [notifica(), balao(), balao()], trilha: 'audio/concursos/_trilha/2.wav' },
  'grupo-paroquia': { ordem, sobra, cenas: { gancho: cenaClipe({ y: 1540, cor: M.laranjaVivo, letra: 0.7, Meio: meioGrupo(3) }), enquete: EnqueteParoquia, app: AppParoquia, botao: FechoParoquia }, transicoes: [luzQuente(), luzQuente(), luzQuente()], trilha: 'audio/concursos/_trilha/5.wav' },
};
