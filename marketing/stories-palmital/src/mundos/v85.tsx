// v85 "Comece antes" — identidade da marca (petróleo + brasa, manchete com tarja) com elementos novos: calendário de
// virar folhas até o 27, materiais soltos que se alinham com check, leque de 20 cartas de questões, moeda do preço
// e relógio que bate os segundos. Transição: cortina diagonal laranja + petróleo.
import React from 'react';
import { Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { quando } from './kit';
import { AMB, AvisoMarca, BotaoSite, Celular, cortina, Etiqueta, FundoMarca, M, Nome3D, Obj, Titulo } from './marca';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Calendário de mesa de virar folhas: passa de `de` até 27 e circula. */
const Folhinha: React.FC<{ em: number; circula: number }> = ({ em, circula }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 14, stiffness: 110 } });
  const DIAS = [19, 20, 21, 22, 23, 24, 25, 26, 27];
  const passo = 4; // quadros por folha
  const ini = em + 10;
  const idx = Math.max(0, Math.min(DIAS.length - 1, Math.floor((frame - ini) / passo)));
  const fase = frame < ini ? 0 : Math.min(1, ((frame - ini) % passo) / passo);
  const virando = idx < DIAS.length - 1 && frame >= ini;
  const circ = interpolate(frame, [circula, circula + 16], [0, 1], CLAMP);
  const L = 600;
  const folha = (dia: number, extra?: React.CSSProperties) => (
    <div style={{ position: 'absolute', left: 0, top: 0, width: L, height: 470, borderRadius: '0 0 46px 46px', background: 'linear-gradient(180deg, #ffffff, #F3EFE6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 320, color: dia === 27 ? M.laranja : M.petroleo, lineHeight: 1, backfaceVisibility: 'hidden', ...extra }}>
      {dia}
    </div>
  );
  return (
    <div style={{ position: 'absolute', left: 540 - L / 2, top: 820, width: L, height: 640, transform: `translateY(${(1 - m) * 900}px) rotate(${(1 - m) * 10 - 3 + Math.sin(frame / 40) * 1.5}deg)` }}>
      <div style={{ position: 'absolute', left: 30, right: 30, bottom: -30, height: 60, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', filter: 'blur(24px)' }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: L, height: 170, borderRadius: '46px 46px 0 0', background: `linear-gradient(180deg, ${M.turquesa}, ${M.petroleo})`, boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 84, color: '#fff', letterSpacing: '0.06em' }}>DEZEMBRO</div>
      {[150, 450].map((x) => (
        <div key={x} style={{ position: 'absolute', left: x - 26, top: -40, width: 52, height: 100, borderRadius: 26, background: `linear-gradient(90deg, ${M.laranja}, ${M.laranjaVivo}, ${M.laranja})`, boxShadow: '0 6px 0 #A8380B' }} />
      ))}
      <div style={{ position: 'absolute', left: 0, top: 170, width: L, height: 470, perspective: 1600 }}>
        {folha(DIAS[Math.min(idx + (virando ? 1 : 0), DIAS.length - 1)])}
        {virando ? folha(DIAS[idx], { transformOrigin: 'top', transform: `rotateX(${fase * 100}deg)`, filter: `brightness(${1 - fase * 0.35})` }) : null}
        <svg width={L} height={470} style={{ position: 'absolute', inset: 0 }}>
          <ellipse cx={L / 2} cy={240} rx={230} ry={185} fill="none" stroke={M.laranjaVivo} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} transform={`rotate(-8 ${L / 2} 240)`} />
        </svg>
      </div>
    </div>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const insc = quando(a, 'inscricao');
  const quem = quando(a, 'quem');
  const sete = quando(a, 'sete');
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Atenção, / *Palmital!*" em={a.ini} sai={insc - 10} tamanho={124} />
      <Titulo texto="Inscrições / *até 27/12.*" em={insc} sai={quem - 10} />
      <Titulo texto="Quem começa antes / *sai na frente.*" em={quem} tamanho={98} />
      <Folhinha em={a.ini + 4} circula={sete} />
      <Obj nome="icone_relogio" x={830} y={1450} tamanho={200} em={quem} de="gira" />
      <Efeito nome="pop" em={sete} volume={0.45} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const SOLTOS = [[270, 880], [810, 960], [540, 1220], [260, 1500], [820, 1560]];
/** Materiais soltos (cinza, girando) que se alinham numa lista com check quando entra o caminho. */
const Arruma: React.FC<{ arruma: number; itens: { nome: Nome3D; t: string }[] }> = ({ arruma, itens }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {itens.map((it, i) => {
        const m = spring({ frame: frame - arruma - i * 4, fps, config: { damping: 14, stiffness: 110 } });
        const r = (k: string) => random(`${it.nome}${k}`);
        const solto = SOLTOS[i % SOLTOS.length]; // bagunça equilibrada no quadro (quincôncio), cada um à deriva
        const cx = solto[0] + Math.sin(frame / (30 + r('a') * 20) + i) * 40;
        const cy = solto[1] + Math.cos(frame / (34 + r('b') * 20) + i) * 40;
        const ox = 150;
        const oy = 760 + i * 190;
        const x = cx + (ox - cx) * m;
        const y = cy + (oy - cy) * m;
        const rot = (1 - m) * (frame * (r('r') > 0.5 ? 1.4 : -1.4) + r('z') * 360);
        const s = (1 - m) * (0.85 + r('s') * 0.4) + m * 0.75;
        const ok = spring({ frame: frame - arruma - 10 - i * 4, fps, config: { damping: 12, stiffness: 160 } });
        return (
          <React.Fragment key={it.nome}>
            <Img src={staticFile(`img/marca3d/${it.nome}.png`)} style={{ position: 'absolute', left: x - 90, top: y - 90, width: 180, height: 180, objectFit: 'contain', transform: `rotate(${rot}deg) scale(${s})`, filter: `grayscale(${1 - m}) brightness(${0.75 + 0.25 * m}) drop-shadow(0 14px 16px rgba(0,0,0,0.3))`, opacity: 0.6 + 0.4 * m }} />
            <div style={{ position: 'absolute', left: 250, top: oy - 46, height: 92, display: 'flex', alignItems: 'center', gap: 22, opacity: ok, transform: `translateX(${(1 - ok) * 80}px)` }}>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: '#fff', width: 560, whiteSpace: 'nowrap' }}>{it.t}</div>
              <Img src={staticFile('img/marca3d/icone_acerto.png')} style={{ width: 92, height: 92, objectFit: 'contain', transform: `scale(${ok}) rotate(${(1 - ok) * -40}deg)` }} />
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

const Meio: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const com = quando(a, 'com');
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Sozinho, / *cansa.*" em={a.ini} sai={com - 10} faixa="#5B6B78" tamanho={124} />
      <Titulo texto="Com caminho, / *fica leve.*" em={com} />
      <Arruma
        arruma={com + 4}
        itens={[
          { nome: 'icone_livro_portugues', t: 'Português' },
          { nome: 'icone_matematica', t: 'Matemática' },
          { nome: 'icone_conhecimentos_gerais', t: 'Conhecimentos gerais' },
          { nome: 'icone_especificos_cargo', t: 'Específicos do cargo' },
          { nome: 'icone_simulados', t: 'Simulados' },
        ]}
      />
      <Efeito nome="whoosh" em={com + 2} volume={0.45} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const App: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const revisa = quando(a, 'revisa');
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="Treine / *até a prova.*" em={a.ini} />
      <Celular modelo="cel-direita" x={330} y={1210} largura={430} em={a.ini - 8} de="esquerda" telas={[{ em: 0, src: 'telas/real-simulado.png', toque: [195, 600] }, { em: revisa, src: 'telas/real-revisao.png' }]} />
      <Obj nome="icone_simulados" x={800} y={870} tamanho={220} em={quando(a, 'simulados')} de="baixo" />
      <Obj nome="icone_revisao" x={800} y={1300} tamanho={220} em={revisa} de="gira" giro={(useCurrentFrame() - revisa) * 1.5} />
      <Etiqueta icone="icone_acerto" texto="Formato da prova" em={quando(a, 'formato')} x={600} y={1010} largura={400} />
      <Etiqueta icone="icone_acerto" texto="Revisão dos erros" em={quando(a, 'errou')} x={600} y={1440} largura={400} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Leque de cartas de questões distribuídas uma a uma, com o contador. */
const Leque: React.FC<{ em: number; ate: number; recolhe: number }> = ({ em, ate, recolhe }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const N = 20;
  const contagem = Math.round(interpolate(frame, [em, ate], [0, N], CLAMP));
  const r = interpolate(frame, [recolhe, recolhe + 12], [0, 1], CLAMP);
  return (
    <>
      {Array.from({ length: N }, (_, i) => {
        const t0 = em + ((ate - em) * i) / N;
        if (frame < t0) return null;
        const m = spring({ frame: frame - t0, fps, config: { damping: 15, stiffness: 170 } });
        const ang = (-60 + (120 * i) / (N - 1)) * m * (1 - r);
        return (
          <div key={i} style={{ position: 'absolute', left: 540 - 120, top: 860, width: 240, height: 330, transformOrigin: '50% 140%', transform: `translateY(${(1 - m) * 700 + r * 900}px) rotate(${ang}deg)`, borderRadius: 26, background: '#fff', boxShadow: '0 16px 30px rgba(0,0,0,0.3)', overflow: 'hidden', opacity: 1 - r }}>
            <div style={{ height: 70, background: i % 2 ? M.petroleo : M.turquesa, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Questão {i + 1}</div>
            {[0, 1, 2, 3].map((l) => (
              <div key={l} style={{ margin: '22px 22px 0', height: 22, borderRadius: 11, background: l === 2 ? 'rgba(255,106,31,0.35)' : '#ECE7DC', width: l === 1 ? 140 : 190 }} />
            ))}
          </div>
        );
      })}
      <div style={{ position: 'absolute', top: 1560, width: '100%', textAlign: 'center', opacity: 1 - r, fontFamily: fonte.display, fontWeight: 800, color: '#fff' }}>
        <span style={{ fontSize: 170, color: M.ouro, textShadow: '0 8px 0 rgba(0,0,0,0.15)' }}>{contagem}</span>
        <span style={{ fontSize: 64 }}> questões grátis</span>
      </div>
    </>
  );
};

/** Moeda dourada que gira e mostra o preço. */
const Moeda: React.FC<{ em: number }> = ({ em }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < em) return null;
  const m = spring({ frame: frame - em, fps, config: { damping: 12, stiffness: 70 } });
  const ang = (1 - m) * 720 + Math.sin(frame / 25) * 10;
  const D = 560;
  return (
    <div style={{ position: 'absolute', left: 540 - D / 2, top: 820, width: D, height: D, perspective: 1600, transform: `scale(${0.4 + 0.6 * Math.min(1, m * 1.4)})` }}>
      <div style={{ position: 'absolute', left: 60, right: 60, bottom: -50, height: 60, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', filter: 'blur(22px)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', transform: `rotateY(${ang}deg)`, background: 'radial-gradient(circle at 35% 30%, #FFF1B8 0%, #FFC233 35%, #D99A00 75%, #A86F00 100%)', boxShadow: 'inset 0 0 0 22px rgba(168,111,0,0.35), inset 0 0 0 30px rgba(255,241,184,0.5), 0 30px 60px rgba(0,0,0,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: '0.14em', color: '#8A5A00' }}>ACESSO COMPLETO</div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 150, lineHeight: 1, color: '#7A4A00', textShadow: '0 3px 0 rgba(255,241,184,0.7)' }}>R$ 197</div>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, color: '#8A5A00' }}>até 21/12</div>
      </div>
    </div>
  );
};

const Oferta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const faca = quando(a, 'faca');
  const ate = quando(a, 'ate');
  const preco = quando(a, 'cento');
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto="Experimente / *grátis.*" em={a.ini} sai={ate - 10} faixa={M.petroleo} />
      <Titulo texto="Depois, o curso / *completo.*" em={ate} faixa={M.petroleo} tamanho={104} />
      <Leque em={faca} ate={ate - 6} recolhe={ate - 4} />
      <Moeda em={ate + 6} />
      <Obj nome="elemento_faisca" x={290} y={870} tamanho={110} em={preco} />
      <Obj nome="elemento_faisca" x={790} y={1340} tamanho={90} em={preco + 4} />
      <Efeito nome="whoosh" em={ate + 6} volume={0.4} />
      <Efeito nome="ding" em={preco} volume={0.45} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const bate = frame % 30 < 4 ? Math.sin(((frame % 30) / 4) * Math.PI) * 6 : 0; // relógio bate a cada segundo
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Não deixe / *pra depois.*" em={a.ini} tamanho={118} />
      <Obj nome="icone_relogio" x={540} y={1060} tamanho={520} em={a.ini + 2} de="baixo" giro={bate} brilho="rgba(255,120,50,0.35)" />
      <BotaoSite em={quando(a, 'acesse')} y={1460} />
      {[0, 30, 60].map((d) => (
        <Efeito key={d} nome="pop" em={a.ini + 6 + d} volume={0.2} />
      ))}
      <AvisoMarca />
    </FundoMarca>
  );
};

export const V85 = {
  cenas: { gancho: Gancho, meio: Meio, app: App, oferta: Oferta, fecho: Fecho, marca: CenaMarcaSite },
  transicoes: [cortina()],
};
