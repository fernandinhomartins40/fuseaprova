// v83 "Eu também posso" — mundo NOITE → AMANHECER: fotografia quente, texto à esquerda com máscara, luz âmbar na virada.
import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { Aviso, Clarao, EstiloFrase, Frase, Grao, Placa, Poeira, Sombra, SW, Tela, Vidro, Vinheta, luzQuente, quando } from './kit';

const CREME = '#FFF4E4';
const AMBAR = '#FFB054';
const EST: EstiloFrase = { tamanho: 132, cor: CREME, corD: AMBAR, entrada: 'mascara', sombra: '0 8px 34px rgba(0,0,0,0.5)' };
const fx = (x: number) => x * 1.25 - 100; // px da placa (1024×1536) → px do quadro sem câmera
const fy = (y: number) => y * 1.25;

/** Tela de bloqueio com a notificação do grupo da família (conteúdo próprio, 390×844). */
const Bloqueio: React.FC<{ em: number; em2: number }> = ({ em, em2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = (t: number) => spring({ frame: frame - t, fps, config: { damping: 16, stiffness: 130 } });
  const cartao = (t: number, quem: string, texto: string, y: number) => (
    <div style={{ position: 'absolute', left: 14, right: 14, top: y, padding: '14px 16px', borderRadius: 22, background: 'rgba(40,44,60,0.72)', border: '1px solid rgba(255,255,255,0.12)', transform: `translateY(${(1 - n(t)) * -60}px) scale(${0.9 + 0.1 * n(t)})`, opacity: n(t), fontFamily: fonte.corpo, color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 800, opacity: 0.75 }}>
        <div style={{ width: 22, height: 22, borderRadius: 6, background: '#25D366' }} />
        <span style={{ flex: 1 }}>FAMÍLIA</span>
        <span>agora</span>
      </div>
      <div style={{ fontSize: 17, fontWeight: 900, marginTop: 8 }}>{quem}</div>
      <div style={{ fontSize: 17, fontWeight: 600, marginTop: 2, lineHeight: 1.25 }}>{texto}</div>
    </div>
  );
  return (
    <div style={{ width: SW, height: 844, background: 'radial-gradient(ellipse at 30% 20%, #2b3a63 0%, #121a30 55%, #070a14 100%)', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 92, width: '100%', textAlign: 'center', color: '#fff', fontFamily: fonte.corpo }}>
        <div style={{ fontSize: 17, fontWeight: 700, opacity: 0.8 }}>quarta-feira, 9 de dezembro</div>
        <div style={{ fontSize: 96, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1 }}>23:47</div>
      </div>
      {cartao(em, 'Tia Cida', 'Saiu o concurso da Prefeitura de Palmital!', 330)}
      {cartao(em2, 'Pedro', 'Bora fazer? Tem vaga pra todo tipo de cargo', 470)}
    </div>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const eu = quando(a, 'eu');
  return (
    <AbsoluteFill>
      <Placa nome="a1-noite-celular" foco={[486, 1000]} cam={[{ f: 0, s: 2.7, r: -8 }, { f: quando(a, 'pensou'), s: 1.25, r: -2 }, { f: duracao, s: 1.12, r: 0 }]}>
        <Tela nome="a1-noite-celular" acende={2} brilho={0.92} telas={[{ em: 0, conteudo: <Bloqueio em={a.ini + 4} em2={quando(a, 'prefeitura')} /> }]} />
      </Placa>
      <Sombra de="topo" altura={1000} cor="6,10,24" forca={0.85} />
      <Frase fala={a} x={80} y={210} estilo={EST} sai={eu - 6} linhas={[['Isso', 'não', 'é'], [{ t: 'pra mim?', k: 'pra', d: true }]]} />
      <Frase fala={a} x={80} y={210} estilo={{ ...EST, tamanho: 112 }} linhas={[['Eu', 'nem', 'sei'], ['por', 'onde'], [{ t: 'começar.', d: true }]]} />
      <Vinheta forca={0.6} cor="4,8,20" />
      <Grao />
      <Efeito nome="ding" em={a.ini + 4} volume={0.4} />
      <Efeito nome="ding" em={quando(a, 'prefeitura')} volume={0.3} />
      <Aviso />
    </AbsoluteFill>
  );
};

const Meio: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const segredo = quando(a, 'segredo');
  return (
    <AbsoluteFill>
      <Placa nome="a2-escada-luz" foco={[597, 330]} cam={[{ f: 0, s: 1.04, y: 60 }, { f: duracao, s: 1.5, y: 0 }]} />
      <Clarao x={fx(597)} y={fy(380)} raio={560} forca={0.55} />
      <Poeira n={46} semente="esc" area={[200, 150, 760, 1300]} />
      <Sombra de="base" altura={1100} cor="10,8,20" forca={0.82} />
      <Frase fala={a} x={80} y={1180} estilo={{ ...EST, tamanho: 118 }} sai={segredo - 6} linhas={[['Ninguém', 'começa'], [{ t: 'sabendo.', d: true }]]} />
      <Frase fala={a} x={80} y={1180} estilo={{ ...EST, tamanho: 128 }} linhas={[['Um', { t: 'passo', d: true }], ['de', 'cada', 'vez.']]} />
      <Vinheta forca={0.5} cor="10,6,20" />
      <Grao />
      <Efeito nome="pop" em={quando(a, 'passo')} volume={0.35} />
      <Aviso />
    </AbsoluteFill>
  );
};

/** Rota que se desenha de cima para baixo e acende cada parada quando é dita. */
const Rota: React.FC<{ paradas: { t: string; em: number }[]; x: number; y: number; passo: number }> = ({ paradas, x, y, passo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ultimo = paradas.filter((p) => frame >= p.em - 4).length - 1;
  const alvo = Math.max(0, ultimo) * passo;
  const linha = interpolate(frame, paradas.map((p) => p.em), paradas.map((_, i) => i * passo), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: x, top: y }}>
      <div style={{ position: 'absolute', left: 13, top: 14, width: 4, height: (paradas.length - 1) * passo, background: 'rgba(255,244,228,0.18)', borderRadius: 2 }} />
      <div style={{ position: 'absolute', left: 13, top: 14, width: 4, height: Math.min(linha, alvo + passo), background: `linear-gradient(${AMBAR}, #FF7A2E)`, borderRadius: 2, boxShadow: `0 0 18px ${AMBAR}` }} />
      {paradas.map((p, i) => {
        const m = spring({ frame: frame - p.em, fps, config: { damping: 15, stiffness: 140 } });
        const ativo = i === ultimo;
        return (
          <div key={p.t} style={{ position: 'absolute', top: i * passo, left: 0, display: 'flex', alignItems: 'center', gap: 22, opacity: 0.25 + 0.75 * m }}>
            <div style={{ width: 30, height: 30, borderRadius: 15, background: m > 0.5 ? AMBAR : 'rgba(255,244,228,0.25)', boxShadow: ativo ? `0 0 0 ${8 * m}px rgba(255,176,84,0.25), 0 0 30px ${AMBAR}` : 'none', transform: `scale(${0.6 + 0.4 * m})` }} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.02, color: CREME, width: 210, transform: `translateX(${(1 - m) * -30}px)`, textShadow: '0 4px 24px rgba(0,0,0,0.6)' }}>{p.t}</div>
          </div>
        );
      })}
    </div>
  );
};

