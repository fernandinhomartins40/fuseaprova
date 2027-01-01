// Palmital 2027 · "Seis domingos": na família dos v83–v95 (selo, manchete com tarja, Capi, celular com telas reais, objetos
// 3D da marca), com mundo próprio: a Capi atravessa os seis domingos, em blocos de calendário, e chega ao dia da prova.
// Peças deste vídeo em public/img/domingos (Codex). Falas já gravadas em roteiros/fuse-janeiro.json (j02).
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { Numero4, Peca } from '../concursos/piloto';
import { fonte } from '../tema';
import { Bokeh, Explosao, Raios } from '../mundos/fimdeano';
import { chicote, luzQuente, quando } from '../mundos/kit';
import { AMB, type Ambiente, AvisoMarca, BotaoSite, Celular, Etiqueta, FundoMarca, M, Obj, Titulo } from '../mundos/marca';
import { Logo3D } from '../mundos/v86';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const desliza = Easing.bezier(0.45, 0, 0.15, 1);
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) => spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });

/* 1 · Seis domingos ------------------------------------------------------------------------------ */
const DIAS = [['10', 'JAN'], ['17', 'JAN'], ['24', 'JAN'], ['31', 'JAN'], ['07', 'FEV'], ['14', 'FEV'], ['21', 'FEV']];
const POS = DIAS.map((_, i) => ({ x: i === 6 ? 540 : i % 2 ? 745 : 335, y: -i * 470 - (i === 6 ? 130 : 0) }));
const LARG = 560;
/** Topo do bloco (onde a Capi pisa) e área da face, em frações da arte de 1200×1000; medidas na peça pronta. */
const TOPO = 0.415;

/** Dia e mês lado a lado, centrados na face da frente do bloco. */
const Data: React.FC<{ dia: string; mes: string; larg: number; final?: boolean }> = ({ dia, mes, larg, final }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: larg * 0.462, height: larg * 0.232, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: larg * 0.035, fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, color: final ? '#fff' : M.petroleo }}>
    <div style={{ fontSize: larg * 0.225, textShadow: final ? '0 5px 0 rgba(140,45,5,0.55)' : 'none', transform: 'translateY(4%)' }}>{dia}</div>
    <div style={{ fontSize: larg * 0.13, color: final ? '#FFE9C7' : M.laranja, transform: 'translateY(6%)' }}>{mes}</div>
  </div>
);

