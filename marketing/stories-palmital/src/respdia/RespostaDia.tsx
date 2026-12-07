import React from 'react';
import { AbsoluteFill, Easing, Html5Audio, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, type CalculateMetadataFunction } from 'remotion';
import { Aviso, limita } from '../comum';
import { Efeito, useMola } from '../componentes';
import { Cabeca } from '../campanha/Cabeca';
import { MolduraCelular } from '../campanha/CelularApp';
import { Fundo, PALETAS } from '../saiu/base';
import { cor, FPS, fonte } from '../tema';
import DADOS from './dados.json';
import narracao from './narracao.json';

/**
 * Resposta da questão do dia do grupo de estudos (WhatsApp), em vídeo. A tela é a lição REAL do app
 * (apps/web em modo mock, capturada pelo Playwright com a questão do diário): página, rodapé fixo e folha
 * de feedback em camadas, para a rolagem, o toque e a folha subindo serem os do app.
 * Gerado por scripts/respdia.py; uma composição por questão via props { n }.
 */

type Caixa = [number, number, number, number];
export type DadoResposta = {
  n: number;
  data: string;
  semana: string;
  disc: string;
  gab: 'A' | 'B' | 'C' | 'D' | 'E';
  nEnun: number;
  nExpl: number;
  a0: number;
  a1: number;
  a2: number;
  certa: Caixa;
  verificar: Caixa;
  folha: Caixa;
};
const dados = DADOS as DadoResposta[];
type Fala = { arquivo: string; segundos: number };
const voz = narracao as unknown as Record<string, Fala[]>;
const quadros = (f: Fala) => Math.ceil(f.segundos * FPS);

const VH = 797; // viewport capturado (844 do iPhone menos 47 da barra de status)
const TOPO_APP = 47;
const LARG = 600; // largura do celular no vídeo
const TOPO_CEL = 650;
const INICIO_ENUN = 52;
const suave = Easing.bezier(0.45, 0, 0.2, 1);
const saida = Easing.bezier(0.16, 1, 0.3, 1);

/** Linha do tempo de uma questão (a mesma conta serve para a duração da composição). */
export const tempos = (d: DadoResposta) => {
  // a voz lê o enunciado (começa em INICIO_ENUN); só rola para as alternativas depois que ela termina
  const leitura = Math.max(Math.min(270, Math.max(140, Math.round(110 + d.nEnun * 0.55))), INICIO_ENUN + quadros(voz[`q${d.n}`][0]) + 16 - 40);
  const tScroll = 40 + leitura;
  const tAlt = tScroll + 52;
  const tVer = tAlt + 34;
  const tFolha = tVer + 6;
  const fala = quadros(voz[d.gab][0]);
  const hold = Math.max(fala + 46, Math.min(420, Math.max(200, Math.round(120 + d.nExpl * 0.9))));
  const tCta = tFolha + hold;
  const cta = quadros(voz.cta[0]) + 70;
  return { leitura, tScroll, tAlt, tVer, tFolha, tCta, total: tCta + cta };
};

export const metaResposta: CalculateMetadataFunction<{ n: number }> = ({ props }) => ({ durationInFrames: tempos(dados[props.n]).total });

const img = (n: number, nome: string, ext: string) => staticFile(`img/respdia/${n}-${nome}.${ext}`);

