// v85 "Comece antes" — mundo URGÊNCIA: cinema escuro (carvão + vermelho-laranja), caixa alta em corte seco com
// separação RGB, transição de falha de sinal com clarão vermelho, câmera nervosa.
import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { Aviso, Clarao, EstiloFrase, Frase, Grao, Placa, Poeira, Sombra, Tela, Vidro, Vinheta, glitch, quando } from './kit';

const BRASA = '#FF4B1F';
const EST: EstiloFrase = { tamanho: 124, cor: '#FFFFFF', corD: BRASA, entrada: 'corte', caixa: 'alta', entrelinha: 0.95, sombra: '0 8px 30px rgba(0,0,0,0.6)' };
const fx = (x: number) => x * 1.25 - 100;
const fy = (y: number) => y * 1.25;

/** Tremida de câmera na mão (urgência). */
const useTremor = (forca = 1) => {
  const frame = useCurrentFrame();
  return { x: (Math.sin(frame * 0.9) + Math.sin(frame * 2.3) * 0.5) * 3 * forca, y: (Math.cos(frame * 1.1) + Math.sin(frame * 1.7) * 0.5) * 3 * forca };
};

/** Faixa de alerta com texto correndo. */
const Faixa: React.FC<{ em: number; y: number; texto: string }> = ({ em, y, texto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 20, stiffness: 160 } });
  const rep = Array.from({ length: 6 }, () => texto).join('   •   ');
  return (
    <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: 74, background: BRASA, transform: `scaleX(${m})`, transformOrigin: 'left', overflow: 'hidden', boxShadow: `0 0 40px ${BRASA}88` }}>
      <div style={{ whiteSpace: 'nowrap', fontFamily: fonte.display, fontWeight: 800, fontSize: 44, lineHeight: '78px', color: '#fff', transform: `translateX(${-((frame - em) * 5) % 900}px)`, letterSpacing: '0.04em' }}>{rep}</div>
    </div>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const t = useTremor(0.8);
  const insc = quando(a, 'inscricao');
  const quem = quando(a, 'quem');
  return (
    <AbsoluteFill>
      <Placa nome="c1-calendario" foco={[825, 954]} cam={[{ f: 0, s: 2.6, x: -390 + t.x, y: -120 + t.y, r: -3, blur: 14 }, { f: 14, blur: 0 }, { f: quem, s: 2.0, x: -390, y: -120, r: 0 }, { f: duracao, s: 1.75, x: -360, y: -100, r: 1.5 }]} />
      <Clarao x={540} y={1070} cor="255,60,30" raio={420} forca={0.35} />
      <Sombra de="topo" altura={900} cor="10,4,2" forca={0.9} />
      <Frase fala={a} x={70} y={190} estilo={EST} sai={insc - 12} linhas={[['Atenção,'], [{ t: 'Palmital!', d: true }]]} />
      <Frase fala={a} x={70} y={190} estilo={{ ...EST, tamanho: 112 }} sai={quem - 12} linhas={[[{ t: 'Inscrições', k: 'inscricao' }], ['até', { t: '27/12', k: 'vinte', d: true }]]} />
      <Frase fala={a} x={70} y={190} estilo={{ ...EST, tamanho: 104 }} linhas={[['Quem', 'começa'], [{ t: 'antes', d: true }], ['sai', 'na', 'frente.']]} />
      <Faixa em={insc} y={1680} texto="INSCRIÇÕES ATÉ 27/12" />
      <Vinheta forca={0.7} cor="8,2,0" />
      <Grao forca={0.2} />
      <Efeito nome="pop" em={insc} volume={0.4} />
      <Efeito nome="pop" em={quem} volume={0.4} />
      <Aviso />
    </AbsoluteFill>
  );
};

const Meio: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const com = quando(a, 'com');
  const quente = interpolate(frame, [com - 6, com + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill>
      <Placa nome="c2-encruzilhada" filtro={`saturate(${0.45 + quente * 0.75}) brightness(${0.85 + quente * 0.15})`} cam={[{ f: 0, s: 1.38, x: 250 }, { f: com - 6, s: 1.42, x: 230 }, { f: com + 14, s: 1.36, x: -250 }, { f: duracao, s: 1.3, x: -230 }]} />
      <Sombra de="topo" altura={820} cor="4,6,10" forca={0.8} />
      <Frase fala={a} x={70} y={200} estilo={{ ...EST, corD: '#8FC3E6' }} sai={com - 12} linhas={[['Sozinho,'], [{ t: 'cansa.', d: true }]]} />
      <Frase fala={a} x={70} y={200} estilo={EST} linhas={[['Com', 'caminho,'], ['fica', { t: 'leve.', d: true }]]} />
      <Vinheta forca={0.6} />
      <Grao forca={0.2} />
      <Efeito nome="whoosh" em={com - 6} volume={0.45} />
      <Aviso />
    </AbsoluteFill>
  );
};

