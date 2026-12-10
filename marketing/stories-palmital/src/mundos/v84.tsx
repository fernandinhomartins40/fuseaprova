// v84 "Como funciona" — mundo ESTÚDIO: filme de produto claro (marfim + petróleo), números de cerâmica 3D,
// texto centralizado entrando do desfoque, transições de travessia (zoom) e chicote lateral.
import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { Aviso, EstiloFrase, Frase, Grao, Placa, Tela, Vidro, atravessa, chicote, quando } from './kit';

const PETROLEO = '#00454C';
const LARANJA = '#F25C14';
const EST: EstiloFrase = { tamanho: 118, cor: PETROLEO, corD: LARANJA, alinha: 'center', entrada: 'foco', brilho: false, peso: 800 };
const VIDRO_CLARO = { tom: 'rgba(255,255,255,0.62)', borda: 'rgba(0,84,93,0.14)' };
const AVISO = 'rgba(0,69,76,0.55)';

/** Rótulo "PASSO N" com traço que cresce dos dois lados. */
const Passo: React.FC<{ n: number; em: number }> = ({ n, em }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 20, stiffness: 120 } });
  return (
    <div style={{ position: 'absolute', top: 150, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: Math.min(1, m * 1.5) }}>
      <div style={{ width: 90 * m, height: 3, background: LARANJA, borderRadius: 2 }} />
      <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 34, letterSpacing: `${0.1 + (1 - m) * 0.4}em`, color: LARANJA }}>PASSO {n}</div>
      <div style={{ width: 90 * m, height: 3, background: LARANJA, borderRadius: 2 }} />
    </div>
  );
};

const Chips: React.FC<{ itens: { t: string; em: number }[]; y: number }> = ({ itens, y }) => (
  <>
    {itens.map((it, i) => (
      <Vidro key={it.t} em={it.em} x={50 + i * 335} y={y} largura={310} pad="20px 0" raio={50} {...VIDRO_CLARO}>
        <div style={{ textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 34, color: PETROLEO }}>{it.t}</div>
      </Vidro>
    ))}
  </>
);

const Gancho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const olha = quando(a, 'olha');
  return (
    <AbsoluteFill>
      <Placa nome="b1-macro-celular" foco={[470, 990]} cam={[{ f: 0, s: 1.0, r: 3 }, { f: duracao, s: 1.3, r: 0 }]}>
        <Tela nome="b1-macro-celular" acende={olha} telas={[{ em: 0, src: 'telas/real-inicio.png' }]} />
      </Placa>
      <Frase fala={a} x={60} y={190} estilo={{ ...EST, tamanho: 92 }} sai={olha - 6} linhas={[['Quer', 'estudar', 'pro'], ['concurso', 'de', { t: 'Palmital?', d: true }]]} />
      <Frase fala={a} x={60} y={190} estilo={EST} linhas={[['Olha', 'como', 'é'], [{ t: 'simples.', d: true }]]} />
      <Grao forca={0.08} />
      <Efeito nome="ding" em={olha} volume={0.4} />
      <Aviso cor={AVISO} />
    </AbsoluteFill>
  );
};

const PassoCena: React.FC<PropsCena & { n: number; placa: string; foco: [number, number]; lado: 1 | -1; telas: (a: PropsCena['falas'][number]) => { em: number; src: string; toque?: [number, number] }[]; titulo: (a: PropsCena['falas'][number]) => React.ReactNode; extra?: (a: PropsCena['falas'][number]) => React.ReactNode }> = ({ falas, duracao, n, placa, foco, lado, telas, titulo, extra }) => {
  const [a] = falas;
  return (
    <AbsoluteFill>
      <Placa nome={placa} foco={foco} cam={[{ f: 0, s: 1.14, x: 50 * lado, r: 1.5 * lado }, { f: duracao, s: 1.06, x: -30 * lado, r: -0.5 * lado }]}>
        <Tela nome={placa} telas={telas(a)} />
      </Placa>
      <Passo n={n} em={a.ini - 2} />
      {titulo(a)}
      {extra?.(a)}
      <Grao forca={0.08} />
      <Aviso cor={AVISO} />
    </AbsoluteFill>
  );
};

const Cargo: React.FC<PropsCena> = (p) => (
  <PassoCena
    {...p}
    n={1}
    placa="b2-numero-1"
    foco={[600, 950]}
    lado={1}
    telas={(a) => [
      { em: 0, src: 'telas/real-edital.png', toque: [195, 520] },
      { em: quando(a, 'mostra'), src: 'telas/edital-perfil.png' },
    ]}
    titulo={(a) => <Frase fala={a} x={60} y={230} estilo={EST} linhas={[[{ t: 'Escolha', k: 'escolhe' }, 'o'], ['seu', { t: 'cargo.', d: true }]]} />}
    extra={(a) => (
      <Vidro em={quando(a, 'so')} x={140} y={1640} largura={800} pad="24px 0" raio={50} {...VIDRO_CLARO}>
        <div style={{ textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 40, color: PETROLEO }}>Só o que cai na sua prova</div>
      </Vidro>
    )}
  />
);