export const RespostaDia: React.FC<{ n: number }> = ({ n }) => {
  const d = dados[n];
  const t = tempos(d);
  const frame = useCurrentFrame();
  const entra = useMola(4, { damping: 15, stiffness: 110 });
  const sai = interpolate(frame, [t.tCta - 4, t.tCta + 14], [0, 1], { ...limita, easing: suave });

  // câmera: lê o enunciado de perto, afasta para responder, chega perto da folha
  const zLeitura = interpolate(frame, [44, 80, t.tScroll - 10, t.tScroll + 14], [1, 1.3, 1.3, 1.16], { ...limita, easing: suave });
  const zFolha = interpolate(frame, [t.tFolha + 6, t.tFolha + 34], [0, 1], { ...limita, easing: suave });
  const z = zLeitura + zFolha * 0.14;
  const origemY = interpolate(zFolha, [0, 1], [frame < t.tScroll ? 24 : 62, 84]);
  const titulo = 1 - interpolate(frame, [40, 62], [0, 1], limita);
  const sobe = interpolate(frame, [t.tScroll - 10, t.tScroll + 14], [0, -120], { ...limita, easing: suave });

  // rolagem: até as alternativas, com o rodapé fixo por cima
  const rolMax0 = Math.max(0, d.a0 - VH);
  const rol = interpolate(frame, [t.tScroll, t.tScroll + 40], [0, rolMax0], { ...limita, easing: suave });
  const rol2 = Math.min(rol, Math.max(0, d.a2 - VH));
  const marcada = frame >= t.tAlt;
  const corrigida = frame >= t.tFolha;
  const folhaY = interpolate(frame, [t.tFolha, t.tFolha + 14], [d.folha[3] + 30, 0], { ...limita, easing: Easing.bezier(0.2, 1.25, 0.4, 1) });

  return (
    <AbsoluteFill style={{ backgroundColor: '#031A1E' }}>
      <Fundo p={PALETAS.petroleo}>
        <div style={{ opacity: titulo }}>
          <Cabeca texto="Resposta da / *questão do dia.*" em={6} tamanho={100} faixa={cor.laranjaVivo} corFaixa={cor.branco} />
        </div>
        <ChipDia d={d} sumir={titulo} />
        {/* celular com a lição real */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: TOPO_CEL, display: 'flex', justifyContent: 'center', perspective: 2600, opacity: 1 - sai }}>
          <div style={{ transformOrigin: `50% ${origemY}%`, transform: `translateY(${(1 - entra) * 900 + sobe}px) scale(${z * (1 - sai * 0.1)}) rotateX(${(1 - entra) * 18 + Math.sin(frame / 80) * 1.2}deg) rotateY(${Math.sin(frame / 110) * 2}deg)` }}>
            <MolduraCelular largura={LARG} base={390} fundo="#FAF8F2">
              <div style={{ position: 'absolute', left: 0, top: TOPO_APP, width: 390, height: VH, overflow: 'hidden', background: '#FAF8F2' }}>
                <Img src={img(n, corrigida ? 'pag2' : marcada ? 'pag1' : 'pag0', 'jpg')} style={{ width: 390, display: 'block', transform: `translateY(${-(corrigida ? rol2 : rol)}px)` }} />
                {!corrigida ? <Img src={img(n, marcada ? 'rod1' : 'rod0', 'png')} style={{ position: 'absolute', left: 0, top: 0, width: 390 }} /> : null}
                {corrigida ? <Img src={img(n, 'folha', 'png')} style={{ position: 'absolute', left: 0, top: 0, width: 390, transform: `translateY(${folhaY}px)` }} /> : null}
                <Toque em={t.tAlt} x={d.certa[0] + d.certa[2] / 2} y={d.certa[1] + d.certa[3] / 2 - rolMax0} />
                <Toque em={t.tVer} x={d.verificar[0] + d.verificar[2] / 2} y={d.verificar[1] + d.verificar[3] / 2} />
              </div>
              <div style={{ position: 'absolute', left: 130, width: 130, bottom: 8, height: 5, borderRadius: 3, background: '#1E1F25', opacity: 0.85 }} />
            </MolduraCelular>
            <Selo letra={d.gab} em={t.tFolha + 16} />
          </div>
        </div>
        <Confete em={t.tFolha + 4} />
      </Fundo>
      {frame >= t.tCta - 4 ? <Convite em={t.tCta} /> : null}
      <Sequence from={10} layout="none">
        <Html5Audio src={staticFile(voz.abre[0].arquivo)} />
      </Sequence>
      <Sequence from={INICIO_ENUN} layout="none">
        <Html5Audio src={staticFile(voz[`q${n}`][0].arquivo)} />
      </Sequence>
      <Sequence from={t.tFolha + 12} layout="none">
        <Html5Audio src={staticFile(voz[d.gab][0].arquivo)} />
      </Sequence>
      <Sequence from={t.tCta + 14} layout="none">
        <Html5Audio src={staticFile(voz.cta[0].arquivo)} />
      </Sequence>
      <Html5Audio src={staticFile('audio/respdia/trilha.wav')} volume={(f) => 0.13 * Math.min(1, (t.total - f) / 30, f / 15)} />
      <Efeito nome="whoosh" em={2} volume={0.35} />
      <Efeito nome="pop" em={t.tAlt} volume={0.5} />
      <Efeito nome="pop" em={t.tVer} volume={0.5} />
      <Efeito nome="ding" em={t.tFolha} volume={0.6} />
      <Efeito nome="whoosh" em={t.tCta - 4} volume={0.4} />
    </AbsoluteFill>
  );
};