const App: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const revisa = quando(a, 'revisa');
  return (
    <AbsoluteFill>
      <Placa nome="c3-celular-escuro" foco={[320, 770]} cam={[{ f: 0, s: 1.0, x: -60, r: -1 }, { f: duracao, s: 1.07, x: -60, r: 1 }]}>
        <Tela nome="c3-celular-escuro" acende={4} telas={[{ em: 0, src: 'telas/real-simulado.png', toque: [195, 600] }, { em: revisa, src: 'telas/real-revisao.png' }]} />
      </Placa>
      <Frase fala={a} x={610} y={620} largura={440} estilo={{ ...EST, tamanho: 76 }} sai={revisa - 12} linhas={[[{ t: 'Simulados', d: true }], ['no', 'formato'], ['da', 'prova.']]} />
      <Frase fala={a} x={610} y={620} largura={440} estilo={{ ...EST, tamanho: 76 }} linhas={[[{ t: 'Revisão', k: 'revisa', d: true }], ['do', 'que'], ['errou.']]} />
      <Frase fala={a} x={610} y={1060} largura={440} estilo={{ ...EST, tamanho: 50, cor: 'rgba(255,255,255,0.8)' }} linhas={[['até', 'o', 'dia'], ['da', { t: 'prova.', d: true }]]} />
      <Vinheta forca={0.5} />
      <Grao forca={0.2} />
      <Efeito nome="pop" em={revisa} volume={0.4} />
      <Aviso />
    </AbsoluteFill>
  );
};

const Oferta: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const faca = quando(a, 'faca');
  const ate = quando(a, 'ate');
  const preco = quando(a, 'cento');
  return (
    <AbsoluteFill>
      <Placa nome="c4-ampulheta" foco={[512, 853]} cam={[{ f: 0, s: 1.12, y: 120 }, { f: duracao, s: 1.3, y: 160 }]} />
      <Poeira n={36} semente="areia" cor="255,150,60" area={[340, 900, 400, 520]} tamanho={5} />
      <Sombra de="topo" altura={820} cor="6,3,2" forca={0.9} />
      <Frase fala={a} x={70} y={180} estilo={{ ...EST, tamanho: 64, cor: 'rgba(255,255,255,0.85)' }} sai={faca - 12} linhas={[['Quer', 'experimentar?']]} />
      <Frase fala={a} x={70} y={180} estilo={{ ...EST, tamanho: 132 }} sai={ate - 12} linhas={[[{ t: '20', k: 'vinte' }, 'questões'], [{ t: 'grátis.', d: true }]]} />
      <Frase fala={a} x={70} y={180} estilo={{ ...EST, tamanho: 76 }} linhas={[['Até', { t: '21/12', k: 'vinte', d: true }], ['acesso', 'completo:']]} />
      <Vidro em={preco - 4} x={110} y={1380} largura={860} pad="22px 40px 30px" tom="rgba(20,6,2,0.55)" borda="rgba(255,90,40,0.55)">
        <div style={{ position: 'relative', height: 240, textAlign: 'center' }}>
          <Frase fala={a} x={-40} y={0} largura={860} estilo={{ ...EST, tamanho: 200, alinha: 'center', entrada: 'corte' }} linhas={[[{ t: 'R$', em: preco - 1 }, { t: '197', d: true, em: preco }]]} />
        </div>
      </Vidro>
      <Vinheta forca={0.6} />
      <Grao forca={0.2} />
      <Efeito nome="pop" em={faca} volume={0.4} />
      <Efeito nome="ding" em={preco} volume={0.45} />
      <Aviso />
    </AbsoluteFill>
  );
};

const Fecho: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <AbsoluteFill>
      <Placa nome="c5-porta-luz" foco={[478, 683]} cam={[{ f: 0, s: 1.0 }, { f: duracao, s: 1.55 }]} />
      <Clarao x={fx(478)} y={fy(683)} raio={600} forca={0.55} />
      <Poeira n={40} semente="porta" cor="255,190,120" area={[250, 500, 600, 1000]} />
      <Sombra de="topo" altura={700} cor="4,2,0" forca={0.85} />
      <Frase fala={a} x={70} y={190} estilo={{ ...EST, tamanho: 136 }} linhas={[['Não', 'deixe'], [{ t: 'pra depois.', k: 'pra', d: true }]]} />
      <Vidro em={quando(a, 'acesse')} x={140} y={1580} largura={800} pad="26px 0" raio={14} tom={`${BRASA}dd`} borda="rgba(255,255,255,0.5)">
        <div style={{ textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#fff' }}>fuseaprova.com.br</div>
      </Vidro>
      <Grao forca={0.2} />
      <Aviso />
    </AbsoluteFill>
  );
};

const Marca: React.FC<PropsCena> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - 3, fps, config: { damping: 16, stiffness: 150 } });
  return (
    <AbsoluteFill>
      <Placa nome="c5-porta-luz" foco={[478, 683]} cam={[{ f: 0, s: 1.55 }, { f: duracao, s: 1.75 }]} filtro="brightness(0.3) blur(10px)" />
      <Clarao x={540} y={860} cor="255,90,40" raio={560} forca={0.4} />
      <div style={{ position: 'absolute', left: 140, top: 640, width: 800, opacity: m, transform: `scale(${1.15 - 0.15 * m})`, filter: `drop-shadow(0 0 40px rgba(255,90,40,0.45))` }}>
        <Img src={staticFile('img/mundos/logo.png')} style={{ width: 800 }} />
      </div>
      <div style={{ position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: '#fff', letterSpacing: '0.02em', opacity: interpolate(frame, [8, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>fuseaprova.com.br</div>
      <Grao forca={0.2} />
    </AbsoluteFill>
  );
};

export const V85 = {
  cenas: { gancho: Gancho, meio: Meio, app: App, oferta: Oferta, fecho: Fecho, marca: Marca },
  transicoes: [glitch()],
};
