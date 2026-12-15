// Resultado do sorteio (14/12/2026): abertura animada, a gravação do sorteio (feita em /super/sorteio)
// com zoom lento, efeitos em cada número e revelação, narração da Isabela e o fecho com o convite.
// Áudio: python scripts/resultado_sorteio.py  ·  Render: python scripts/render.py resultado-sorteio
import React from 'react';
import { AbsoluteFill, Html5Audio, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Brilhos, Chip, Confetes, Entra, Fundo, Halo, Palavras, useMola } from '../componentes';
import { cor, fonte } from '../tema';
import falas from './falas.json';

type Fala = { arquivo: string; segundos: number; texto: string };
const F = falas as Record<string, Fala>;
const fr = (s: number) => Math.round(s * 30);

const INTRO = 135;
const R = 125; // a gravação entra aqui, num círculo que abre sobre a abertura
const GRAVACAO = 935; // 31,18 s
const OUTRO = R + GRAVACAO - 15;
export const DURACAO = OUTRO + 335;

// Onde cada fala entra (frame absoluto). Os tempos da gravação vêm da linha do tempo do sorteio.
const NA_GRAVACAO = (s: number) => R + fr(s);
const QUANDO: Record<string, number> = {
  abre: 8,
  premio: NA_GRAVACAO(1.8),
  g1: NA_GRAVACAO(6.15),
  vez2: NA_GRAVACAO(10.0),
  g2: NA_GRAVACAO(13.25),
  vez3: NA_GRAVACAO(17.1),
  g3: NA_GRAVACAO(20.15),
  direct: NA_GRAVACAO(24.2),
  fecha: OUTRO + 95,
};
const TIQUES = [3, 4, 5, 10, 11, 12, 17, 18, 19].map(NA_GRAVACAO);
const REVELA = [6, 13, 20].map(NA_GRAVACAO);
const GANHADORES = ['silvana_vitor_caetano', 'lucasburgo_', 'gi_visentin'];

const falando = (f: number) => Object.entries(QUANDO).some(([k, em]) => f >= em - 4 && f < em + fr(F[k]!.segundos) + 4);

/** Grão de filme por cima de tudo (tira a cara de digital). */
const Grao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.18 }}>
      <svg width="1080" height="1920">
        <filter id="grao">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 9} />
        </filter>
        <rect width="1080" height="1920" filter="url(#grao)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Abertura: pullback no logo (começa colado e recua), com desfoque saindo, e o título palavra por palavra. */
const Abertura: React.FC = () => {
  const f = useCurrentFrame();
  const recua = useMola(0, { damping: 18, stiffness: 70 });
  const escala = interpolate(recua, [0, 1], [2.6, 1]);
  const blur = interpolate(recua, [0, 0.8], [18, 0], { extrapolateRight: 'clamp' });
  return (
    <Fundo
      de={cor.branco}
      para="#FFE2CC"
      claro
      manchas={['rgba(255,194,51,0.45)', 'rgba(34,195,181,0.28)', 'rgba(255,106,31,0.25)', 'rgba(255,194,51,0.3)']}
      halo={{ x: 540, y: 640, cor: 'rgba(255,194,51,0.45)' }}
    >
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 330 }}>
        <div style={{ transform: `scale(${escala}) translateY(${Math.sin(f / 18) * 6}px)`, filter: `blur(${blur}px)`, position: 'relative' }}>
          <Img src={staticFile('img/logo-completa.webp')} style={{ width: 760, display: 'block' }} />
          <Brilhos atraso={18} pontos={[{ x: -30, y: -20, t: 60, cor: cor.ouro }, { x: 740, y: 0, t: 48, cor: cor.turquesa }, { x: 700, y: 290, t: 40, cor: cor.laranjaVivo }]} />
        </div>
        <div style={{ height: 70 }} />
        <Entra atraso={26} de="zoom">
          <Chip fundo={cor.teal} tamanho={40}>
            SORTEIO OFICIAL · AO VIVO
          </Chip>
        </Entra>
        <div style={{ height: 50 }} />
        <Palavras texto="*Resultado* / do sorteio" atraso={34} passo={5} tamanho={128} corTexto={cor.tinta} corDestaque={cor.branco} fundoDestaque={cor.laranjaVivo} />
        <div style={{ height: 40 }} />
        <Entra atraso={58}>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: cor.teal, textAlign: 'center' }}>3 acessos ao preparatório de Palmital</div>
        </Entra>
      </AbsoluteFill>
      <CapiAcena />
    </Fundo>
  );
};

const CapiAcena: React.FC = () => {
  const f = useCurrentFrame();
  const p = useMola(40, { damping: 12, stiffness: 110 });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 140 }}>
      <Img
        src={staticFile('img/capi-acenando.webp')}
        style={{ height: 430, transform: `translateY(${(1 - p) * 700}px) rotate(${Math.sin(f / 9) * 2}deg)`, transformOrigin: '50% 100%' }}
      />
    </AbsoluteFill>
  );
};

