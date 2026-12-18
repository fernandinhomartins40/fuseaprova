// v87–v89: anúncios para impulsionar (18/12/2026). Comerciais, com gancho, o app no centro e R$ 197 em até 6x sem juros,
// sem prazo. Identidade da marca (manchete com tarja, cores do app, celulares reais) com elementos novos em cada vídeo:
// v87 cartões do "estudo no escuro" carimbados com X, contador de questões e parcelas que acendem;
// v88 lista do que a vaga traz, barras de preparo, e o preço que se divide em 6;
// v89 relógio de 8 horas que vira 10 minutos, semana de estudo acendendo, lugares passando e trilha de parcelas.
import React from 'react';
import { Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { quando } from './kit';
import { AMB, cortina, Etiqueta, FundoMarca, M, Obj, Titulo } from './marca';
import { Aparelho, Logo3D, SiteNaTela } from './v86';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });
const ICONE = { src: 'img/app/icone.png', raio: 0.225 };

/* Comuns ------------------------------------------------------------------------------------------ */
/** Preço grande com mask reveal (sobe de trás de uma linha) e o "em até 6x sem juros" embaixo. */
const Preco: React.FC<{ em: number; y: number; parcela?: number }> = ({ em, y, parcela }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 14, stiffness: 110 });
  const p = parcela === undefined ? 0 : mola(f, fps, parcela, { damping: 14, stiffness: 140 });
  const brilho = interpolate(f, [em + 10, em + 40], [-30, 130], CLAMP);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ overflow: 'hidden', padding: '0 30px', position: 'relative' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 250, lineHeight: 1, color: '#fff', textShadow: `0 10px 0 ${M.laranja}, 0 30px 60px rgba(0,0,0,0.35)`, transform: `translateY(${(1 - m) * 260}px)`, filter: `blur(${(1 - m) * 10}px)` }}>
          <span style={{ fontSize: 110, verticalAlign: 'top', marginRight: 10 }}>R$</span>197
        </div>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${brilho}%`, width: 70, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)', transform: 'skewX(-20deg)' }} />
      </div>
      <div style={{ height: 8, width: 520 * m, borderRadius: 4, background: M.laranjaVivo, marginTop: 8 }} />
      {parcela !== undefined && f >= parcela - 1 ? (
        <div style={{ marginTop: 34, padding: '18px 44px', borderRadius: 30, background: M.laranjaVivo, boxShadow: '0 8px 0 #A8380B, 0 24px 50px rgba(0,0,0,0.3)', fontFamily: fonte.display, fontWeight: 800, fontSize: 66, color: '#fff', opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})` }}>em até 6x sem juros</div>
      ) : null}
    </div>
  );
};

/** Fecho: ícone 3D, "Acesse" e o site digitado no tempo da voz. */
const FechoSite: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Comece *agora*" em={a.ini - 6} tamanho={124} />
      <Logo3D {...ICONE} x={540} y={980} tamanho={380} em={a.ini} />
      <SiteNaTela em={quando(a, 'fuzi') - 2} ate={a.fim - 8} y={1340} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1560, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: 'rgba(255,255,255,0.92)' }}>R$ 197 em até 6x sem juros</div>
      <Efeito nome="whoosh" em={a.ini} volume={0.4} />
      <Efeito nome="ding" em={a.fim - 6} volume={0.35} />
    </FundoMarca>
  );
};

/* v87: Pare de estudar no escuro -------------------------------------------------------------------- */
const Gancho87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const para = quando(a, 'para');
  const glitch = f >= para && f < para + 8 ? (random(`g${f}`) - 0.5) * 30 : 0;
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Concurso da / *Prefeitura de Palmital?*" em={a.ini - 8} sai={para - 8} tamanho={96} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${glitch}px)` }}>
        <Titulo texto="*PARA TUDO.*" em={para} tamanho={170} y={420} />
      </div>
      <Logo3D {...ICONE} x={540} y={1250} tamanho={300} em={para + 6} />
      <Efeito nome="whoosh" em={a.ini} volume={0.35} />
      <Efeito nome="pop" em={para} volume={0.5} />
    </FundoMarca>
  );
};