const App: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const t = { cargo: quando(a, 'cargo'), caminho: quando(a, 'caminho'), licoes: quando(a, 'licoes'), questoes: quando(a, 'questoes'), explicacao: quando(a, 'explicacao') };
  return (
    <AbsoluteFill>
      <Placa nome="a3-celular-ambar" cam={[{ f: 0, s: 1.06, x: -40, r: 1.2 }, { f: duracao, s: 1.02, x: -40, r: -0.8 }]}>
        <Tela
          nome="a3-celular-ambar"
          acende={4}
          telas={[
            { em: 0, src: 'telas/real-edital.png', toque: [195, 520] },
            { em: t.caminho, src: 'telas/real-trilha.png', toque: [195, 380] },
            { em: t.questoes, src: 'telas/05-Pergunta.png', toque: [195, 560] },
            { em: t.explicacao, src: 'telas/07-Erro.png' },
          ]}
        />
      </Placa>
      <Sombra de="topo" altura={500} cor="8,12,30" forca={0.6} />
      <Sombra de="base" altura={620} cor="8,10,26" forca={0.85} />
      <Rota x={48} y={560} passo={190} paradas={[{ t: 'Seu cargo', em: t.cargo }, { t: 'O caminho', em: t.caminho }, { t: 'Lições curtas', em: t.licoes }, { t: 'Questões da banca', em: t.questoes }, { t: 'Explicação no erro', em: t.explicacao }]} />
      <Frase fala={a} x={80} y={1570} estilo={{ ...EST, tamanho: 78 }} linhas={[['No', { t: 'Fuse', k: 'fuzi' }, 'Aprova,'], ['o', 'app', 'mostra', { t: 'o caminho.', k: 'o', d: true }]]} />
      <Vinheta forca={0.45} cor="6,8,20" />
      <Grao />
      {Object.values(t).map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.3} />
      ))}
      <Aviso />
    </AbsoluteFill>
  );
};