const Bloco: React.FC<{ i: number; pisada: number }> = ({ i, pisada }) => {
  const f = useCurrentFrame();
  const final = i === 6;
  const larg = final ? 800 : LARG;
  const alt = larg / 1.2;
  // o bloco cede quando a Capi pousa
  const t = f - pisada;
  const cede = t >= 0 ? Math.sin(Math.min(1, t / 14) * Math.PI) * 26 : 0;
  const aceso = t >= 0;
  return (
    <div style={{ position: 'absolute', left: POS[i].x - larg / 2, top: POS[i].y - alt * TOPO, width: larg, height: alt, transform: `translateY(${cede + Math.sin(f / 24 + i * 1.7) * 7}px) rotate(${Math.sin(f / 31 + i) * 1.1}deg)`, filter: `drop-shadow(0 46px 40px rgba(0,12,16,0.42)) brightness(${aceso ? 1 : 0.8})` }}>
      <Img src={staticFile(`img/domingos/${final ? 'plataforma_final' : 'plataforma'}.png`)} style={{ position: 'absolute', inset: 0, width: larg, height: alt, objectFit: 'contain' }} />
      <Data dia={DIAS[i][0]} mes={DIAS[i][1]} larg={larg} final={final} />
    </div>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const chega = quando(a, 'setimo') + 8;
  // a Capi já começa no 1º domingo; cinco pulos curtos e um salto longo até a prova
  const pisa = [-10, 8, 18, 28, 38, 48, chega];
  const voo = (i: number) => (i === 6 ? 15 : 8);
  let x = POS[0].x, y = POS[0].y, ar = 0, prox = 0;
  for (let i = 1; i < 7; i++) {
    if (f >= pisa[i] - voo(i)) {
      const p = interpolate(f, [pisa[i] - voo(i), pisa[i]], [0, 1], CLAMP);
      x = POS[i - 1].x + (POS[i].x - POS[i - 1].x) * p;
      y = POS[i - 1].y + (POS[i].y - POS[i - 1].y) * p - Math.sin(p * Math.PI) * (i === 6 ? 330 : 190);
      ar = p < 1 ? Math.sin(p * Math.PI) : 0;
      if (p >= 1) prox = i;
    }
  }
  const desde = f - pisa[prox];
  const amassa = ar > 0 ? -0.1 * ar : Math.sin(interpolate(desde, [0, 9], [0, 1], CLAMP) * Math.PI) * 0.15;
  const virada = interpolate(f, [chega - 18, chega + 4], [0, 1], { ...CLAMP, easing: desliza });
  const cam = interpolate(f, pisa.map((t) => t + 3), POS.map((p) => p.y), { ...CLAMP, easing: (t) => t }) ;
  const zoom = 1.06 - 0.06 * interpolate(f, [0, 20], [0, 1], CLAMP);
  const chegou = f >= chega;
  return (
    <FundoMarca a={AMB.noite}>
      {/* a noite vira manhã no salto final */}
      <AbsoluteFill style={{ opacity: virada, background: 'linear-gradient(180deg, #0B6A72 0%, #F08A45 62%, #FFD08A 100%)' }} />
      <Bokeh n={12} forca={0.7} />
      {chegou ? <Raios em={chega - 2} x={540} y={1180} tamanho={1700} cor="255,236,190" /> : null}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 1200px', transform: `scale(${zoom})` }}>
        <div style={{ position: 'absolute', left: 0, top: 1290 - cam, width: 1080, height: 0 }}>
          {POS.map((_, i) => 6 - i).map((i) => (Math.abs(POS[i].y - cam) < 1500 ? <Bloco key={i} i={i} pisada={pisa[i]} /> : null))}
          <div style={{ position: 'absolute', left: x - 210, top: y - 392, width: 420, height: 420, transformOrigin: '50% 96%', transform: `rotate(${ar * (prox % 2 ? -9 : 9)}deg) scale(${1 + amassa * 0.7}, ${1 - amassa})` }}>
            <Img src={staticFile(`img/marca3d/${chegou ? 'mascote_celebrando' : 'mascote_constancia'}.png`)} style={{ width: 420, height: 420, objectFit: 'contain', filter: 'drop-shadow(0 20px 22px rgba(0,0,0,0.35))' }} />
          </div>
        </div>
      </div>
      {/* escurece atrás da manchete: os blocos passam por baixo sem brigar com o texto */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: `linear-gradient(180deg, ${chegou ? 'rgba(4,66,73,0.96)' : 'rgba(9,32,50,0.97)'} 62%, transparent)` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: `linear-gradient(0deg, ${chegou ? 'rgba(120,52,10,0.85)' : 'rgba(6,20,32,0.92)'} 30%, transparent)` }} />
      <Titulo texto="Faltam / *seis domingos.*" em={-12} sai={chega - 14} tamanho={138} />
      <Titulo texto="No sétimo, / *é a prova.*" em={chega - 4} tamanho={138} />
      <Explosao em={chega} x={540} y={1180} n={34} raio={620} />
      {pisa.slice(1, 6).map((t) => <Efeito key={t} nome="pop" em={t} volume={0.32} />)}
      <Efeito nome="whoosh" em={chega - 15} volume={0.45} />
      <Efeito nome="ding" em={chega} volume={0.5} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/* 2 · A inscrição você já fez --------------------------------------------------------------------- */
const Inscrito: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const carimba = quando(a, 'fez') - 2;
  const troca = quando(a, 'agora') - 6;
  const m = mola(f, fps, a.ini - 10, { damping: 14, stiffness: 105 });
  const c = interpolate(f, [carimba - 6, carimba], [0, 1], { ...CLAMP, easing: (t) => t * t * t });
  const baque = f >= carimba ? Math.sin(Math.min(1, (f - carimba) / 9) * Math.PI) : 0;
  const s = interpolate(f, [troca, troca + 12], [0, 1], { ...CLAMP, easing: desliza });
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto="Inscrição: / *já fez.*" em={a.ini - 8} sai={troca} tamanho={130} claro />
      <Titulo texto="O que decide é / *o que você estuda.*" em={troca + 6} tamanho={106} claro />
      <div style={{ position: 'absolute', left: 540 - 400, top: 600, width: 800, height: 1040, perspective: 1800, opacity: 1 - Math.max(0, s * 2 - 1), transform: `translate(${-s * 1000}px, ${(1 - m) * 1300}px) rotate(${(1 - m) * 12 - s * 16}deg) scale(${1 - baque * 0.035})` }}>
        <Img src={staticFile('img/domingos/ficha.png')} style={{ width: 800, height: 1040, objectFit: 'contain', filter: 'drop-shadow(0 50px 50px rgba(120,50,10,0.28))', transform: `rotateY(${Math.sin(f / 26) * 5}deg)` }} />
        <Img src={staticFile('img/marca3d/icone_acerto.png')} style={{ position: 'absolute', left: 190, top: 380, width: 440, height: 440, objectFit: 'contain', opacity: c, transform: `scale(${2.6 - 1.6 * c}) rotate(${(1 - c) * 30 - 8}deg)`, filter: `blur(${(1 - c) * 10}px) drop-shadow(0 26px 26px rgba(0,60,66,0.35))` }} />
      </div>
      {f >= troca ? (
        <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - s) * 900}px)` }}>
          <Peca nome="livros" x={450} y={1190} largura={760} ry={Math.sin(f / 30) * 4} />
        </div>
      ) : null}
      <Obj nome="mascote_estudando" x={745} y={1390} tamanho={480} em={troca + 5} de="baixo" flutua={0.4} />
      {([['icone_livro_portugues', 860, 715, 'decide'], ['icone_matematica', 935, 890, 'voce'], ['icone_especificos_cargo', 895, 1050, 'estuda']] as const).map(([n, x, y, k]) => (
        <React.Fragment key={n}>
          <Obj nome={n} x={x} y={y} tamanho={172} em={quando(a, k, k === 'voce' ? 1 : 0) - 8} de="gira" />
          <Efeito nome="pop" em={quando(a, k, k === 'voce' ? 1 : 0) - 8} volume={0.3} />
        </React.Fragment>
      ))}
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      <Efeito nome="pop" em={carimba} volume={0.6} />
      <Efeito nome="whoosh" em={troca} volume={0.35} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/* 3 · Cada lição: 5 questões, 5 minutos ------------------------------------------------------------ */
const MOMENTOS: { k: string; n: number; img: string; texto: string; amb: Ambiente }[] = [
  { k: 'antes', n: 0, img: 'cafe', texto: 'antes do trabalho', amb: AMB.pessego },
  { k: 'almoco', n: 0, img: 'almoco', texto: 'no almoço', amb: AMB.agua },
  { k: 'antes', n: 1, img: 'noite', texto: 'antes de dormir', amb: AMB.noite },
];
const Licao: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = { lic: quando(a, 'licao'), cinco: quando(a, 'cinco'), min: quando(a, 'cinco', 1), cabe: quando(a, 'cabe') - 6 };
  const em = MOMENTOS.map((m, i) => (i === 0 ? t.cabe : quando(a, m.k, m.n) - 8));
  return (
    <FundoMarca a={AMB.turquesa}>
      {f < t.cabe + 12 ? (
        <>
          <div style={{ position: 'absolute', left: 40, top: 500, width: 1400, height: 1400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,214,150,0.42) 0%, transparent 60%)' }} />
          <Titulo texto="Uma lição / *por vez.*" em={a.ini - 8} tamanho={128} />
          <Celular modelo="cel-esquerda" x={735} y={1180} largura={500} em={a.ini - 10} de="direita" telas={[{ em: 0, src: 'telas/jan-inicio.png', toque: [195, 520] }, { em: t.lic, src: 'telas/jan-questao.png' }, { em: t.cinco + 22, src: 'telas/jan-acerto.png' }]} />
          <Etiqueta icone="icone_acerto" texto="5 questões" em={t.cinco - 5} x={60} y={960} largura={430} letra={48} de="esquerda" />
          <Etiqueta icone="icone_relogio" texto="Uns 5 minutos" em={t.min - 5} x={60} y={1120} largura={430} letra={44} de="esquerda" />
        </>
      ) : null}
      {MOMENTOS.map((m, i) => {
        if (f < em[i]) return null;
        const abre = interpolate(f, [em[i], em[i] + 11], [0, 1], { ...CLAMP, easing: Easing.bezier(0.2, 0.7, 0.1, 1) });
        const o = mola(f, fps, em[i] + 1, { damping: 12, stiffness: 130 });
        const claro = m.amb.claro;
        return (
          <AbsoluteFill key={m.img} style={{ clipPath: `circle(${abre * 1500}px at ${i % 2 ? 200 : 880}px 1500px)` }}>
            <FundoMarca a={m.amb}>
              <Titulo texto={`Cabe / *${m.texto}.*`} em={em[i] - 5} tamanho={i === 1 ? 126 : 108} claro={claro} />
              <div style={{ position: 'absolute', left: 540 - 430, top: 680, width: 860, height: 860, transform: `translateY(${(1 - o) * 260 + Math.sin(f / 24) * 10}px) scale(${0.72 + 0.28 * o + (f - em[i]) * 0.0009}) rotate(${(1 - o) * 10}deg)` }}>
                <div style={{ position: 'absolute', left: 130, right: 130, bottom: 20, height: 70, borderRadius: '50%', background: claro ? 'rgba(90,50,20,0.24)' : 'rgba(0,0,0,0.5)', filter: 'blur(26px)' }} />
                <Img src={staticFile(`img/domingos/${m.img}.png`)} style={{ position: 'absolute', inset: 0, width: 860, height: 860, objectFit: 'contain' }} />
              </div>
            </FundoMarca>
          </AbsoluteFill>
        );
      })}
      <Efeito nome="pop" em={t.cinco - 5} volume={0.35} />
      <Efeito nome="pop" em={t.min - 5} volume={0.35} />
      {em.map((e) => <Efeito key={e} nome="whoosh" em={e} volume={0.35} />)}
      <AvisoMarca claro={f >= em[0] && f < em[2]} />
    </FundoMarca>
  );
};

/* 4 · Oferta: o curso, o Pix em número 3D e a parcela na maquininha ----------------------------------- */
const ITENS = [['icone_livro_portugues', 200, 870, 'curso'], ['icone_simulados', 880, 900, 'preparatorio'], ['icone_especificos_cargo', 190, 1420, 'passar'], ['icone_medalha', 885, 1430, 'concurso']] as const;
const Oferta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pix = quando(a, 'sao') - 8;
  const cartao = quando(a, 'ou') - 4;
  const sem = quando(a, 'sem') - 6;
  const a1 = interpolate(f, [pix, pix + 11], [0, 1], { ...CLAMP, easing: desliza });
  const a2 = interpolate(f, [cartao, cartao + 11], [0, 1], { ...CLAMP, easing: desliza });
  const maq = mola(f, fps, cartao + 1, { damping: 15, stiffness: 120 });
  const sj = mola(f, fps, sem, { damping: 11, stiffness: 200 });
  return (
    <FundoMarca a={AMB.brasa}>
      <Bokeh n={10} forca={0.8} />
      <Titulo texto="Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital.*" em={a.ini - 8} tamanho={76} faixa={M.petroleo} />
      <Raios em={a.ini - 4} x={540} y={1130} tamanho={1500} cor="255,214,150" />
      <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={1130} tamanho={430} em={a.ini - 8} />
      {ITENS.map(([n, x, y, k], i) => (
        <div key={n} style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(f / (26 + i * 5)) * 14}px, ${Math.cos(f / (30 + i * 4)) * 14}px)` }}>
          <Obj nome={n} x={x} y={y} tamanho={230} em={quando(a, k) - 6} de="gira" />
        </div>
      ))}
      {ITENS.map(([n, , , k]) => <Efeito key={n} nome="pop" em={quando(a, k) - 6} volume={0.28} />)}
      {f >= pix ? (
        <AbsoluteFill style={{ clipPath: `inset(${(1 - a1) * 100}% 0 0 0)` }}>
          <FundoMarca a={AMB.petroleo}>
            <Titulo texto="Curso completo / *no Pix*" em={pix + 2} tamanho={122} />
            <Sequence from={pix} layout="none"><Numero4 texto="247" largura={7.6} troca={4} legenda="à vista" /></Sequence>
            <Obj nome="icone_pagamento_pix" x={850} y={1500} tamanho={270} em={pix + 14} de="gira" />
          </FundoMarca>
        </AbsoluteFill>
      ) : null}
      {f >= cartao ? (
        <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${(1 - a2) * 100}%)` }}>
          <FundoMarca a={AMB.agua}>
            <Titulo texto="Ou no cartão, / *em até 10x*" em={cartao + 2} tamanho={118} claro />
            <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - maq) * 1200}px) rotate(${(1 - maq) * 9 - 2}deg)` }}>
              <Peca nome="maquina" x={540} y={1170} largura={1040} ry={Math.sin(f / 30) * 4}>
                <div style={{ position: 'absolute', left: 368, top: 243, width: 389, height: 359, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, color: M.petroleo, background: 'linear-gradient(180deg, #FFFFFF, #EEF7F6)' }}>
                  <div style={{ fontSize: 64 }}>10x de</div>
                  <div style={{ fontSize: 110, color: M.laranja, marginTop: 4 }}><span style={{ fontSize: 48 }}>R$ </span>29,70</div>
                  <div style={{ marginTop: 14, padding: '8px 24px', borderRadius: 30, background: M.petroleo, color: '#fff', fontSize: 42, transform: `scale(${sj})` }}>sem juros</div>
                  <div style={{ marginTop: 12, fontSize: 32, color: '#5F7A7C' }}>total R$ 297</div>
                </div>
              </Peca>
            </div>
          </FundoMarca>
        </AbsoluteFill>
      ) : null}
      <Efeito nome="whoosh" em={pix} volume={0.35} />
      <Efeito nome="ding" em={pix + 10} volume={0.45} />
      <Efeito nome="whoosh" em={cartao} volume={0.35} />
      <Efeito nome="pop" em={sem} volume={0.4} />
      <AvisoMarca claro={f >= cartao + 6} />
    </FundoMarca>
  );
};

