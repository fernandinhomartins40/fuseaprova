// v87–v89: anúncios para impulsionar (R$ 197 em até 6x, sem prazo), no padrão dos v83–v85 aprovados: selo + manchete com
// tarja, celular realista recortado com as telas reais, Capi e objetos 3D oficiais, e um mundo próprio por vídeo.
// v87 "estudo no escuro": lanterna no escuro, telas soltas que levam o X 3D, a luz que acende no app e o letreiro de lâmpadas.
// v88 "quanto vale uma vaga": paleta clara, etiqueta de preço que balança, crachá de aprovado e carnê que se abre em 6.
// v89 "dez minutos": relógio que vira cronômetro de 10 min, ofensiva real do app e anel de cronômetro com as 6 parcelas.
import React from 'react';
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { chicote, glitch, luzQuente, quando } from './kit';
import { AMB, AvisoMarca, BotaoSite, Celular, Etiqueta, FundoMarca, M, type Nome3D, Obj, Titulo } from './marca';
import { Logo3D } from './v86';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });
const OFERTA = 'Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital.*';
type Fala = PropsCena['falas'][number];

/** Pílula com texto, que nasce de um ponto (legenda dos objetos em órbita). */
const Pilula: React.FC<{ em: number; texto: string; x: number; y: number; claro?: boolean }> = ({ em, texto, x, y, claro }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 13, stiffness: 160 });
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, 0) scale(${0.6 + 0.4 * m})`, opacity: Math.min(1, m * 2), padding: '14px 28px', borderRadius: 26, whiteSpace: 'nowrap', background: claro ? '#fff' : 'rgba(255,255,255,0.14)', border: claro ? 'none' : '1px solid rgba(255,255,255,0.35)', boxShadow: claro ? '0 14px 30px rgba(0,69,76,0.18)' : 'none', fontFamily: fonte.display, fontWeight: 800, fontSize: 38, color: claro ? M.petroleo : '#fff' }}>
      {texto}
    </div>
  );
};

/** Mask reveal: o conteúdo sobe de trás de uma linha. */
const Revela: React.FC<{ em: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ em, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 120 });
  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <div style={{ transform: `translateY(${(1 - m) * 110}%)`, filter: `blur(${(1 - m) * 8}px)` }}>{children}</div>
    </div>
  );
};

/* ================================================================================================
   v87 · Pare de estudar no escuro
   ================================================================================================ */
/** Escuro com um círculo de lanterna; em `acende` a luz toma o quadro. */
const Lanterna: React.FC<{ x: number; y: number; raio: number; acende: number }> = ({ x, y, raio, acende }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [acende, acende + 8], [1, 0], CLAMP);
  if (a <= 0) return null;
  return <AbsoluteFill style={{ opacity: a, background: `radial-gradient(circle at ${x}px ${y}px, rgba(2,10,14,0) 0, rgba(2,10,14,0) ${raio}px, rgba(2,10,14,0.93) ${raio + 160}px)` }} />;
};

const Gancho87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const para = quando(a, 'para');
  const sai = (t: number) => 1 - (1 - t) ** 3;
  const lx = interpolate(f, [a.ini, para - 4], [170, 560], { ...CLAMP, easing: sai }) + Math.sin(f / 9) * 18;
  const ly = interpolate(f, [a.ini, para - 4], [1580, 1180], { ...CLAMP, easing: sai });
  const flash = interpolate(f, [para, para + 2, para + 9], [0, 0.85, 0], CLAMP);
  const treme = f >= para && f < para + 10 ? (random(`t${f}`) - 0.5) * 34 : 0;
  return (
    <FundoMarca a={AMB.noite}>
      <Obj nome="mascote_explicando" x={560} y={1220} tamanho={640} em={a.ini} de="baixo" brilho="rgba(255,170,90,0.35)" />
      <Obj nome="elemento_faisca" x={860} y={900} tamanho={120} em={para + 2} />
      <Obj nome="elemento_faisca" x={220} y={1050} tamanho={90} em={para + 6} />
      <Lanterna x={lx} y={ly} raio={250} acende={para} />
      <Titulo texto="Vai fazer o concurso da / *Prefeitura de Palmital?*" tamanho={84} em={a.ini} sai={para - 8} />
      <AbsoluteFill style={{ transform: `translateX(${treme}px)` }}>
        <Titulo texto="Então / *para tudo.*" em={para} tamanho={150} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#FFE2C4', opacity: flash }} />
      <Efeito nome="whoosh" em={a.ini} volume={0.3} />
      <Efeito nome="pop" em={para} volume={0.55} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Tela solta flutuando no escuro, em perspectiva; leva o X 3D da marca, perde a cor e cai. */
const TelaSolta: React.FC<{ em: number; x: number; y: number; giro: number; icone: Nome3D; texto: string; cai: number }> = ({ em, x, y, giro, icone, texto, cai }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 13, stiffness: 110 });
  const x3 = mola(f, fps, em + 12, { damping: 9, stiffness: 220 });
  const c = mola(f, fps, cai, { damping: 20, stiffness: 70 });
  const boia = Math.sin((f + x) / 22) * 14;
  return (
    <div style={{ position: 'absolute', left: x - 230, top: y - 150, width: 460, height: 300, perspective: 1200, opacity: Math.min(1, m * 2) * (1 - c), transform: `translateY(${boia + c * 700}px) scale(${0.7 + 0.3 * m})`, filter: `blur(${(1 - m) * 10}px)` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 34, background: 'linear-gradient(160deg, #1E3A4A, #0F2230)', border: '2px solid rgba(255,255,255,0.12)', boxShadow: '0 40px 80px rgba(0,0,0,0.55)', transform: `rotateY(${giro * (1 - x3 * 0.4)}deg) rotateX(8deg) rotateZ(${giro / 5 + c * 25}deg)`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', boxSizing: 'border-box', filter: `grayscale(${x3})` }}>
        <Img src={staticFile(`img/marca3d/${icone}.png`)} style={{ width: 130, height: 130, objectFit: 'contain' }} />
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, lineHeight: 1.05, color: 'rgba(255,255,255,0.88)' }}>{texto}</div>
      </div>
      {f >= em + 10 ? (
        <Img src={staticFile('img/marca3d/icone_erro.png')} style={{ position: 'absolute', right: -40, top: -60, width: 190, height: 190, objectFit: 'contain', transform: `scale(${x3}) rotate(${(1 - x3) * -60}deg)`, filter: 'drop-shadow(0 16px 20px rgba(0,0,0,0.45))' }} />
      ) : null}
    </div>
  );
};

const Erro87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const perder = quando(a, 'perder');
  const telas = [
    { k: 'pdf', icone: 'icone_copiar' as Nome3D, texto: 'PDF solto', x: 330, y: 820, giro: 24 },
    { k: 'video', icone: 'icone_play' as Nome3D, texto: 'Vídeo aleatório', x: 740, y: 1110, giro: -22 },
    { k: 'apostila', icone: 'icone_livro_portugues' as Nome3D, texto: 'Apostila de outro concurso', x: 360, y: 1420, giro: 18 },
  ];
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Estudar / *no escuro:*" em={a.ini - 4} sai={perder - 10} tamanho={120} />
      <Titulo texto="é perder tempo / *e dinheiro.*" em={perder} tamanho={112} />
      {telas.map((t) => (
        <TelaSolta key={t.k} em={quando(a, t.k)} x={t.x} y={t.y} giro={t.giro} icone={t.icone} texto={t.texto} cai={perder + 6} />
      ))}
      <Obj nome="icone_relogio" x={360} y={1150} tamanho={300} em={perder + 10} de="cima" giro={-10} />
      <Obj nome="icone_pagamento_pix" x={730} y={1250} tamanho={280} em={perder + 16} de="cima" giro={12} />
      {telas.map((t) => <Efeito key={t.k} nome="pop" em={quando(a, t.k) + 12} volume={0.4} />)}
      <Efeito nome="whoosh" em={perder + 6} volume={0.4} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const App87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const t = { dez: quando(a, 'dez'), sim: quando(a, 'simulados'), rev: quando(a, 'revisao') };
  // a luz acende: um clarão sobe de trás do celular e o escuro sai
  const luz = interpolate(f, [a.ini - 10, a.ini + 14], [0, 1], CLAMP);
  const itens: { icone: Nome3D; texto: string; em: number }[] = [
    { icone: 'icone_especificos_cargo', texto: 'Só o que cai no seu cargo', em: quando(a, 'cai') },
    { icone: 'icone_acerto', texto: '+10 mil questões da FAU', em: t.dez },
    { icone: 'icone_simulados', texto: 'Simulados iguais à prova', em: t.sim },
    { icone: 'icone_revisao', texto: 'Revisão do que errou', em: t.rev },
  ];
  return (
    <FundoMarca a={AMB.turquesa}>
      <AbsoluteFill style={{ background: '#030d12', opacity: 1 - luz }} />
      <div style={{ position: 'absolute', left: 740 - 700, top: 1200 - 700, width: 1400, height: 1400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,214,150,0.55) 0%, transparent 60%)', opacity: luz * (0.7 + Math.sin(f / 20) * 0.1), transform: `scale(${0.4 + 0.6 * luz})` }} />
      <Titulo texto="Acende a luz: / *estuda pelo app.*" em={a.ini} tamanho={100} />
      <Celular
        modelo="cel-esquerda"
        x={740}
        y={1200}
        largura={480}
        em={a.ini - 6}
        acende={a.ini}
        de="direita"
        telas={[
          { em: 0, src: 'telas/real-inicio.png' },
          { em: t.dez, src: 'telas/real-acerto.png' },
          { em: t.sim, src: 'telas/real-simulado.png' },
          { em: t.rev, src: 'telas/real-revisao.png' },
        ]}
      />
      {itens.map((it, i) => (
        <Etiqueta key={it.texto} {...it} x={50} y={900 + i * 160} largura={440} letra={36} de="esquerda" />
      ))}
      <Efeito nome="ding" em={a.ini} volume={0.4} />
      {itens.map((it) => <Efeito key={it.texto} nome="pop" em={it.em} volume={0.3} />)}
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Letreiro de lâmpadas pendurado: a moldura corre, o preço acende com glow e as 6 lâmpadas das parcelas. */
const Letreiro: React.FC<{ em: number; preco: number; seis: number }> = ({ em, preco, seis }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 16, stiffness: 100 });
  const W = 860;
  const Hh = 560;
  const lamp: { x: number; y: number }[] = [];
  for (let i = 0; i < 12; i++) lamp.push({ x: 40 + (i * (W - 80)) / 11, y: 32 });
  for (let i = 1; i < 6; i++) lamp.push({ x: W - 32, y: 32 + (i * (Hh - 64)) / 6 });
  for (let i = 11; i >= 0; i--) lamp.push({ x: 40 + (i * (W - 80)) / 11, y: Hh - 32 });
  for (let i = 5; i > 0; i--) lamp.push({ x: 32, y: 32 + (i * (Hh - 64)) / 6 });
  const corre = Math.max(0, f - em) * 1.4;
  const brilho = interpolate(f, [preco, preco + 10], [0, 1], CLAMP);
  return (
    <div style={{ position: 'absolute', left: 540 - W / 2, top: 700, width: W, height: Hh, transform: `translateY(${(1 - m) * -900}px) rotate(${(1 - m) * 6 + Math.sin(f / 36) * 0.8}deg)`, transformOrigin: '50% -400px' }}>
      <div style={{ position: 'absolute', left: W * 0.2, top: -400, width: 6, height: 400, background: 'rgba(0,0,0,0.35)' }} />
      <div style={{ position: 'absolute', right: W * 0.2, top: -400, width: 6, height: 400, background: 'rgba(0,0,0,0.35)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 40, background: `linear-gradient(160deg, ${M.petroleo}, ${M.petroleoEsc})`, boxShadow: '0 50px 90px rgba(0,0,0,0.5), inset 0 0 0 10px rgba(255,255,255,0.06)' }} />
      {lamp.map((p, i) => {
        const on = (i + Math.floor(corre / 3)) % 3 === 0 || f >= preco + 20;
        return <div key={i} style={{ position: 'absolute', left: p.x - 11, top: p.y - 11, width: 22, height: 22, borderRadius: 11, background: on ? '#FFE7A8' : '#6B5B3A', boxShadow: on ? '0 0 18px 6px rgba(255,200,90,0.8)' : 'none' }} />;
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 230, lineHeight: 1, color: '#FFF4E0', opacity: brilho, textShadow: `0 0 ${40 * brilho}px rgba(255,190,90,0.9), 0 8px 0 ${M.laranja}`, transform: `scale(${0.85 + 0.15 * brilho})` }}>
        <span style={{ fontSize: 100, verticalAlign: 'top', marginRight: 8 }}>R$</span>197
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', gap: 22 }}>
        {Array.from({ length: 6 }, (_, i) => {
          const k = mola(f, fps, seis + i * 4, { damping: 11, stiffness: 200 });
          return (
            <div key={i} style={{ width: 96, height: 96, borderRadius: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: k > 0.5 ? M.petroleoEsc : 'rgba(255,255,255,0.35)', background: k > 0.5 ? '#FFD36B' : 'rgba(255,255,255,0.08)', boxShadow: k > 0.5 ? '0 0 30px 6px rgba(255,200,90,0.7)' : 'none', transform: `scale(${0.8 + 0.2 * k})` }}>{i + 1}x</div>
          );
        })}
      </div>
    </div>
  );
};

const Oferta87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const cento = quando(a, 'cento');
  const seis = quando(a, 'seis');
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto={OFERTA} tamanho={76} em={a.ini} faixa={M.petroleo} />
      <Letreiro em={a.ini + 4} preco={cento} seis={seis} />
      <Obj nome="icone_coroa_acesso" x={900} y={700} tamanho={190} em={cento} de="cima" giro={14} />
      <Revela em={quando(a, 'juros')} style={{ position: 'absolute', left: 0, right: 0, top: 1340, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 70, color: '#fff' }}>em até 6x sem juros</div>
      </Revela>
      <Revela em={quando(a, 'cartao')} style={{ position: 'absolute', left: 0, right: 0, top: 1440, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 44, color: 'rgba(255,255,255,0.85)' }}>no cartão · ou à vista no Pix</div>
      </Revela>
      <Efeito nome="whoosh" em={a.ini + 4} volume={0.35} />
      <Efeito nome="ding" em={cento} volume={0.45} />
      <Efeito nome="pop" em={seis} volume={0.35} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Fecho: ícone do app em 3D sob um feixe de luz e o botão do site. */
const Fecho87: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  return (
    <FundoMarca a={AMB.petroleo}>
      <div style={{ position: 'absolute', left: 540 - 380, top: 0, width: 760, height: 1500, background: 'linear-gradient(180deg, rgba(255,226,180,0.0), rgba(255,226,180,0.22) 60%, rgba(255,226,180,0))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', opacity: interpolate(f, [a.ini, a.ini + 12], [0, 1], CLAMP) }} />
      <Titulo texto="Estude com / *o Fuse Aprova.*" em={a.ini - 4} tamanho={110} />
      <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={1020} tamanho={400} em={a.ini} />
      <BotaoSite em={quando(a, 'fuzi')} y={1340} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: 'rgba(255,255,255,0.92)' }}>R$ 197 em até 6x sem juros</div>
      <Efeito nome="ding" em={a.ini + 6} volume={0.4} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/* ================================================================================================
   v88 · Quanto vale uma vaga (paleta clara)
   ================================================================================================ */
/** Etiqueta de preço pendurada e balançando; o "?" vira "Muda a sua vida". */
const EtiquetaPreco: React.FC<{ em: number; vira: number }> = ({ em, vira }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 9, stiffness: 90 });
  const v = mola(f, fps, vira, { damping: 13, stiffness: 90 });
  const balanco = Math.sin((f - em) / 11) * 9 * Math.exp(-Math.max(0, f - em) / 90) + (1 - m) * 40;
  return (
    <div style={{ position: 'absolute', left: 540 - 220, top: 520, width: 440, height: 640, transformOrigin: '50% 0', transform: `rotate(${balanco}deg) translateY(${(1 - m) * -700}px)` }}>
      <div style={{ position: 'absolute', left: 218, top: 0, width: 4, height: 150, background: M.petroleo, opacity: 0.6 }} />
      <div style={{ position: 'absolute', left: 0, top: 140, width: 440, height: 480, perspective: 1400 }}>
        <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${v * 180}deg)` }}>
          {[0, 1].map((lado) => (
            <div key={lado} style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: lado ? 'rotateY(180deg)' : undefined, clipPath: 'polygon(50% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)', borderRadius: 30, background: lado ? `linear-gradient(160deg, ${M.turquesa}, ${M.petroleo})` : `linear-gradient(160deg, #FF8A4C, ${M.laranja})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <div style={{ position: 'absolute', left: 190, top: 50, width: 60, height: 60, borderRadius: 30, background: '#FFF1E4' }} />
              {lado ? (
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 66, lineHeight: 1.05, color: '#fff', textAlign: 'center', marginTop: 90 }}>
                  Muda a
                  <br />
                  <span style={{ color: M.ouro }}>sua vida</span>
                </div>
              ) : (
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 260, lineHeight: 1, color: '#fff', marginTop: 90 }}>?</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Gancho88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const itens = [
    { k: 'estabilidade', nome: 'icone_cadeado' as Nome3D, t: 'Estabilidade', x: 210, y: 1360 },
    { k: 'salario', nome: 'icone_calendario' as Nome3D, t: 'Salário em dia', x: 540, y: 1500 },
    { k: 'palmital', nome: 'icone_localizacao' as Nome3D, t: 'Aqui em Palmital', x: 870, y: 1360 },
  ];
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto="Quanto vale / *uma vaga?*" em={a.ini} tamanho={130} claro />
      <EtiquetaPreco em={a.ini + 2} vira={quando(a, 'palmital') + 6} />
      {itens.map((it) => (
        <React.Fragment key={it.k}>
          <Obj nome={it.nome} x={it.x} y={it.y} tamanho={200} em={quando(a, it.k)} de="baixo" />
          <Pilula em={quando(a, it.k) + 3} texto={it.t} x={it.x} y={it.y + 115} claro />
        </React.Fragment>
      ))}
      {itens.map((it) => <Efeito key={it.k} nome="pop" em={quando(a, it.k)} volume={0.35} />)}
      <Efeito nome="whoosh" em={quando(a, 'palmital') + 6} volume={0.35} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Crachá de aprovado no cordão, com a Capi na foto. */
const Cracha: React.FC<{ em: number }> = ({ em }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 10, stiffness: 80 });
  const gira = (1 - m) * 70 + Math.sin(f / 26) * 6;
  return (
    <div style={{ position: 'absolute', left: 540 - 300, top: 560, width: 600, height: 1000, transform: `translateY(${(1 - m) * -1100}px)`, perspective: 1600 }}>
      <svg width={600} height={240} style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d="M 140 0 L 300 230 L 460 0" fill="none" stroke={M.turquesa} strokeWidth={26} strokeLinejoin="round" />
      </svg>
      <div style={{ position: 'absolute', left: 60, top: 220, width: 480, height: 680, borderRadius: 40, background: '#fff', boxShadow: '0 50px 90px rgba(0,69,76,0.3)', transform: `rotateY(${gira}deg)`, overflow: 'hidden' }}>
        <div style={{ height: 150, background: `linear-gradient(135deg, ${M.turquesa}, ${M.petroleo})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: '0.2em', color: '#fff' }}>APROVADO(A)</div>
        </div>
        <div style={{ margin: '40px auto 0', width: 260, height: 260, borderRadius: 130, background: 'linear-gradient(180deg, #FFE7D2, #FFC79E)', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <Img src={staticFile('img/marca3d/mascote_boas_vindas.png')} style={{ width: 300, height: 300, objectFit: 'contain', marginBottom: -40 }} />
        </div>
        <div style={{ textAlign: 'center', marginTop: 30, fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: M.petroleo, lineHeight: 1.1 }}>
          Concurso da
          <br />
          Prefeitura de Palmital
        </div>
        <div style={{ position: 'absolute', left: 40, right: 40, bottom: 40, height: 14, borderRadius: 7, background: `repeating-linear-gradient(90deg, ${M.petroleo} 0 8px, transparent 8px 14px)`, opacity: 0.35 }} />
      </div>
    </div>
  );
};

const Vaga88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const passa = quando(a, 'passa');
  const prepara = quando(a, 'prepara');
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto="Uma vaga muda a vida / *de uma família inteira.*" em={a.ini - 4} sai={passa - 10} tamanho={84} claro />
      <Titulo texto="Passa quem / *se prepara melhor.*" em={passa} tamanho={104} claro />
      <Cracha em={a.ini + 2} />
      <Obj nome="icone_medalha" x={820} y={860} tamanho={230} em={prepara} de="cima" brilho="rgba(255,194,51,0.5)" giro={12} />
      <Obj nome="elemento_confetes" x={540} y={1050} tamanho={900} em={prepara + 4} sombra={false} flutua={0.4} />
      <Efeito nome="whoosh" em={a.ini + 2} volume={0.35} />
      <Efeito nome="ding" em={prepara} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Celular de frente com os objetos 3D em órbita (parallax: cada um num ritmo). */
const App88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const t = { lic: quando(a, 'licoes'), que: quando(a, 'questoes'), sim: quando(a, 'simulados'), edi: quando(a, 'edital') };
  const orbita = [
    { em: t.lic, nome: 'icone_relogio' as Nome3D, texto: 'Lições curtas', x: 190, y: 860 },
    { em: t.que, nome: 'icone_acerto' as Nome3D, texto: 'Questões da FAU', x: 890, y: 940 },
    { em: t.sim, nome: 'icone_simulados' as Nome3D, texto: 'Simulados', x: 190, y: 1460 },
    { em: t.edi, nome: 'icone_especificos_cargo' as Nome3D, texto: 'Edital do cargo', x: 890, y: 1540 },
  ];
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto="Cabe no / *seu celular.*" em={a.ini} tamanho={116} claro />
      <Celular
        modelo="cel-frente"
        x={540}
        y={1250}
        largura={460}
        em={a.ini - 6}
        de="zoom"
        telas={[
          { em: 0, src: 'telas/real-trilha.png' },
          { em: t.que, src: 'telas/real-acerto.png' },
          { em: t.sim, src: 'telas/real-simulado.png' },
          { em: t.edi, src: 'telas/real-edital.png' },
        ]}
      />
      {orbita.map((o, i) => (
        <div key={o.texto} style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(f / (30 + i * 7)) * 14}px, ${Math.cos(f / (34 + i * 5)) * 16}px)` }}>
          <Obj nome={o.nome} x={o.x} y={o.y} tamanho={190} em={o.em} de="gira" />
          <Pilula em={o.em + 4} texto={o.texto} x={o.x} y={o.y + 100} claro />
        </div>
      ))}
      {orbita.map((o) => <Efeito key={o.texto} nome="pop" em={o.em} volume={0.3} />)}
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Carnê: o bloco de R$ 197 se abre em leque em 6 folhas de R$ 32,83. */
const Carne: React.FC<{ em: number; abre: number; destaca: number }> = ({ em, abre, destaca }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 100 });
  const ab = mola(f, fps, abre, { damping: 14, stiffness: 90 });
  const d = interpolate(f, [destaca, destaca + 10], [0, 1], CLAMP);
  return (
    <div style={{ position: 'absolute', left: 540, top: 1130, opacity: f < em ? 0 : 1, transform: `translateY(${(1 - m) * 900}px)` }}>
      {Array.from({ length: 6 }, (_, i) => {
        const ang = (i - 2.5) * 7 * ab;
        return (
          <div key={i} style={{ position: 'absolute', left: -200, top: -290, width: 400, height: 520, transformOrigin: '50% 160%', transform: `rotate(${ang}deg) translateY(${-i * 4 * (1 - ab)}px)`, borderRadius: 30, background: '#fff', boxShadow: '0 20px 40px rgba(120,50,10,0.22)', border: '3px solid #FFE2CC', overflow: 'hidden' }}>
            <div style={{ height: 90, background: i % 2 ? M.laranjaVivo : M.laranja, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: '0.08em', whiteSpace: 'nowrap', color: '#fff' }}>{ab > 0.3 ? `PARCELA ${i + 1}/6` : 'CURSO PREPARATÓRIO'}</div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, color: M.petroleo }}>
              {ab > 0.3 ? (
                <>
                  <div style={{ fontSize: 40, opacity: 0.6 }}>R$</div>
                  <div style={{ fontSize: 120, lineHeight: 1, color: d > 0.5 ? M.laranja : M.petroleo }}>32,83</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 60, opacity: 0.6 }}>R$</div>
                  <div style={{ fontSize: 200, lineHeight: 1 }}>197</div>
                </>
              )}
            </div>
            <div style={{ position: 'absolute', left: 30, right: 30, top: 470, borderTop: '4px dashed #FFD2B3' }} />
          </div>
        );
      })}
    </div>
  );
};

const Oferta88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const seis = quando(a, 'seis');
  const trinta = quando(a, 'trinta');
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={OFERTA} tamanho={76} em={a.ini} claro />
      <Carne em={quando(a, 'cento') - 6} abre={seis} destaca={trinta} />
      <Obj nome="mascote_incentivando" x={890} y={1560} tamanho={320} em={trinta} de="baixo" />
      <Revela em={trinta + 6} style={{ position: 'absolute', left: 60, right: 300, top: 1560, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: M.petroleo }}>6x sem juros</div>
      </Revela>
      <Efeito nome="whoosh" em={quando(a, 'cento') - 6} volume={0.35} />
      <Efeito nome="whoosh" em={seis} volume={0.35} />
      <Efeito nome="ding" em={trinta} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Fecho88: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto="A sua vaga / *começa aqui.*" em={a.ini - 4} tamanho={116} claro />
      <Obj nome="mascote_boas_vindas" x={540} y={1050} tamanho={600} em={a.ini} de="baixo" brilho="rgba(255,255,255,0.7)" />
      <BotaoSite em={quando(a, 'fuzi')} y={1400} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1570, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: M.petroleo }}>R$ 197 em até 6x sem juros</div>
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/* ================================================================================================
   v89 · Dez minutos por dia
   ================================================================================================ */
/** Relógio que gira rápido contando as horas; vira o cronômetro de 10 min que enche. */
const RelogioTimer: React.FC<{ em: number; vira: number; x: number; y: number; r: number }> = ({ em, vira, x, y, r }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 13, stiffness: 110 });
  const v = mola(f, fps, vira, { damping: 14, stiffness: 120 });
  const horas = Math.min(8, Math.max(1, Math.floor(interpolate(f, [em, vira - 6], [1, 8.99], CLAMP))));
  const ang = interpolate(f, [em, vira - 6], [0, 8 * 360], CLAMP);
  const enche = interpolate(f, [vira + 6, vira + 50], [0, 1], CLAMP);
  const C = 2 * Math.PI * (r - 26);
  return (
    <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, transform: `scale(${0.5 + 0.5 * m})`, opacity: Math.min(1, m * 2) }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#fff', boxShadow: '0 40px 80px rgba(0,69,76,0.25), inset 0 -14px 0 rgba(0,84,93,0.08)' }} />
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - v }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ position: 'absolute', left: r - 5, top: 26, width: 10, height: 36, borderRadius: 5, background: M.petroleo, opacity: 0.5, transformOrigin: `5px ${r - 26}px`, transform: `rotate(${i * 30}deg)` }} />
        ))}
        <div style={{ position: 'absolute', left: r - 7, top: r - r * 0.62, width: 14, height: r * 0.62, borderRadius: 7, background: M.petroleo, transformOrigin: '50% 100%', transform: `rotate(${ang}deg)` }} />
        <div style={{ position: 'absolute', left: r - 5, top: r - r * 0.42, width: 10, height: r * 0.42, borderRadius: 5, background: M.laranjaVivo, transformOrigin: '50% 100%', transform: `rotate(${ang / 12}deg)` }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: r * 1.25, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: r * 0.34, color: M.petroleo }}>{horas}h</div>
      </div>
      <svg width={r * 2} height={r * 2} style={{ position: 'absolute', inset: 0, opacity: v, transform: 'rotate(-90deg)' }}>
        <circle cx={r} cy={r} r={r - 26} fill="none" stroke="#E7F1F1" strokeWidth={34} />
        <circle cx={r} cy={r} r={r - 26} fill="none" stroke={M.laranjaVivo} strokeWidth={34} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - enche)} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: r - r * 0.36, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, color: M.laranja, opacity: v, transform: `scale(${0.7 + 0.3 * v})` }}>
        <div style={{ fontSize: r * 0.55 }}>10</div>
        <div style={{ fontSize: r * 0.16, color: M.petroleo }}>minutos</div>
      </div>
    </div>
  );
};

const Gancho89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const oito = quando(a, 'oito');
  const vira = quando(a, 'passar');
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="Você *não* precisa / de 8 horas por dia." em={a.ini} tamanho={96} claro />
      <RelogioTimer em={oito - 8} vira={vira} x={540} y={1150} r={330} />
      <Revela em={vira + 4} style={{ position: 'absolute', left: 80, right: 80, top: 1560, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1.15, color: M.petroleo }}>pra passar no concurso da Prefeitura de Palmital</div>
      </Revela>
      <Efeito nome="whoosh" em={oito - 8} volume={0.3} />
      <Efeito nome="ding" em={vira} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Certo89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const todo = quando(a, 'todo');
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="Estude certo: / *um pouco todo dia.*" em={a.ini - 4} tamanho={100} />
      <Celular modelo="cel-direita" x={380} y={1230} largura={470} em={a.ini - 6} de="esquerda" telas={[{ em: 0, src: 'telas/real-ofensiva.png' }]} />
      <Obj nome="mascote_constancia" x={820} y={1330} tamanho={420} em={quando(a, 'certo')} de="baixo" brilho="rgba(255,170,90,0.4)" />
      <Obj nome="elemento_faisca" x={900} y={1000} tamanho={110} em={todo} />
      <Efeito nome="whoosh" em={a.ini} volume={0.3} />
      <Efeito nome="ding" em={todo} volume={0.4} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Faixas de lugar à direita do celular (parallax): ônibus, fila, intervalo entram no tempo da voz. */
const Lugares: React.FC<{ fala: Fala; ate: number }> = ({ fala: a, ate }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lugares = [
    { k: 'onibus', t: 'No ônibus', nome: 'icone_localizacao' as Nome3D, cor: '#FFE7D6' },
    { k: 'fila', t: 'Na fila', nome: 'icone_relogio' as Nome3D, cor: '#DDF3F1' },
    { k: 'intervalo', t: 'No intervalo', nome: 'icone_xp' as Nome3D, cor: '#FFF3D1' },
  ];
  const sai = interpolate(f, [ate - 6, ate + 8], [0, 1], CLAMP);
  if (sai >= 1) return null;
  return (
    <>
      {lugares.map((l, i) => {
        const em = quando(a, l.k);
        if (f < em - 1) return null;
        const m = mola(f, fps, em, { damping: 16, stiffness: 120 });
        const deriva = (f - em) * 0.5;
        return (
          <div key={l.k} style={{ position: 'absolute', left: 560 - deriva, top: 860 + i * 230, width: 470, height: 190, borderRadius: 36, background: l.cor, boxShadow: '0 20px 40px rgba(0,69,76,0.15)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px', boxSizing: 'border-box', opacity: Math.min(1, m * 2) * (1 - sai), transform: `translateX(${(1 - m) * 600 + sai * 400}px)` }}>
            <Img src={staticFile(`img/marca3d/${l.nome}.png`)} style={{ width: 120, height: 120, objectFit: 'contain' }} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: M.petroleo }}>{l.t}</div>
          </div>
        );
      })}
    </>
  );
};

const App89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const t = { errou: quando(a, 'errou'), explica: quando(a, 'explica'), revisar: quando(a, 'revisar'), sim: quando(a, 'simulado') };
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="O app monta / *a sua trilha.*" em={a.ini - 4} sai={t.errou - 10} tamanho={108} claro />
      <Titulo texto="Errou? / *Ele explica na hora.*" em={t.errou} sai={t.sim - 10} tamanho={100} claro />
      <Titulo texto="E no simulado, / *o formato da prova.*" em={t.sim} tamanho={96} claro />
      <Lugares fala={a} ate={t.errou} />
      <Celular
        modelo="cel-esquerda"
        x={300}
        y={1250}
        largura={470}
        em={a.ini - 6}
        de="esquerda"
        telas={[
          { em: 0, src: 'telas/real-trilha.png' },
          { em: t.errou, src: 'telas/07-Erro.png' },
          { em: t.revisar, src: 'telas/real-revisao.png' },
          { em: t.sim, src: 'telas/real-simulado.png' },
        ]}
      />
      <Etiqueta icone="icone_dica" texto="Explica na hora" letra={38} em={t.explica} x={580} y={950} largura={450} claro />
      <Etiqueta icone="icone_revisao" texto="Volta pra revisar" letra={38} em={t.revisar} x={580} y={1110} largura={450} claro />
      <Etiqueta icone="icone_simulados" texto="Simulado como a prova" letra={34} em={t.sim} x={580} y={1270} largura={450} claro />
      {['onibus', 'fila', 'intervalo'].map((k) => <Efeito key={k} nome="pop" em={quando(a, k)} volume={0.3} />)}
      <Efeito nome="whoosh" em={t.errou} volume={0.35} />
      <Efeito nome="pop" em={t.explica} volume={0.3} />
      <Efeito nome="pop" em={t.revisar} volume={0.3} />
      <Efeito nome="pop" em={t.sim} volume={0.3} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Anel de cronômetro em 6 segmentos (as parcelas), com o preço no centro. */
const AnelParcelas: React.FC<{ em: number; preco: number; seis: number }> = ({ em, preco, seis }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 100 });
  const R = 340;
  const p = mola(f, fps, preco, { damping: 13, stiffness: 120 });
  const arco = (i: number) => {
    const a0 = (i / 6) * Math.PI * 2 - Math.PI / 2 + 0.07;
    const a1 = ((i + 1) / 6) * Math.PI * 2 - Math.PI / 2 - 0.07;
    return `M ${R + Math.cos(a0) * (R - 30)} ${R + Math.sin(a0) * (R - 30)} A ${R - 30} ${R - 30} 0 0 1 ${R + Math.cos(a1) * (R - 30)} ${R + Math.sin(a1) * (R - 30)}`;
  };
  return (
    <div style={{ position: 'absolute', left: 540 - R, top: 1130 - R, width: R * 2, height: R * 2, transform: `scale(${0.6 + 0.4 * m}) rotate(${(1 - m) * -90}deg)`, opacity: Math.min(1, m * 2) }}>
      <div style={{ position: 'absolute', inset: 50, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
      <svg width={R * 2} height={R * 2} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {Array.from({ length: 6 }, (_, i) => {
          const k = interpolate(f, [seis + i * 4, seis + i * 4 + 6], [0, 1], CLAMP);
          return <path key={i} d={arco(i)} fill="none" stroke={k > 0.5 ? M.ouro : 'rgba(255,255,255,0.18)'} strokeWidth={44} strokeLinecap="round" style={{ filter: k > 0.5 ? 'drop-shadow(0 0 14px rgba(255,194,51,0.7))' : undefined }} />;
        })}
      </svg>
      {Array.from({ length: 6 }, (_, i) => {
        const ang = ((i + 0.5) / 6) * Math.PI * 2 - Math.PI / 2;
        const k = interpolate(f, [seis + i * 4, seis + i * 4 + 6], [0, 1], CLAMP);
        return <div key={i} style={{ position: 'absolute', left: R + Math.cos(ang) * (R + 50) - 40, top: R + Math.sin(ang) * (R + 50) - 26, width: 80, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: '#fff', opacity: k }}>{i + 1}x</div>;
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: R - 150, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, color: '#fff', opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>
        <div style={{ fontSize: 220, lineHeight: 1, textShadow: `0 10px 0 ${M.laranja}` }}>
          <span style={{ fontSize: 90, verticalAlign: 'top', marginRight: 6 }}>R$</span>197
        </div>
        <div style={{ fontSize: 46, marginTop: 20, opacity: interpolate(f, [seis + 24, seis + 32], [0, 1], CLAMP) }}>em até 6x sem juros</div>
      </div>
    </div>
  );
};

const Oferta89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const cento = quando(a, 'cento');
  const seis = quando(a, 'seis');
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto={OFERTA} tamanho={76} em={a.ini} />
      <AnelParcelas em={cento - 14} preco={cento} seis={seis} />
      <Obj nome="icone_relogio" x={170} y={1600} tamanho={200} em={seis + 26} de="gira" />
      <Obj nome="icone_coroa_acesso" x={910} y={1600} tamanho={200} em={seis + 30} de="cima" giro={10} />
      <Efeito nome="whoosh" em={cento - 14} volume={0.35} />
      <Efeito nome="ding" em={cento} volume={0.4} />
      <Efeito nome="pop" em={seis} volume={0.35} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const Fecho89: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="Dez minutos hoje. / *A vaga amanhã.*" em={a.ini - 4} tamanho={100} claro />
      <Obj nome="elemento_confetes" x={540} y={1000} tamanho={820} em={a.ini + 4} sombra={false} flutua={0.4} />
      <Obj nome="mascote_celebrando" x={540} y={1060} tamanho={560} em={a.ini} de="baixo" brilho="rgba(255,170,90,0.35)" />
      <BotaoSite em={quando(a, 'fuzi')} y={1420} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: M.petroleo }}>R$ 197 em até 6x sem juros</div>
      <AvisoMarca claro />
    </FundoMarca>
  );
};

export const V87 = { cenas: { gancho: Gancho87, erro: Erro87, app: App87, oferta: Oferta87, fecho: Fecho87, marca: CenaMarcaSite }, transicoes: [glitch(), luzQuente()] };
export const V88 = { cenas: { gancho: Gancho88, vaga: Vaga88, app: App88, oferta: Oferta88, fecho: Fecho88, marca: CenaMarcaSite }, transicoes: [luzQuente()] };
export const V89 = { cenas: { gancho: Gancho89, certo: Certo89, app: App89, oferta: Oferta89, fecho: Fecho89, marca: CenaMarcaSite }, transicoes: [chicote()] };

// Reaproveitado no piloto dos anúncios dos concursos (src/concursos/piloto.tsx).
export { Carne, Pilula, Revela };