const Oferta: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const ate = quando(a, 'ate');
  const preco = quando(a, 'cento');
  return (
    <AbsoluteFill>
      <Placa nome="a4-amanhecer-cidade" cam={[{ f: 0, s: 1.22, y: 200 }, { f: duracao, s: 1.26, y: -170 }]} />
      <Clarao x={fx(255)} y={fy(786) + 120} raio={460} forca={0.5} />
      <Sombra de="topo" altura={760} cor="20,40,70" forca={0.5} />
      <Frase fala={a} x={80} y={180} estilo={{ ...EST, tamanho: 84, entrelinha: 1.06 }} linhas={[['Curso', { t: 'preparatório', d: true }], ['completo,', 'no', 'celular.']]} />
      <Vidro em={ate - 4} x={80} y={520} largura={920} pad="34px 46px 40px" tom="rgba(40,18,6,0.38)" borda="rgba(255,210,160,0.45)">
        <div style={{ position: 'relative', height: 380 }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 34, letterSpacing: '0.12em', color: CREME, textTransform: 'uppercase' }}>Até 21 de dezembro</div>
          <Frase fala={a} x={-6} y={58} estilo={{ ...EST, tamanho: 230, corD: '#FFC27A' }} linhas={[[{ t: 'R$', k: 'cento', em: preco - 2 }, { t: '197', k: 'cento', d: true, em: preco }]]} />
          <Frase fala={a} x={0} y={315} estilo={{ ...EST, tamanho: 50, cor: CREME, brilho: false }} linhas={[['em', 'até', { t: '6x', k: 'seis', d: true }]]} />
        </div>
      </Vidro>
      <Vinheta forca={0.35} cor="30,10,0" />
      <Grao forca={0.13} />
      <Efeito nome="whoosh" em={ate - 4} volume={0.3} />
      <Efeito nome="ding" em={preco} volume={0.45} />
      <Aviso />
    </AbsoluteFill>
  );
};

const Url: React.FC<{ em: number; y: number }> = ({ em, y }) => (
  <Vidro em={em} x={140} y={y} largura={800} pad="26px 0" raio={60} tom="rgba(255,255,255,0.18)">
    <div style={{ textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#fff', letterSpacing: '0.01em', textShadow: '0 4px 20px rgba(0,0,0,0.35)' }}>fuseaprova.com.br</div>
  </Vidro>
);

const Fecho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <AbsoluteFill>
      <Placa nome="a5-silhueta-amanhecer" foco={[291, 1110]} cam={[{ f: 0, s: 1.02 }, { f: duracao, s: 1.16 }]} />
      <Clarao x={fx(309)} y={fy(894)} raio={620} forca={0.7} />
      <Poeira n={30} semente="sol" cor="255,220,170" area={[0, 500, 1080, 1100]} tamanho={6} />
      <Sombra de="topo" altura={700} cor="30,50,80" forca={0.45} />
      <Frase fala={a} x={80} y={200} estilo={{ ...EST, tamanho: 150 }} linhas={[['Você', 'também'], [{ t: 'pode.', d: true }]]} />
      <Url em={quando(a, 'acesse')} y={1560} />
      <Grao forca={0.12} />
      <Aviso />
    </AbsoluteFill>
  );
};

const Marca: React.FC<PropsCena> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - 4, fps, config: { damping: 18, stiffness: 110 } });
  return (
    <AbsoluteFill>
      <Placa nome="a5-silhueta-amanhecer" foco={[291, 1110]} cam={[{ f: 0, s: 1.16 }, { f: duracao, s: 1.22 }]} filtro="brightness(0.55) blur(6px)" />
      <Clarao x={fx(309)} y={fy(894)} raio={700} forca={0.5} />
      <div style={{ position: 'absolute', left: 140, top: 640, width: 800, opacity: m, transform: `scale(${0.9 + 0.1 * m})`, filter: `blur(${(1 - m) * 12}px) drop-shadow(0 20px 50px rgba(0,0,0,0.5))` }}>
        <Img src={staticFile('img/mundos/logo.png')} style={{ width: 800 }} />
      </div>
      <div style={{ position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: '#fff', opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>fuseaprova.com.br</div>
      <Grao forca={0.12} />
    </AbsoluteFill>
  );
};

export const V83 = {
  cenas: { gancho: Gancho, meio: Meio, app: App, oferta: Oferta, fecho: Fecho, marca: Marca },
  transicoes: [luzQuente()],
};