const CARTOES = [
  { t: 'PDF solto', k: 'pdf', x: 300, y: 860, r: -9 },
  { t: 'Vídeo aleatório', k: 'video', x: 760, y: 1110, r: 7 },
  { t: 'Apostila de outro concurso', k: 'apostila', x: 430, y: 1400, r: -4 },
];
/** Cartões do estudo sem rumo: entram tortos e cada um leva um X vermelho no tempo da voz; depois caem. */
const Erro87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const perder = quando(a, 'perder');
  const cai = mola(f, fps, a.fim - 14, { damping: 20, stiffness: 90 });
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Isso é perder / *tempo e dinheiro*" em={perder} tamanho={100} />
      {CARTOES.map((c, i) => {
        const em = quando(a, c.k);
        if (f < em - 1) return null;
        const m = mola(f, fps, em, { damping: 12, stiffness: 140 });
        const x = mola(f, fps, em + 12, { damping: 9, stiffness: 200 });
        return (
          <div key={c.k} style={{ position: 'absolute', left: c.x - 280, top: c.y - 100, width: 560, height: 200, borderRadius: 30, background: '#F4F1EA', boxShadow: '0 30px 60px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 30, boxSizing: 'border-box', fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: '#5B6470', opacity: Math.min(1, m * 2) * (1 - cai), transform: `translateY(${(1 - m) * -500 + cai * 900}px) rotate(${c.r + (1 - m) * 30 + cai * (i % 2 ? 30 : -30)}deg)` }}>
            {c.t}
            <svg width="560" height="200" viewBox="0 0 560 200" style={{ position: 'absolute', inset: 0, transform: `scale(${1.6 - 0.6 * x})`, opacity: x }}>
              <path d="M150 30 L410 170 M410 30 L150 170" stroke="#E5383B" strokeWidth="26" strokeLinecap="round" />
            </svg>
          </div>
        );
      })}
      {CARTOES.map((c) => <Efeito key={c.k} nome="pop" em={quando(a, c.k) + 12} volume={0.4} />)}
      <Efeito nome="whoosh" em={a.fim - 14} volume={0.35} />
    </FundoMarca>
  );
};