/* 5 · Fecho: a Capi no bloco do dia da prova ------------------------------------------------------------ */
const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, a.ini - 8, { damping: 13, stiffness: 110 });
  return (
    <FundoMarca a={AMB.petroleo}>
      <Bokeh n={10} forca={0.7} />
      <Raios em={a.ini - 6} x={540} y={980} tamanho={1500} cor="255,214,150" />
      <Titulo texto="Sua primeira lição: / *ainda hoje.*" em={a.ini - 8} tamanho={104} />
      <div style={{ position: 'absolute', left: 0, top: (1 - m) * 1100, width: 1080, height: 1920 }}>
        <Img src={staticFile('img/domingos/plataforma_final.png')} style={{ position: 'absolute', left: 540 - 300, top: 1010, width: 600, height: 500, objectFit: 'contain', filter: 'drop-shadow(0 40px 40px rgba(0,0,0,0.4))' }} />
        <div style={{ position: 'absolute', left: 540 - 300, top: 1010, width: 600, height: 500 }}><Data dia="21" mes="FEV" larg={600} final /></div>
        <Img src={staticFile('img/marca3d/mascote_incentivando.png')} style={{ position: 'absolute', left: 540 - 230, top: 1010 + 207 - 444 + Math.sin(f / 20) * 4, width: 460, height: 460, objectFit: 'contain', filter: 'drop-shadow(0 20px 22px rgba(0,0,0,0.35))' }} />
      </div>
      <BotaoSite em={quando(a, 'fuzi')} y={1560} />
      <Efeito nome="ding" em={a.ini} volume={0.35} />
      <Efeito nome="pop" em={quando(a, 'fuzi')} volume={0.4} />
      <AvisoMarca />
    </FundoMarca>
  );
};

export const DOMINGOS = { cenas: { domingos: Gancho, inscrito: Inscrito, licao: Licao, oferta: Oferta, fecho: Fecho, marca: CenaMarcaSite }, transicoes: [luzQuente(), chicote()] };