/** A gravação do sorteio: entra num círculo que abre (wipe) e tem zoom lento para dar vida. */
const Gravacao: React.FC = () => {
  const f = useCurrentFrame();
  const abre = interpolate(f, [0, 16], [0, 150], { extrapolateRight: 'clamp', easing: (t) => 1 - (1 - t) ** 3 });
  const zoom = interpolate(f, [0, GRAVACAO], [1.0, 1.05]);
  // pulso de luz em cada revelação (glow no que importa)
  const pulso = Math.max(0, ...REVELA.map((em) => interpolate(f + R - em, [0, 4, 24], [0, 0.55, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
  return (
    <AbsoluteFill style={{ clipPath: `circle(${abre}% at 50% 42%)`, background: '#FFF1E8' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <OffthreadVideo src={staticFile('video/resultado-sorteio.mp4')} muted />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 42%, rgba(255,215,106,0.9), transparent 55%)', opacity: pulso, mixBlendMode: 'screen' }} />
    </AbsoluteFill>
  );
};

/** Fecho: ganhadores chamam no Direct; depois o convite para estudar grátis. */
const Fecho: React.FC = () => {
  const f = useCurrentFrame();
  const sobe = interpolate(f, [0, 15], [100, 0], { extrapolateRight: 'clamp', easing: (t) => 1 - (1 - t) ** 3 });
  const parte2 = f >= 95;
  return (
    <AbsoluteFill style={{ clipPath: `inset(${sobe}% 0 0 0 round 60px)` }}>
      <Fundo
        de="#FFF6EE"
        para="#FFD3B0"
        claro
        manchas={['rgba(255,194,51,0.45)', 'rgba(34,195,181,0.28)', 'rgba(255,106,31,0.25)', 'rgba(139,92,246,0.16)']}
        halo={{ x: 540, y: 900, cor: 'rgba(255,194,51,0.4)' }}
      >
        {!parte2 ? (
          <AbsoluteFill style={{ alignItems: 'center', paddingTop: 330 }}>
            <Palavras texto="Ganhadores, / chamem no *Direct*!" atraso={6} passo={4} tamanho={112} corTexto={cor.tinta} corDestaque={cor.branco} fundoDestaque={cor.teal} />
            <div style={{ height: 60 }} />
            {GANHADORES.map((g, i) => (
              <Entra key={g} atraso={22 + i * 7} de={i % 2 ? 'direita' : 'esquerda'} style={{ marginBottom: 26 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '20px 40px', borderRadius: 60, background: '#fff', boxShadow: '0 14px 40px rgba(217,72,15,0.18)' }}>
                  <span style={{ fontFamily: fonte.display, fontWeight: 900, fontSize: 58, color: cor.laranja }}>{i + 1}º</span>
                  <span style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: cor.tinta }}>@{g}</span>
                </div>
              </Entra>
            ))}
            <div style={{ height: 30 }} />
            <Entra atraso={48} de="zoom">
              <Chip fundo={cor.laranja} tamanho={46}>
                Direct do @fuseaprova
              </Chip>
            </Entra>
            <Confetes inicio={10} quantidade={110} />
          </AbsoluteFill>
        ) : (
          <Sequence from={95} layout="none">
            <ParteConvite />
          </Sequence>
        )}
      </Fundo>
    </AbsoluteFill>
  );
};

const ParteConvite: React.FC = () => {
  const capi = useMola(16, { damping: 11, stiffness: 120 });
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 300 }}>
      <Palavras texto="Não ganhou? / Estude *grátis*!" atraso={2} passo={4} tamanho={118} corTexto={cor.tinta} corDestaque={cor.branco} fundoDestaque={cor.laranjaVivo} />
      <div style={{ height: 30 }} />
      <Entra atraso={14}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: cor.teal, textAlign: 'center' }}>
          20 questões da trilha do seu cargo,
          <br />
          sem pagar nada
        </div>
      </Entra>
      <div style={{ transform: `translateY(${(1 - capi) * 420}px) rotate(${(1 - capi) * -12}deg)`, marginTop: 30 }}>
        <Halo x={540} y={300} cor="rgba(255,194,51,0.4)" tamanho={700} />
        <Img src={staticFile('img/capi-celebrando.webp')} style={{ height: 620, display: 'block', margin: '0 auto' }} />
      </div>
      <Entra atraso={34} de="zoom" style={{ position: 'absolute', top: 1520 }}>
        <Chip fundo={cor.laranja} tamanho={52}>
          Link na bio
        </Chip>
      </Entra>
      <Entra atraso={42} style={{ position: 'absolute', top: 1640 }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 42, color: cor.teal }}>fuseaprova.com.br</div>
      </Entra>
      <Sequence from={34} layout="none">
        <Html5Audio src={staticFile('audio/sfx-ding.wav')} volume={0.35} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const ResultadoSorteio: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#FFF1E8' }}>
      <Sequence durationInFrames={INTRO + 15}>
        <Abertura />
      </Sequence>
      <Sequence from={R} durationInFrames={GRAVACAO}>
        <Gravacao />
      </Sequence>
      <Sequence from={OUTRO}>
        <Fecho />
      </Sequence>
      <Grao />

      {/* trilha da campanha do sorteio (v78), abaixando sob a voz */}
      <Html5Audio src={staticFile('audio/v78/trilha.wav')} loop volume={(q) => (falando(q) ? 0.07 : 0.2)} />
      {Object.entries(QUANDO).map(([k, em]) => (
        <Sequence key={k} from={em} layout="none">
          <Html5Audio src={staticFile(F[k]!.arquivo)} volume={1} />
        </Sequence>
      ))}
      <Sequence from={0} layout="none">
        <Html5Audio src={staticFile('audio/resultado-sorteio/impacto.wav')} volume={0.7} />
      </Sequence>
      {[R - 8, OUTRO - 6].map((em) => (
        <Sequence key={em} from={em} layout="none">
          <Html5Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.55} />
        </Sequence>
      ))}
      {TIQUES.map((em) => (
        <Sequence key={em} from={em} layout="none">
          <Html5Audio src={staticFile('audio/resultado-sorteio/tique.wav')} volume={0.45} />
        </Sequence>
      ))}
      {REVELA.map((em) => (
        <Sequence key={em} from={em} layout="none">
          <Html5Audio src={staticFile('audio/resultado-sorteio/revela.wav')} volume={0.5} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