/** Contador grande que sobe até o valor no tempo da voz. */
const Contador: React.FC<{ em: number; ate: number; valor: number; sufixo: string; x: number; y: number }> = ({ em, ate, valor, sufixo, x, y }) => {
  const f = useCurrentFrame();
  if (f < em - 1) return null;
  const n = Math.round(interpolate(f, [em, ate], [0, valor], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  return (
    <div style={{ position: 'absolute', left: x, top: y, fontFamily: fonte.display, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
      <div style={{ fontSize: 120, color: M.ouro, textShadow: '0 6px 0 rgba(0,0,0,0.2)' }}>+{n.toLocaleString('pt-BR')}</div>
      <div style={{ fontSize: 42, marginTop: 8 }}>{sufixo}</div>
    </div>
  );
};

const App87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const dez = quando(a, 'dez');
  const sim = quando(a, 'simulados');
  const rev = quando(a, 'revisao');
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="Só o que *cai na prova*" em={a.ini - 6} tamanho={108} />
      <Aparelho
        tipo="iphone"
        x={330}
        y={1240}
        largura={480}
        em={a.ini - 6}
        de="esquerda"
        telas={[
          { em: 0, src: 'telas/real-inicio.png' },
          { em: dez, src: 'telas/real-acerto.png' },
          { em: sim, src: 'telas/real-simulado.png' },
          { em: rev, src: 'telas/real-revisao.png' },
        ]}
      />
      <Contador em={dez} ate={dez + 30} valor={10000} sufixo="questões da FAU" x={610} y={820} />
      <Etiqueta icone="icone_simulados" texto="Simulados iguais à prova" letra={34} em={sim} x={600} y={1130} largura={450} />
      <Etiqueta icone="icone_revisao" texto="Revisão do que errou" letra={34} em={rev} x={600} y={1290} largura={450} />
      <Efeito nome="whoosh" em={a.ini} volume={0.35} />
      <Efeito nome="ding" em={dez + 30} volume={0.35} />
      <Efeito nome="pop" em={sim} volume={0.3} />
      <Efeito nome="pop" em={rev} volume={0.3} />
    </FundoMarca>
  );
};

/** Seis parcelas que acendem uma a uma, com "sem juros". */
const Parcelas: React.FC<{ em: number; y: number }> = ({ em, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', gap: 18 }}>
      {Array.from({ length: 6 }, (_, i) => {
        const m = mola(f, fps, em + i * 4, { damping: 11, stiffness: 180 });
        return (
          <div key={i} style={{ width: 128, height: 128, borderRadius: 32, background: m > 0.5 ? M.laranjaVivo : 'rgba(255,255,255,0.15)', boxShadow: m > 0.5 ? '0 7px 0 #A8380B' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: '#fff', transform: `scale(${0.6 + 0.4 * m})`, opacity: Math.min(1, m * 2) }}>{i + 1}x</div>
        );
      })}
    </div>
  );
};

const Oferta87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const cento = quando(a, 'cento');
  const seis = quando(a, 'seis');
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto="Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital*" em={a.ini - 6} tamanho={72} faixa={M.petroleo} />
      <Preco em={cento} y={800} />
      <Parcelas em={seis} y={1180} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1360, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#fff', opacity: interpolate(useCurrentFrame(), [quando(a, 'juros'), quando(a, 'juros') + 8], [0, 1], CLAMP) }}>sem juros no cartão</div>
      <Efeito nome="whoosh" em={cento} volume={0.4} />
      <Efeito nome="ding" em={seis + 20} volume={0.4} />
    </FundoMarca>
  );
};

/* v88: Quanto vale uma vaga -------------------------------------------------------------------------- */
const VALE = [
  { k: 'estabilidade', t: 'Estabilidade' },
  { k: 'salario', t: 'Salário em dia' },
  { k: 'palmital', t: 'Aqui em Palmital' },
];
const Gancho88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Quanto vale / *uma vaga?*" em={a.ini - 8} tamanho={130} />
      {VALE.map((v, i) => {
        const em = quando(a, v.k);
        if (f < em - 1) return null;
        const m = mola(f, fps, em, { damping: 13, stiffness: 150 });
        return (
          <div key={v.k} style={{ position: 'absolute', left: 120, right: 120, top: 820 + i * 220, height: 180, borderRadius: 40, background: 'rgba(255,255,255,0.96)', boxShadow: '0 26px 50px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', opacity: Math.min(1, m * 2), transform: `translateX(${(1 - m) * (i % 2 ? 900 : -900)}px)` }}>
            <Img src={staticFile('img/marca3d/icone_acerto.png')} style={{ width: 110, height: 110, objectFit: 'contain' }} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: M.petroleo }}>{v.t}</div>
          </div>
        );
      })}
      <Obj nome="icone_localizacao" x={880} y={1700} tamanho={200} em={quando(a, 'palmital')} de="cima" />
      {VALE.map((v) => <Efeito key={v.k} nome="pop" em={quando(a, v.k)} volume={0.35} />)}
    </FundoMarca>
  );
};