/** Data e matéria da questão, logo abaixo do título. */
const ChipDia: React.FC<{ d: DadoResposta; sumir: number }> = ({ d, sumir }) => {
  const m = useMola(16, { damping: 14, stiffness: 140 });
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 566, display: 'flex', justifyContent: 'center', opacity: Math.min(1, m * 2) * sumir, transform: `translateY(${(1 - m) * 20}px)` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 26px', borderRadius: 999, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.2)', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 32, color: cor.branco }}>
        <span style={{ color: cor.ouro }}>{d.data}</span>
        <span style={{ opacity: 0.5 }}>·</span>
        {d.disc}
      </div>
    </div>
  );
};

/** Indicador de toque (como a gravação de tela do iOS), em px CSS do app. */
const Toque: React.FC<{ em: number; x: number; y: number }> = ({ em, x, y }) => {
  const frame = useCurrentFrame();
  const dedo = interpolate(frame, [em - 16, em - 3], [0, 1], limita) * interpolate(frame, [em + 8, em + 18], [1, 0], limita);
  const aperto = interpolate(frame, [em - 3, em, em + 5], [1, 0.8, 1], limita);
  const onda = interpolate(frame, [em, em + 16], [0, 1], limita);
  if (dedo <= 0 && (onda <= 0 || onda >= 1)) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: '50%', background: 'rgba(29,111,224,0.28)', transform: `scale(${0.3 + onda * 1.5})`, opacity: onda > 0 && onda < 1 ? 1 - onda : 0 }} />
      <div style={{ position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: '50%', background: 'rgba(110,114,122,0.42)', border: '2.5px solid rgba(255,255,255,0.95)', boxShadow: '0 6px 14px rgba(0,0,0,0.25)', opacity: dedo, transform: `translate(${(1 - dedo) * 40}px, ${(1 - dedo) * 60}px) scale(${aperto})` }} />
    </>
  );
};

/** Selo "Letra C ✓" que bate no canto do celular quando a folha sobe. */
const Selo: React.FC<{ letra: string; em: number }> = ({ letra, em }) => {
  const m = useMola(em, { damping: 9, stiffness: 160 });
  if (m <= 0.001) return null;
  return (
    <div style={{ position: 'absolute', right: -50, top: -40, transform: `translateZ(60px) rotate(${8 - m * 14}deg) scale(${m})`, display: 'flex', alignItems: 'center', gap: 14, padding: '16px 30px 16px 18px', borderRadius: 999, background: 'linear-gradient(180deg, #22A55A, #15803D)', boxShadow: '0 -6px 0 rgba(0,0,0,0.18) inset, 0 20px 40px rgba(0,0,0,0.4)', border: '3px solid rgba(255,255,255,0.85)' }}>
      <span style={{ width: 62, height: 62, borderRadius: 31, background: cor.branco, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke={cor.verde} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <span style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 56, lineHeight: 1, color: cor.branco }}>Letra {letra}</span>
    </div>
  );
};

/** Confete curto quando a folha verde sobe. */
const Confete: React.FC<{ em: number }> = ({ em }) => {
  const frame = useCurrentFrame();
  const f = frame - em;
  if (f < 0 || f > 70) return null;
  const cores = [cor.ouro, cor.laranjaVivo, cor.turquesa, '#22A55A', cor.branco, cor.rosa];
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: 70 }, (_, i) => {
        const ang = -Math.PI / 2 + (random(`a${i}`) - 0.5) * 2.4;
        const vel = 22 + random(`v${i}`) * 26;
        const x = 540 + Math.cos(ang) * vel * f;
        const y = 1150 + Math.sin(ang) * vel * f + 0.9 * f * f;
        const giro = random(`g${i}`) * 720 * (f / 40);
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 16 + random(`w${i}`) * 12, height: 9 + random(`h${i}`) * 8, borderRadius: 3, background: cores[i % cores.length], transform: `rotate(${giro}deg)`, opacity: interpolate(f, [50, 70], [1, 0], limita) }} />;
      })}
    </AbsoluteFill>
  );
};