const Licao: React.FC<PropsCena> = (p) => (
  <PassoCena
    {...p}
    n={2}
    placa="b3-numero-2"
    foco={[420, 950]}
    lado={-1}
    telas={(a) => [
      { em: 0, src: 'telas/real-trilha.png', toque: [195, 380] },
      { em: quando(a, 'minutos'), src: 'telas/06-Acerto.png' },
    ]}
    titulo={(a) => <Frase fala={a} x={60} y={230} estilo={EST} linhas={[['Lições'], [{ t: 'curtas.', d: true }]]} />}
    extra={(a) => <Chips y={1600} itens={[{ t: 'No ônibus', em: quando(a, 'onibus') }, { t: 'Na fila', em: quando(a, 'fila') }, { t: 'No intervalo', em: quando(a, 'intervalo') }]} />}
  />
);

const Questao: React.FC<PropsCena> = (p) => (
  <PassoCena
    {...p}
    n={3}
    placa="b4-numero-3"
    foco={[620, 950]}
    lado={1}
    telas={(a) => [
      { em: 0, src: 'telas/05-Pergunta.png', toque: [195, 560] },
      { em: quando(a, 'errou'), src: 'telas/07-Erro.png' },
    ]}
    titulo={(a) => (
      <>
        <Frase fala={a} x={60} y={230} estilo={{ ...EST, tamanho: 104 }} sai={quando(a, 'errou') - 6} linhas={[['Questões'], ['estilo', { t: 'FAU.', k: 'fau', d: true }]]} />
        <Frase fala={a} x={60} y={230} estilo={EST} linhas={[[{ t: 'Errou?', d: true }], ['O', 'app', 'explica.']]} />
      </>
    )}
  />
);

const Preco: React.FC<{ a: PropsCena['falas'][number]; y: number }> = ({ a, y }) => {
  const preco = quando(a, 'cento');
  return (
    <Vidro em={quando(a, 'ate') - 4} x={110} y={y} largura={860} pad="30px 40px 36px" {...VIDRO_CLARO}>
      <div style={{ position: 'relative', height: 330, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, letterSpacing: '0.14em', color: PETROLEO, opacity: 0.8 }}>ATÉ 21 DE DEZEMBRO</div>
        <Frase fala={a} x={-40} y={50} largura={860} estilo={{ ...EST, tamanho: 210 }} linhas={[[{ t: 'R$', em: preco - 2 }, { t: '197', d: true, em: preco }]]} />
        <Frase fala={a} x={-40} y={270} largura={860} estilo={{ ...EST, tamanho: 46 }} linhas={[['em', 'até', { t: '6x', k: 'seis', d: true }]]} />
      </div>
    </Vidro>
  );
};

const Oferta: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <AbsoluteFill>
      <Placa nome="b5-heroi-celular" foco={[512, 820]} cam={[{ f: 0, s: 1.45 }, { f: Math.round(duracao * 0.45), s: 1.02 }, { f: duracao, s: 1.0 }]}>
        <Tela nome="b5-heroi-celular" reflexo={0.4} telas={[{ em: 0, src: 'telas/real-ofensiva.png' }]} />
      </Placa>
      <Frase fala={a} x={60} y={130} estilo={{ ...EST, tamanho: 74, entrelinha: 1.08 }} linhas={[['O', { t: 'curso preparatório', k: 'curso', d: true }], ['do', 'concurso', 'de', 'Palmital']]} />
      <Preco a={a} y={1180} />
      <Grao forca={0.08} />
      <Efeito nome="ding" em={quando(a, 'cento')} volume={0.45} />
      <Aviso cor="rgba(255,255,255,0.7)" />
    </AbsoluteFill>
  );
};

const Fecho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <AbsoluteFill>
      <Placa nome="b5-heroi-celular" foco={[512, 820]} cam={[{ f: 0, s: 1.0 }, { f: duracao, s: 1.12 }]}>
        <Tela nome="b5-heroi-celular" reflexo={0.4} telas={[{ em: 0, src: 'telas/real-trilha.png' }]} />
      </Placa>
      <Frase fala={a} x={60} y={140} estilo={{ ...EST, tamanho: 170 }} linhas={[['Comece'], [{ t: 'hoje.', d: true }]]} />
      <Vidro em={quando(a, 'acesse')} x={140} y={1600} largura={800} pad="26px 0" raio={60} tom="rgba(0,45,50,0.55)" borda="rgba(255,255,255,0.3)">
        <div style={{ textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#fff' }}>fuseaprova.com.br</div>
      </Vidro>
      <Grao forca={0.08} />
      <Aviso cor="rgba(255,255,255,0.7)" />
    </AbsoluteFill>
  );
};

const Marca: React.FC<PropsCena> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - 4, fps, config: { damping: 18, stiffness: 110 } });
  return (
    <AbsoluteFill style={{ background: '#FAF8F2' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 45% at 50% 48%, #ffffff 0%, #FAF8F2 55%, #EDE7DA 100%)' }} />
      <div style={{ position: 'absolute', left: 140, top: 660, width: 800, opacity: m, transform: `scale(${0.88 + 0.12 * m})`, filter: `blur(${(1 - m) * 12}px)` }}>
        <Img src={staticFile('img/mundos/logo.png')} style={{ width: 800 }} />
      </div>
      <div style={{ position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: PETROLEO, opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>fuseaprova.com.br</div>
      <Grao forca={0.06} />
    </AbsoluteFill>
  );
};

export const V84 = {
  cenas: { gancho: Gancho, cargo: Cargo, licao: Licao, questao: Questao, oferta: Oferta, fecho: Fecho, marca: Marca },
  transicoes: [atravessa(), chicote()],
};
