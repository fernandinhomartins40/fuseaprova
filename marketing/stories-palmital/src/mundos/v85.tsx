// v85 "Comece antes" — identidade da marca (petróleo + brasa, manchete com tarja) com elementos novos: calendário de
// virar folhas até o 27, materiais soltos que se alinham com check, leque de 20 cartas de questões, moeda do preço
// e relógio que bate os segundos. Transição: cortina diagonal laranja + petróleo.
import React from 'react';
import { Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { quando } from './kit';
import { AMB, AvisoMarca, BotaoSite, Celular, cortina, Etiqueta, FundoMarca, M, Nome3D, Obj, Titulo } from './marca';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const SEMANA: Record<number, string> = { 19: 'sábado', 20: 'domingo', 21: 'segunda', 22: 'terça', 23: 'quarta', 24: 'quinta', 25: 'sexta', 26: 'sábado', 27: 'domingo' };
const DIAS = [19, 20, 21, 22, 23, 24, 25, 26, 27];
const CW = 620; // largura da folha
const CH = 500; // altura da folha
const ANEIS = Array.from({ length: 12 }, (_, i) => 52 + i * ((CW - 104) / 11));

/** Uma folha do calendário: papel, furos, faixa do mês, número grande e dia da semana. */
const Pagina: React.FC<{ dia: number }> = ({ dia }) => (
  <div style={{ position: 'absolute', inset: 0, borderRadius: '6px 6px 22px 22px', overflow: 'hidden', background: 'linear-gradient(180deg, #FFFFFF 0%, #FBF8F1 55%, #EFE8DA 100%)', boxShadow: 'inset 0 -6px 14px rgba(120,90,50,0.12)' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, rgba(120,90,50,0.025) 0 2px, transparent 2px 5px)' }} />
    {ANEIS.map((x) => <div key={x} style={{ position: 'absolute', left: x - 9, top: 10, width: 18, height: 18, borderRadius: 9, background: 'radial-gradient(circle at 50% 35%, #1d2a2c, #3d4a4c)' }} />)}
    <div style={{ position: 'absolute', left: 26, right: 26, top: 42, height: 86, borderRadius: 16, background: `linear-gradient(180deg, ${M.laranjaVivo}, ${M.laranja})`, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.35), 0 4px 0 #A8380B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: '#fff', letterSpacing: '0.12em' }}>DEZEMBRO 2026</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 300, lineHeight: 1, color: dia === 27 ? M.laranja : M.petroleo, textShadow: '0 4px 0 rgba(0,0,0,0.06)' }}>{dia}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: M.turquesa, letterSpacing: '0.2em', textTransform: 'uppercase' }}>{SEMANA[dia]}</div>
  </div>
);

/** Quantas folhas já viraram (contínuo): acelera de 19 a 26 e a última vira devagar, pousando no 27 em `pousa`. */
const virou = (f: number, ini: number, pousa: number) => {
  const ultima = pousa - 22;
  if (f <= ini) return 0;
  if (f < ultima) return (DIAS.length - 2) * Math.pow((f - ini) / (ultima - ini), 1.8);
  return DIAS.length - 2 + interpolate(f, [ultima, pousa], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
};

/** Laço de marcador feito à mão em volta do número (duas voltas imperfeitas). */
const LACO = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = -0.35 + (i / 120) * (Math.PI * 2 + 0.75);
    const r = 1 + Math.sin(t * 3 + 0.6) * 0.035 + (t > Math.PI * 2 - 0.35 ? 0.07 : 0);
    pts.push(`${(CW / 2 + Math.cos(t) * 228 * r).toFixed(1)},${(330 + Math.sin(t) * 168 * r).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
})();

/** Calendário de mesa realista: capa dura petróleo, espiral cromada, folhas que viram em 3D até o 27, laço e post-it. */
const Folhinha: React.FC<{ em: number; pousa: number }> = ({ em, pousa }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 15, stiffness: 95 } });
  const ini = em + 26;
  const p = virou(frame, ini, pousa);
  const vel = virou(frame + 1, ini, pousa) - p;
  const idx = Math.min(Math.floor(p), DIAS.length - 1);
  const fase = p - idx;
  const virando = idx < DIAS.length - 1 && fase > 0;
  const ang = fase * 180;
  const pos = Math.max(0, frame - pousa);
  const assenta = frame >= pousa ? Math.sin(pos * 0.7) * Math.exp(-pos / 7) : 0;
  const bate = virando ? Math.sin(fase * Math.PI) : 0;
  const laco = interpolate(frame, [pousa + 4, pousa + 24], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const nota = spring({ frame: frame - pousa - 20, fps, config: { damping: 11, stiffness: 120 } });
  const dolly = interpolate(frame, [em, em + 240], [1.08, 1.16], CLAMP);
  return (
    <div style={{ position: 'absolute', left: 540 - CW / 2, top: 900, width: CW, height: CH + 120, perspective: 2200 }}>
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transformOrigin: '50% 100%', transform: `translateY(${(1 - m) * 1100}px) rotateX(${8 + (1 - m) * 35 - assenta * 3}deg) rotateY(${Math.sin(frame / 55) * 5}deg) rotateZ(${(1 - m) * -8 + assenta * 1.6}deg) scale(${dolly * (1 + assenta * 0.02)})` }}>
        <div style={{ position: 'absolute', left: -20, right: -20, bottom: -54, height: 70, borderRadius: '50%', background: 'rgba(0,20,24,0.5)', filter: 'blur(26px)' }} />
        {/* capa dura de trás (cavalete) */}
        <div style={{ position: 'absolute', left: -16, right: -16, top: 26, height: CH + 62, borderRadius: 30, background: `linear-gradient(160deg, ${M.turquesa} 0%, ${M.petroleo} 45%, #00363C 100%)`, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.22), inset 0 -10px 20px rgba(0,0,0,0.35), 0 24px 40px rgba(0,0,0,0.35)' }} />
        {/* espessura do bloco de folhas */}
        {[4, 3, 2, 1].map((k) => (
          <div key={k} style={{ position: 'absolute', left: 4 + k, right: 4 + k, top: 44 + k * 5, height: CH, borderRadius: '6px 6px 22px 22px', background: k % 2 ? '#E6DECD' : '#F4EEE2', boxShadow: '0 1px 0 rgba(0,0,0,0.08)' }} />
        ))}
        <div style={{ position: 'absolute', left: 0, top: 44, width: CW, height: CH, perspective: 1400 }}>
          <Pagina dia={DIAS[Math.min(idx + (virando ? 1 : 0), DIAS.length - 1)]} />
          {/* sombra da folha que levanta */}
          <div style={{ position: 'absolute', inset: 0, borderRadius: '6px 6px 22px 22px', background: `linear-gradient(180deg, rgba(0,40,45,${0.42 * bate}) 0%, rgba(0,40,45,${0.12 * bate}) 55%, transparent 90%)` }} />
          {virando ? (
            <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transformOrigin: '50% 0%', transform: `rotateX(${ang}deg)` }}>
              <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', filter: `brightness(${1 - Math.sin(Math.min(ang, 90) * Math.PI / 180) * 0.28}) blur(${Math.min(2.5, vel * 9).toFixed(2)}px)` }}>
                <Pagina dia={DIAS[idx]} />
              </div>
              <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)', opacity: interpolate(ang, [95, 125], [1, 0], CLAMP), borderRadius: '22px 22px 6px 6px', background: 'linear-gradient(0deg, #F2ECDF, #D9D0BD)' }} />
            </div>
          ) : null}
          <svg width={CW} height={CH} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <path d={LACO} fill="none" stroke={M.laranjaVivo} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - laco} opacity={0.93} transform={`rotate(-7 ${CW / 2} 330)`} />
            <path d={LACO} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - laco} opacity={0.35} transform={`rotate(-7 ${CW / 2} 326) translate(0 -5)`} />
          </svg>
        </div>
        {/* barra da capa + espiral cromada */}
        <div style={{ position: 'absolute', left: -16, right: -16, top: 6, height: 44, borderRadius: '22px 22px 8px 8px', background: `linear-gradient(180deg, ${M.turquesa}, ${M.petroleo} 70%, #00363C)`, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.3), 0 6px 10px rgba(0,0,0,0.25)' }} />
        {ANEIS.map((x) => (
          <div key={x} style={{ position: 'absolute', left: x - 9, top: -16, width: 18, height: 76, borderRadius: 9, background: 'linear-gradient(90deg, #5E686C 0%, #C9D1D4 30%, #FFFFFF 45%, #9AA4A8 70%, #4B5458 100%)', boxShadow: '0 3px 4px rgba(0,0,0,0.35)' }} />
        ))}
        {/* post-it */}
        {nota > 0.001 ? (
          <div style={{ position: 'absolute', left: CW - 210, top: 360, width: 250, height: 220, transform: `translate(${(1 - nota) * 260}px, ${(1 - nota) * -160}px) rotate(${8 + (1 - nota) * 30}deg) scale(${0.5 + 0.5 * nota})`, opacity: Math.min(1, nota * 2) }}>
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(170deg, #FFE07A, ${M.ouro} 70%, #F2B21E)`, borderRadius: '4px 4px 4px 28px', boxShadow: '0 18px 24px rgba(0,0,0,0.3), inset 0 -8px 12px rgba(160,100,0,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 58, lineHeight: 0.95, color: M.petroleo }}>Último<br />dia!</div>
            <div style={{ position: 'absolute', left: 70, top: -18, width: 110, height: 38, background: 'rgba(255,255,255,0.55)', transform: 'rotate(-4deg)', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }} />
          </div>
        ) : null}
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
      <Folhinha em={a.ini + 4} pousa={sete} />
      <Titulo texto="Atenção, / *Palmital!*" em={a.ini - 8} sai={insc - 4} tamanho={124} />
      <Titulo texto="Inscrições até 27/12 / pro concurso da / *Prefeitura de Palmital.*" tamanho={86} em={insc} sai={quem - 10} />
      <Titulo texto="Quem começa antes / *sai na frente.*" em={quem} tamanho={98} />
      <Obj nome="icone_relogio" x={175} y={1640} tamanho={170} em={quem} de="gira" />
      <Efeito nome="whoosh" em={sete - 22} volume={0.22} />
      <Efeito nome="pop" em={sete} volume={0.45} />
      <Efeito nome="pop" em={sete + 20} volume={0.3} />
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
      <Titulo texto="Estudar sozinho / pro concurso da / *Prefeitura de Palmital?*" em={a.ini} sai={com - 10} faixa="#5B6B78" tamanho={86} />
      <Titulo texto="O que cai no concurso da / *Prefeitura de Palmital.*" tamanho={86} em={com} />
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
      <Titulo texto="Treine pro concurso da / *Prefeitura de Palmital.*" tamanho={86} em={a.ini} />
      <Celular modelo="cel-direita" x={330} y={1210} largura={430} em={a.ini - 8} de="esquerda" telas={[{ em: 0, src: 'telas/real-simulado.png', toque: [195, 600] }, { em: revisa, src: 'telas/real-revisao.png' }]} />
      <Obj nome="icone_simulados" x={800} y={860} tamanho={200} em={quando(a, 'simulados')} de="baixo" />
      <Obj nome="icone_revisao" x={800} y={1380} tamanho={200} em={revisa} de="gira" giro={(useCurrentFrame() - revisa) * 1.5} />
      <Etiqueta icone="icone_acerto" texto="Formato da prova da banca FAU" letra={34} em={quando(a, 'formato')} x={590} y={990} largura={430} />
      <Etiqueta icone="icone_localizacao" texto="Do concurso da Prefeitura de Palmital" letra={34} em={quando(a, 'banca')} x={590} y={1125} largura={430} />
      <Etiqueta icone="icone_acerto" texto="Revisão dos erros" em={quando(a, 'errou')} letra={34} x={590} y={1510} largura={430} />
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
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: '0.08em', color: '#8A5A00' }}>CURSO PREPARATÓRIO</div>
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
      <Titulo texto="Curso pra você passar / no concurso da / *Prefeitura de Palmital.*" em={ate} faixa={M.petroleo} tamanho={86} />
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
      <Titulo texto="Estude pra passar / no concurso da / *Prefeitura de Palmital.*" em={a.ini} tamanho={86} />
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