/** Cartão final: 20 questões grátis e o endereço do cadastro. */
const Convite: React.FC<{ em: number }> = ({ em }) => {
  const frame = useCurrentFrame();
  const entra = interpolate(frame, [em - 4, em + 14], [0, 1], { ...limita, easing: saida });
  const capi = useMola(em + 6, { damping: 11, stiffness: 120 });
  const cartao = useMola(em + 40, { damping: 14, stiffness: 130 });
  const conta = Math.round(interpolate(frame, [em + 46, em + 80], [0, 20], { ...limita, easing: suave }));
  const URL = 'fuseaprova.com.br/cadastro';
  const digitado = URL.slice(0, Math.round(interpolate(frame, [em + 120, em + 170], [0, URL.length], limita)));
  const botao = useMola(em + 190, { damping: 12, stiffness: 140 });
  const pulso = 1 + Math.max(0, Math.sin((frame - em - 200) / 7)) * 0.035 * (frame > em + 200 ? 1 : 0);
  const logo = useMola(em + 250, { damping: 14, stiffness: 120 });
  return (
    <AbsoluteFill style={{ clipPath: `circle(${entra * 150}% at 50% 100%)` }}>
      <Fundo p={PALETAS.petroleo}>
        <Cabeca texto="Quer treinar / *mais?*" em={em + 4} tamanho={118} faixa={cor.laranjaVivo} corFaixa={cor.branco} />
        <Img src={staticFile('img/capi-celebrando.webp')} style={{ position: 'absolute', right: 40, top: 560, width: 300, transform: `translateY(${(1 - capi) * 300}px) rotate(${(1 - capi) * 20 + Math.sin(frame / 12) * 3}deg)`, filter: 'drop-shadow(0 24px 30px rgba(0,0,0,0.35))' }} />
        {/* cartão das 20 questões */}
        <div style={{ position: 'absolute', left: 70, top: 600, width: 680, padding: '34px 40px', borderRadius: 44, background: 'linear-gradient(180deg, #FFFFFF, #F4F1EA)', boxShadow: '0 -8px 0 rgba(0,0,0,0.07) inset, 0 34px 70px rgba(0,0,0,0.35)', transform: `scale(${0.8 + cartao * 0.2}) rotate(${(1 - cartao) * -5}deg)`, opacity: Math.min(1, cartao * 2), transformOrigin: 'left center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
            <span style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 190, lineHeight: 0.9, color: cor.laranja }}>{conta}</span>
            <span style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 64, lineHeight: 1, color: '#0B4A52' }}>
              questões
              <br />
              grátis
            </span>
          </div>
          <div style={{ marginTop: 14, fontFamily: fonte.corpo, fontWeight: 800, fontSize: 36, color: '#4B5563' }}>na trilha do seu cargo, com explicação</div>
        </div>
        {/* endereço digitado */}
        <div style={{ position: 'absolute', left: 70, right: 70, top: 1010, height: 120, borderRadius: 30, background: 'rgba(255,255,255,0.96)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', opacity: interpolate(frame, [em + 104, em + 118], [0, 1], limita) }}>
          <svg width="40" height="44" viewBox="0 0 24 24" fill="#5F6672"><path d="M7 10V8a5 5 0 0 1 10 0v2h1v11H6V10zm2 0h6V8a3 3 0 0 0-6 0z" /></svg>
          <span style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 52, color: '#111827' }}>{digitado}</span>
          {digitado.length < URL.length ? <span style={{ width: 4, height: 56, background: cor.azul, opacity: Math.floor(frame / 8) % 2 ? 0 : 1 }} /> : null}
        </div>
        {/* botão 3D */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1200, display: 'flex', justifyContent: 'center', opacity: Math.min(1, botao * 2), transform: `scale(${(0.7 + botao * 0.3) * pulso})` }}>
          <div style={{ padding: '34px 80px', borderRadius: 40, background: cor.laranja, boxShadow: `0 12px 0 ${cor.laranjaSombra}, 0 30px 60px rgba(0,0,0,0.35)`, fontFamily: fonte.display, fontWeight: 800, fontSize: 64, letterSpacing: 1, color: cor.branco }}>CADASTRE-SE JÁ</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center', opacity: Math.min(1, logo * 2), transform: `scale(${0.8 + logo * 0.2})` }}>
          <div style={{ background: 'linear-gradient(180deg, #FFFFFF, #F3F4F6)', borderRadius: 34, padding: '18px 38px', boxShadow: '0 24px 50px rgba(0,0,0,0.3)' }}>
            <Img src={staticFile('img/logo-completa.webp')} style={{ height: 110, display: 'block' }} />
          </div>
        </div>
        <Aviso />
      </Fundo>
    </AbsoluteFill>
  );
};