/** Três barras: quem passa é quem se prepara melhor (a do preparado sobe mais e ganha medalha). */
const Vaga88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prepara = quando(a, 'prepara');
  const BAR = [
    { t: 'Sem estudar', h: 180, c: 'rgba(255,255,255,0.25)' },
    { t: 'Estudo solto', h: 330, c: 'rgba(255,255,255,0.4)' },
    { t: 'Preparado', h: 620, c: M.laranjaVivo },
  ];
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Uma vaga muda / *a vida de uma família*" em={a.ini - 6} sai={prepara - 10} tamanho={96} />
      <Titulo texto="Passa quem se / *prepara melhor*" em={prepara} tamanho={110} />
      {BAR.map((b, i) => {
        const m = mola(f, fps, quando(a, 'passa') + i * 6, { damping: 16, stiffness: 90 });
        return (
          <div key={b.t} style={{ position: 'absolute', left: 120 + i * 300, bottom: 260, width: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 240, height: b.h * m, borderRadius: '26px 26px 8px 8px', background: b.c, boxShadow: i === 2 ? '0 0 60px rgba(255,106,31,0.5)' : 'none' }} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: '#fff', textAlign: 'center' }}>{b.t}</div>
          </div>
        );
      })}
      <Obj nome="icone_medalha" x={780} y={930} tamanho={190} em={prepara + 4} de="zoom" brilho="rgba(255,194,51,0.4)" />
      <Efeito nome="whoosh" em={quando(a, 'passa')} volume={0.35} />
      <Efeito nome="ding" em={prepara + 4} volume={0.4} />
    </FundoMarca>
  );
};

const App88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const lic = quando(a, 'licoes');
  const que = quando(a, 'questoes');
  const sim = quando(a, 'simulados');
  const edi = quando(a, 'edital');
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="Cabe no / *seu celular*" em={a.ini - 6} tamanho={116} />
      <Aparelho
        tipo="android"
        x={750}
        y={1240}
        largura={480}
        em={a.ini - 6}
        de="direita"
        telas={[
          { em: 0, src: 'telas/real-trilha.png' },
          { em: que, src: 'telas/real-acerto.png' },
          { em: sim, src: 'telas/real-simulado.png' },
          { em: edi, src: 'telas/real-edital.png' },
        ]}
      />
      <Etiqueta icone="icone_relogio" texto="Lições curtas" letra={36} em={lic} x={30} y={860} largura={440} de="esquerda" />
      <Etiqueta icone="icone_acerto" texto="Questões da FAU explicadas" letra={32} em={que} x={30} y={1010} largura={440} de="esquerda" />
      <Etiqueta icone="icone_simulados" texto="Simulados" letra={36} em={sim} x={30} y={1160} largura={440} de="esquerda" />
      <Etiqueta icone="icone_especificos_cargo" texto="Edital do seu cargo" letra={34} em={edi} x={30} y={1310} largura={440} de="esquerda" />
      {[lic, que, sim, edi].map((t) => <Efeito key={t} nome="pop" em={t} volume={0.3} />)}
    </FundoMarca>
  );
};

/** O preço que se divide em seis blocos de R$ 32,83. */
const Divide: React.FC<{ em: number; y: number }> = ({ em, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 16, stiffness: 100 });
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const col = i % 3;
        const lin = Math.floor(i / 3);
        const x = 540 + (col - 1) * 320 * m;
        const yy = y + (lin - 0.5) * 200 * m;
        return (
          <div key={i} style={{ position: 'absolute', left: x - 145, top: yy - 80, width: 290, height: 160, borderRadius: 30, background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, m * 3), transform: `rotate(${(1 - m) * (i - 2.5) * 8}deg)` }}>
            <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, color: M.turquesa }}>{i + 1}ª parcela</div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 58, color: M.petroleo }}>R$ 32,83</div>
          </div>
        );
      })}
    </>
  );
};

const Oferta88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const cento = quando(a, 'cento');
  const trinta = quando(a, 'trinta');
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto="Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital*" em={a.ini - 6} tamanho={72} faixa={M.petroleo} />
      {f < trinta - 4 ? <Preco em={cento} y={820} parcela={quando(a, 'seis')} /> : null}
      <Divide em={trinta - 4} y={1150} />
      {f >= trinta + 20 ? <div style={{ position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: '#fff' }}>R$ 197 em até 6x sem juros</div> : null}
      <Efeito nome="whoosh" em={cento} volume={0.4} />
      <Efeito nome="whoosh" em={trinta - 4} volume={0.35} />
      <Efeito nome="ding" em={trinta + 20} volume={0.4} />
    </FundoMarca>
  );
};

/* v89: Dez minutos por dia --------------------------------------------------------------------------- */
/** Mostrador que corre de 8 horas e, quando é riscado, vira 10 minutos. */
const Relogio89: React.FC<{ em: number; risca: number; y: number }> = ({ em, risca, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 120 });
  const r = interpolate(f, [risca, risca + 10], [0, 1], CLAMP);
  const ang = (f - em) * 9;
  return (
    <div style={{ position: 'absolute', left: 540 - 260, top: y, width: 520, height: 520, opacity: Math.min(1, m * 2), transform: `scale(${0.6 + 0.4 * m})` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.95)', boxShadow: '0 30px 60px rgba(0,0,0,0.35), inset 0 0 0 18px rgba(0,84,93,0.12)' }} />
      <div style={{ position: 'absolute', left: 254, top: 80, width: 12, height: 190, borderRadius: 6, background: M.petroleo, transformOrigin: '50% 100%', transform: `rotate(${ang}deg)` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 96, color: r > 0.5 ? M.laranjaVivo : M.petroleo }}>{r > 0.5 ? '10 min' : '8 horas'}</div>
      {r > 0 && r < 1 ? <div style={{ position: 'absolute', left: 60, right: 60, top: 350, height: 16, borderRadius: 8, background: '#E5383B', transform: `scaleX(${r})`, transformOrigin: 'left' }} /> : null}
    </div>
  );
};

const Gancho89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const oito = quando(a, 'oito');
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Você *não* precisa / de 8 horas por dia" em={a.ini - 8} tamanho={96} />
      <Relogio89 em={oito - 6} risca={a.fim - 12} y={820} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: 'rgba(255,255,255,0.9)' }}>pra passar no concurso da Prefeitura de Palmital</div>
      <Efeito nome="pop" em={oito} volume={0.35} />
      <Efeito nome="whoosh" em={a.fim - 12} volume={0.4} />
    </FundoMarca>
  );
};

const DIAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
/** A semana de estudo acendendo dia a dia, como a ofensiva do app. */
const Certo89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const todo = quando(a, 'todo');
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Estude *certo* / um pouco todo dia" em={a.ini - 6} tamanho={104} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1000, display: 'flex', justifyContent: 'center', gap: 16 }}>
        {DIAS.map((d, i) => {
          const m = mola(f, fps, todo - 10 + i * 4, { damping: 11, stiffness: 180 });
          return (
            <div key={i} style={{ width: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 120, height: 120, borderRadius: 60, background: m > 0.5 ? M.laranjaVivo : 'rgba(255,255,255,0.15)', boxShadow: m > 0.5 ? '0 0 40px rgba(255,106,31,0.55)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, color: '#fff', transform: `scale(${0.7 + 0.3 * m})` }}>{m > 0.5 ? '✓' : ''}</div>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: '#fff' }}>{d}</div>
            </div>
          );
        })}
      </div>
      <Efeito nome="ding" em={todo + 20} volume={0.4} />
    </FundoMarca>
  );
};

const LUGARES = [
  { k: 'onibus', t: 'No ônibus' },
  { k: 'fila', t: 'Na fila' },
  { k: 'intervalo', t: 'No intervalo' },
];
const App89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const errou = quando(a, 'errou');
  const revisar = quando(a, 'revisar');
  const sim = quando(a, 'simulado');
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="O app monta / *a sua trilha*" em={a.ini - 6} tamanho={110} />
      <Aparelho
        tipo="iphone"
        x={330}
        y={1240}
        largura={480}
        em={a.ini - 6}
        de="baixo"
        telas={[
          { em: 0, src: 'telas/real-trilha.png' },
          { em: errou, src: 'telas/real-acerto.png' },
          { em: revisar, src: 'telas/real-revisao.png' },
          { em: sim, src: 'telas/real-simulado.png' },
        ]}
      />
      {LUGARES.map((l, i) => {
        const em = quando(a, l.k);
        if (f < em - 1 || f > errou) return null;
        const m = mola(f, fps, em, { damping: 14, stiffness: 140 });
        return (
          <div key={l.k} style={{ position: 'absolute', left: 610, top: 860 + i * 150, padding: '26px 36px', borderRadius: 30, background: 'rgba(255,255,255,0.96)', boxShadow: '0 20px 40px rgba(0,0,0,0.25)', fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: M.petroleo, opacity: Math.min(1, m * 2), transform: `translateX(${(1 - m) * 400}px)` }}>{l.t}</div>
        );
      })}
      <Etiqueta icone="icone_dica" texto="Explica na hora" letra={36} em={quando(a, 'explica')} x={600} y={900} largura={450} />
      <Etiqueta icone="icone_revisao" texto="Volta pra revisar" letra={36} em={revisar} x={600} y={1050} largura={450} />
      <Etiqueta icone="icone_simulados" texto="Simulado como a prova" letra={34} em={sim} x={600} y={1200} largura={450} />
      {LUGARES.map((l) => <Efeito key={l.k} nome="pop" em={quando(a, l.k)} volume={0.28} />)}
      <Efeito nome="pop" em={quando(a, 'explica')} volume={0.3} />
      <Efeito nome="pop" em={revisar} volume={0.3} />
      <Efeito nome="pop" em={sim} volume={0.3} />
    </FundoMarca>
  );
};

/** Trilha de seis parcelas: os nós acendem em sequência, como a trilha do app. */
const TrilhaParcelas: React.FC<{ em: number; y: number }> = ({ em, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pontos = Array.from({ length: 6 }, (_, i) => ({ x: 170 + i * 148, y: y + (i % 2 ? 90 : 0) }));
  const fio = interpolate(f, [em, em + 30], [0, 1], CLAMP);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <polyline points={pontos.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={10} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - fio} strokeLinecap="round" />
      </svg>
      {pontos.map((p, i) => {
        const m = mola(f, fps, em + i * 5, { damping: 11, stiffness: 180 });
        return (
          <div key={i} style={{ position: 'absolute', left: p.x - 62, top: p.y - 62, width: 124, height: 124, borderRadius: 62, background: m > 0.5 ? M.laranjaVivo : 'rgba(255,255,255,0.2)', boxShadow: m > 0.5 ? '0 7px 0 #A8380B' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: '#fff', transform: `scale(${0.6 + 0.4 * m})` }}>{i + 1}x</div>
        );
      })}
    </>
  );
};

const Oferta89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const cento = quando(a, 'cento');
  const seis = quando(a, 'seis');
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto="Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital*" em={a.ini - 6} tamanho={72} faixa={M.petroleo} />
      <Preco em={cento} y={790} />
      <TrilhaParcelas em={seis} y={1210} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#fff', opacity: interpolate(f, [seis + 20, seis + 30], [0, 1], CLAMP) }}>em até 6x sem juros</div>
      <Efeito nome="whoosh" em={cento} volume={0.4} />
      <Efeito nome="ding" em={seis + 30} volume={0.4} />
    </FundoMarca>
  );
};

export const V87 = { cenas: { gancho: Gancho87, erro: Erro87, app: App87, oferta: Oferta87, fecho: FechoSite, marca: CenaMarcaSite }, transicoes: [cortina()] };
export const V88 = { cenas: { gancho: Gancho88, vaga: Vaga88, app: App88, oferta: Oferta88, fecho: FechoSite, marca: CenaMarcaSite }, transicoes: [cortina()] };
export const V89 = { cenas: { gancho: Gancho89, certo: Certo89, app: App89, oferta: Oferta89, fecho: FechoSite, marca: CenaMarcaSite }, transicoes: [cortina()] };
