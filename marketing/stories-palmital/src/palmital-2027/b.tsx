// Vídeos 5–8: parcela (cofrinho e mochila), doce (balança), horas (relógio) e cores (semáforo).
import { CenaMarcaSite } from '../comum';
import { chicote, luzQuente } from '../mundos/kit';
import { AMB, app, AvisoMarca, banca, Capi, Celular, CLAMP, Corte, Efeito, Explosao, Face, fecho, fonte, Img, interpolate, M, mola, type Nome3D, Numero4, Obj, oferta, Palquinho, Pc, type PropsCena, quando, React, Sequence, staticFile, Titulo, useCurrentFrame, useVideoConfig, vai } from './kit';

const P = (n: string) => staticFile(`img/palmital27/${n}.png`);
const frase: React.CSSProperties = { position: 'absolute', left: 60, right: 60, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1.05 };

/* 5 · A parcela ------------------------------------------------------------------------------------- */
/** Moeda que cai dentro da fenda do cofrinho. */
const MoedaCai: React.FC<{ em: number; x: number; ate: number; w?: number; lado?: number }> = ({ em, x, ate, w = 170, lado = 1 }) => {
  const f = useCurrentFrame();
  const c = interpolate(f, [em, em + 13], [0, 1], CLAMP);
  if (c <= 0 || c >= 1) return null;
  return <Img src={P('moeda')} style={{ position: 'absolute', left: x - w / 2 + lado * (1 - c) * 160, top: 960 + c * c * (ate - 960) - w / 2, width: w, height: w, transform: `rotate(${c * 260 * lado}deg) scaleX(${0.25 + 0.75 * Math.abs(Math.cos(c * 8))})`, opacity: c > 0.94 ? 0 : Math.min(1, c * 5) }} />;
};
const ParParcela: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mes = quando(a, 'mes') - 8, curso = quando(a, 'curso') - 6;
  const m = mola(f, fps, -14, { damping: 12, stiffness: 120 });
  const bate = [6, 26, 46, 66, 86, 106, 126].reduce((s, t) => s + (f > t + 12 ? Math.exp(-(f - t - 12) / 4) * 0.05 : 0), 0);
  return (
    <Palquinho a={AMB.pessego} raios={1500} yr={1350}>
      <Titulo texto="A parcela do / *curso completo:*" em={-12} tamanho={112} claro />
      {[6, 26, 46, 66, 86, 106, 126].map((t, i) => <MoedaCai key={t} em={t} x={545} ate={1290} lado={i % 2 ? 1 : -1} />)}
      <div style={{ ...frase, top: 640, color: M.laranja, transform: `scale(${m})` }}><span style={{ fontSize: 110, color: M.petroleo, verticalAlign: 'top' }}>R$ </span><span style={{ fontSize: 300, lineHeight: 0.9, letterSpacing: -6 }}>29,70</span></div>
      <div style={{ ...frase, top: 920, fontSize: 84, color: M.petroleo, opacity: vai(f, mes), transform: `translateY(${(1 - vai(f, mes)) * 30}px)` }}>por mês</div>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 90%', transform: `scale(${1 + bate}, ${1 - bate})` }}><Pc n="cofrinho" x={540} y={1470} w={680} em={-26} flutua={0.2} /></div>
      <Capi pose="incentivando" x={885} y={1560} t={380} em={curso} />
      <Efeito nome="ding" em={2} volume={0.4} />{[18, 58, 98].map((t) => <Efeito key={t} nome="pop" em={t} volume={0.25} />)}
      <AvisoMarca claro />
    </Palquinho>
  );
};
const ParVezes: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sem = quando(a, 'sem') - 6, pix = quando(a, 'pix') - 9;
  return (
    <Palquinho a={AMB.turquesa}>
      <Titulo texto="São 10 vezes / *sem juros.*" em={a.ini - 9} tamanho={124} />
      {Array.from({ length: 10 }, (_, i) => {
        const e = a.ini - 8 + i * 2.2;
        const m = mola(f, fps, e, { damping: 12, stiffness: 130 });
        const w = 300;
        const o = Math.sin((f - sem - i * 2) / 5);
        const pulo = f > sem + i * 2 && f < sem + i * 2 + 16 ? o * -26 : 0;
        return <div key={i} style={{ position: 'absolute', left: 540 + ((i % 4) - (i < 8 ? 1.5 : 0.5)) * 236 - w / 2, top: 660 + Math.floor(i / 4) * 318 + (1 - m) * 1300 + pulo, width: w, height: w, transform: `rotate(${(1 - m) * 30 + Math.sin(i * 2) * 3}deg)` }}><Img src={P('folha_carne')} style={{ width: w, height: w, objectFit: 'contain', filter: 'drop-shadow(0 16px 16px rgba(0,20,25,0.35))' }} /><Face w={w} t={0.36} h={0.36} tam={0.13}><span style={{ fontSize: 30 }}>{i + 1}ª</span><span style={{ fontSize: 50, color: M.laranja }}>29,70</span></Face></div>;
      })}
      <div style={{ ...frase, top: 1650, fontSize: 56, color: '#fff', opacity: vai(f, sem) }}>total de R$ 297 no cartão</div>
      <Corte em={pix} tipo="circulo" x={540} y={1100}>
        <Palquinho a={AMB.petroleo}>
          <Titulo texto="Ou uma vez só / *no Pix*" em={pix + 1} tamanho={120} />
          <Sequence from={pix} layout="none"><Numero4 texto="247" largura={7.6} troca={4} legenda="à vista" /></Sequence>
          <Obj nome="icone_pagamento_pix" x={850} y={1500} tamanho={270} em={pix + 14} de="gira" />
        </Palquinho>
      </Corte>
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.35} /><Efeito nome="pop" em={sem} volume={0.4} /><Efeito nome="whoosh" em={pix} volume={0.35} /><Efeito nome="ding" em={pix + 9} volume={0.45} />
      <AvisoMarca />
    </Palquinho>
  );
};
const ParDentro: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const its: [Nome3D, string, string][] = [['icone_acerto', '+14 mil questões', 'mais'], ['icone_dica', 'Com explicação', 'explicacao'], ['icone_simulados', 'Simulados', 'simulados'], ['icone_revisao', 'Revisão dos erros', 'revisao']];
  const alvo = [[285, 790], [795, 790], [285, 1090], [795, 1090]];
  return (
    <Palquinho a={AMB.agua} raios={1500} yr={1450}>
      <Titulo texto="Tudo isso / *já vem dentro.*" em={a.ini - 9} tamanho={118} claro />
      {its.map(([n, t, k], i) => {
        const e = quando(a, k) - 8;
        if (f < e) return null;
        const m = mola(f, fps, e, { damping: 13, stiffness: 95 });
        const [x, y] = alvo[i];
        const cx = 540 + (x - 540) * m, cy = 1400 + (y - 1400) * m - Math.sin(Math.min(1, m) * Math.PI) * 220;
        return <div key={n} style={{ position: 'absolute', left: cx - 230, top: cy - 130, width: 460, textAlign: 'center', transform: `scale(${0.3 + 0.7 * m})` }}><Img src={staticFile(`img/marca3d/${n}.png`)} style={{ width: 225, height: 225, objectFit: 'contain', filter: 'drop-shadow(0 20px 18px rgba(0,60,66,0.28))', transform: `translateY(${Math.sin(f / 20 + i) * 7}px)` }} /><div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 48, lineHeight: 1, color: M.petroleo, marginTop: 4 }}>{t}</div></div>;
      })}
      <Pc n="mochila" x={540} y={1510} w={620} em={a.ini - 10} flutua={0.3} />
      {its.map(([n, , k]) => <Efeito key={n} nome="pop" em={quando(a, k) - 7} volume={0.38} />)}
      <AvisoMarca claro />
    </Palquinho>
  );
};
const ParCurso: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const p = quando(a, 'passar') - 6, c = quando(a, 'concurso') - 5;
  return (
    <Palquinho a={AMB.brasa} raios={1700}>
      <Titulo texto="Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital.*" em={a.ini - 9} tamanho={76} faixa={M.petroleo} />
      <Capi pose="celebrando" x={540} y={1130} t={860} em={a.ini - 9} />
      <Obj nome="icone_medalha" x={215} y={1490} tamanho={290} em={p} de="gira" /><Obj nome="icone_coroa_acesso" x={865} y={1490} tamanho={290} em={c} de="gira" />
      <Efeito nome="pop" em={p} volume={0.4} /><Efeito nome="pop" em={c} volume={0.4} />
      <AvisoMarca />
    </Palquinho>
  );
};
const ParFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="cofrinho" x={330} y={1200} w={540} em={em} flutua={0.3} /><Capi pose="incentivando" x={750} y={1170} t={620} em={em + 4} /></> });

/* 6 · O pote de doce --------------------------------------------------------------------------------- */
const DocePergunta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kg = quando(a, 'dois') - 7, rs = quando(a, 'quarenta') - 7, q = quando(a, 'quanto') - 6;
  const sel = (e: number, x: number, t: string, s: string, cor: string) => { const m = mola(f, fps, e, { damping: 11, stiffness: 160 }); return f >= e ? <div style={{ position: 'absolute', left: x, top: 1500, width: 460, padding: '20px 0 26px', borderRadius: 44, textAlign: 'center', background: cor, color: '#fff', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, boxShadow: '0 10px 0 rgba(60,20,0,0.28), 0 30px 40px rgba(90,40,0,0.25)', transform: `scale(${m})` }}><div style={{ fontSize: 46, opacity: 0.9 }}>{s}</div><div style={{ fontSize: 104, marginTop: 4 }}>{t}</div></div> : null; };
  return (
    <Palquinho a={AMB.pessego} raios={1500}>
      <Titulo texto="Essa caiu / *na prova da FAU.*" em={-12} sai={q} tamanho={112} claro />
      <Titulo texto="Quanto custa / *o quilo?*" em={q + 4} tamanho={138} claro />
      <Pc n="abobora" x={845} y={1260} w={430} em={2} flutua={0.3} />
      <Pc n="pote_doce" x={450} y={1060} w={840} em={-26} flutua={0.3} giro={f > q ? Math.sin((f - q) / 4) * 3 * Math.exp(-(f - q) / 18) : 0}><Face w={840} t={0.385} h={0.43} tam={0.125} cor={M.laranja}><span>Doce de</span><span>abóbora</span></Face></Pc>
      {sel(kg, 60, '2,5 kg', 'o pote tem', M.petroleo)}{sel(rs, 560, 'R$ 45', 'e custa', M.laranjaVivo)}
      <Efeito nome="whoosh" em={0} volume={0.3} /><Efeito nome="pop" em={kg} volume={0.42} /><Efeito nome="pop" em={rs} volume={0.42} /><Efeito nome="whoosh" em={q} volume={0.35} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const DoceResposta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const e = a.ini - 6, div = quando(a, 'dividir') - 7;
  const cai = interpolate(f, [e, e + 9], [0, 1], { ...CLAMP, easing: (t) => t * t });
  const cede = f > e + 9 ? Math.exp(-(f - e - 9) / 9) * Math.sin((f - e - 9) / 2.2) * 16 : 0;
  const v = Math.round(interpolate(f, [e + 5, e + 17], [0, 18], CLAMP));
  return (
    <Palquinho a={AMB.turquesa} raios={1700}>
      <Titulo texto="O quilo sai por / *R$ 18.*" em={a.ini - 9} tamanho={134} />
      <Pc n="balanca_cozinha" x={540} y={1340} w={800} em={-10} flutua={0}><Face w={800} t={0.495} h={0.3} tam={0.2} cor={M.laranja}>R$ {v}</Face></Pc>
      <div style={{ position: 'absolute', left: 540 - 210, top: 640 - (1 - cai) * 900 + cede, width: 420, height: 420 }}><Img src={P('pote_doce')} style={{ width: 420, height: 420, objectFit: 'contain' }} /><Face w={420} t={0.385} h={0.43} tam={0.18} cor={M.laranja}>2,5 kg</Face></div>
      <Explosao em={e + 14} x={540} y={1350} n={22} raio={520} />
      <div style={{ ...frase, top: 1690, fontSize: 84, color: '#fff', opacity: vai(f, div), transform: `translateY(${(1 - vai(f, div)) * 40}px)` }}>45 ÷ 2,5 <span style={{ color: '#FFB25E' }}>= 18</span></div>
      <Efeito nome="pop" em={e + 9} volume={0.5} /><Efeito nome="ding" em={e + 16} volume={0.45} /><Efeito nome="pop" em={div} volume={0.3} />
      <AvisoMarca />
    </Palquinho>
  );
};
const DoceBanca = banca({ a: AMB.agua, t1: 'Essa já caiu / *numa prova da FAU.*', t2: 'É a banca do / *concurso de Palmital.*', k2: 'mesma', ano: 'Imbituva, 2026', pose: 'estudando' });
const DoceApp = app({ titulo: 'Treine com as / *questões da banca.*', tam: 104, a: AMB.marfim, lado: 'esquerda', telas: [['jan-questao-selo', null], ['jan-marcada', 'banca'], ['jan-acerto', 've']], ets: [['icone_matematica', 'Questões da FAU', 'questoes'], ['icone_dica', 'Explicação na hora', 've']] });
const DoceFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="pote_doce" x={340} y={1180} w={560} em={em} flutua={0.3}><Face w={560} t={0.385} h={0.43} tam={0.2} cor={M.laranja}>R$ 18</Face></Pc><Capi pose="celebrando" x={750} y={1180} t={600} em={em + 4} /></> });

/* 7 · Quatro horas ------------------------------------------------------------------------------------- */
const Relogio: React.FC<{ x: number; y: number; w: number; horas: number; em?: number; pulso?: number }> = ({ x, y, w, horas, em = -26, pulso = 0 }) => {
  const pont = (ang: number, comp: number, larg: number, cor: string) => <div style={{ position: 'absolute', left: w / 2 - larg / 2, top: w / 2 - comp, width: larg, height: comp + larg * 0.8, borderRadius: larg, background: cor, transformOrigin: `50% ${comp}px`, transform: `rotate(${ang}deg)`, boxShadow: '0 8px 12px rgba(0,30,35,0.28)' }} />;
  return <Pc n="relogio_face" x={x} y={y} w={w} em={em} de="zoom" flutua={0.3} chao={false} style={{ transform: `scale(${1 + pulso})` }}>{pont(horas * 30, w * 0.2, w * 0.042, M.petroleo)}{pont(horas * 360, w * 0.3, w * 0.03, M.laranjaVivo)}<div style={{ position: 'absolute', left: w / 2 - w * 0.035, top: w / 2 - w * 0.035, width: w * 0.07, height: w * 0.07, borderRadius: '50%', background: M.petroleoEsc }} /></Pc>;
};
const HorasGancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const t = quando(a, 'tempo') - 6;
  const h = interpolate(f, [0, a.fim], [0.2, 4], { ...CLAMP, easing: (k) => 1 - (1 - k) ** 1.7 });
  return (
    <Palquinho a={AMB.noite} raios={1600}>
      <Titulo texto="A prova dura / *4 horas.*" em={-12} tamanho={142} />
      <Relogio x={540} y={1180} w={930} horas={h} />
      <Capi pose="explicando" x={865} y={1560} t={400} em={t} />
      <Efeito nome="whoosh" em={0} volume={0.4} />{[10, 25, 40, 55, 70, 85, 100].map((k) => <Efeito key={k} nome="pop" em={k} volume={0.16} />)}
      <AvisoMarca />
    </Palquinho>
  );
};
const HorasTreinou: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const bate = Math.max(0, Math.sin(f / 2.6)) * 0.018;
  return (
    <Palquinho a={AMB.brasa} raios={1900}>
      <Titulo texto="Já treinou com o / *relógio correndo?*" em={a.ini - 9} tamanho={112} faixa={M.petroleo} />
      <Relogio x={540} y={1200} w={1010} horas={4 + f / 46} em={a.ini - 10} pulso={bate} />
      <Capi pose="estudando" x={250} y={1540} t={430} em={a.ini + 4} />
      <Efeito nome="whoosh" em={a.ini - 9} volume={0.4} />{[4, 16, 28, 40, 52, 64].map((k) => <Efeito key={k} nome="pop" em={k} volume={0.18} />)}
      <AvisoMarca />
    </Palquinho>
  );
};
const HorasSim = app({ titulo: 'Simulado / *do seu cargo.*', tam: 120, a: AMB.agua, telas: [['jan-simulado', null]], ets: [['icone_especificos_cargo', 'Do seu cargo', 'cargo'], ['icone_simulados', 'No estilo da banca', 'estilo'], ['icone_relogio', 'Com o tempo contando', 'tempo']] });
const HorasModos: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const pa = a.ini - 8, pl = quando(a, 'ou') - 4, s = quando(a, 'susto') - 10;
  const aperta = (t: number) => 1 - Math.max(0, Math.sin(interpolate(f, [t, t + 12], [0, Math.PI], CLAMP))) * 0.14;
  const lg = (e: number, x: number, t1: string, t2: string) => <div style={{ position: 'absolute', left: x - 245, width: 490, top: 1330, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, color: '#fff', lineHeight: 1.05, opacity: vai(f, e + 4), transform: `translateY(${(1 - vai(f, e + 4)) * 36}px)` }}><div style={{ fontSize: 68 }}>{t1}</div><div style={{ fontSize: 48, opacity: 0.85, marginTop: 8 }}>{t2}</div></div>;
  return (
    <Palquinho a={AMB.petroleo} raios={1500}>
      <Titulo texto="Você escolhe / *como treinar.*" em={a.ini - 9} tamanho={120} />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '285px 1060px', transform: `scale(${aperta(quando(a, 'pausa') - 4)})` }}><Pc n="botao_pausa" x={285} y={1060} w={480} em={pa} de="esquerda" /></div>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '795px 1060px', transform: `scale(${aperta(quando(a, 'vez') - 4)})` }}><Pc n="botao_play" x={795} y={1060} w={480} em={pl} de="direita" /></div>
      {lg(pa, 285, 'Aos poucos', 'com pausa')}{lg(pl, 795, 'De uma vez', '4 horas corridas')}
      <Capi pose="celebrando" x={540} y={1640} t={360} em={s} />
      <Efeito nome="pop" em={quando(a, 'pausa') - 2} volume={0.45} /><Efeito nome="whoosh" em={pl} volume={0.3} /><Efeito nome="pop" em={quando(a, 'vez') - 2} volume={0.45} />
      <AvisoMarca />
    </Palquinho>
  );
};
const HorasFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: function H({ em }) { const f = useCurrentFrame(); return <><Relogio x={380} y={1110} w={640} horas={4 + f / 60} em={em} /><Capi pose="incentivando" x={790} y={1260} t={520} em={em + 4} /></>; } });

/* 8 · Verde, amarelo ou vermelho -------------------------------------------------------------------------- */
const LENTE = [['#FF4B3A', 'vermelho', 0.2125], ['#FFC22E', 'amarelo', 0.505], ['#35D07F', 'verde', 0.787]] as const;
const Semaforo: React.FC<{ x: number; y: number; w: number; em: number; aceso: number[]; de?: 'cima' | 'baixo' }> = ({ x, y, w, em, aceso, de = 'cima' }) => (
  <Pc n="semaforo" x={x} y={y} w={w} em={em} de={de} flutua={0.3} chao={false}>
    {LENTE.map(([c, k, t], i) => <div key={k} style={{ position: 'absolute', left: w * 0.5 - w * 0.128, top: w * t - w * 0.128, width: w * 0.256, height: w * 0.256, borderRadius: '50%', background: `radial-gradient(circle at 38% 32%, #fff 0%, ${c} 38%, ${c} 100%)`, boxShadow: `0 0 ${w * 0.09}px ${w * 0.03}px ${c}`, opacity: aceso[i] }} />)}
  </Pc>
);
const CorGancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const ve = -4, am = quando(a, 'amarelo') - 5, vm = quando(a, 'vermelho') - 5, ch = quando(a, 'chance') - 8;
  const ac = (e: number) => vai(f, e, 5);
  return (
    <Palquinho a={AMB.noite} raios={1500}>
      <Titulo texto="Verde, amarelo / *ou vermelho?*" em={-12} sai={ch} tamanho={120} />
      <Titulo texto="A chance de cair / *em cada questão.*" em={ch + 4} tamanho={108} />
      <Semaforo x={540} y={1220} w={1130} em={-26} aceso={[ac(vm), ac(am), ac(ve)]} />
      <Capi pose="explicando" x={880} y={1560} t={410} em={ch} />
      {[2, am, vm].map((t, i) => <Efeito key={i} nome="pop" em={t} volume={0.45} />)}<Efeito nome="whoosh" em={ch} volume={0.35} />
      <AvisoMarca />
    </Palquinho>
  );
};
const CorNiveis: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = [quando(a, 'vermelho') - 6, quando(a, 'amarelo') - 6, a.ini - 6];
  const linhas = [['Muito provável', 'caiu em vários concursos', '#D92D20'], ['Provável', 'cai com frequência', '#B45309'], ['Pouco provável', 'apareceu pouco', '#177A42']];
  return (
    <Palquinho a={AMB.agua}>
      <Titulo texto="O que cada / *cor quer dizer:*" em={a.ini - 9} tamanho={120} claro />
      <Semaforo x={262} y={1180} w={1060} em={a.ini - 10} aceso={e.map((t) => vai(f, t, 5))} />
      {linhas.map(([t, s, c], i) => { const m = mola(f, fps, e[i], { damping: 14, stiffness: 140 }); return f >= e[i] ? <div key={t} style={{ position: 'absolute', left: 500, width: 530, top: 1180 - 530 + 1060 * LENTE[i][2] - 90, height: 180, borderRadius: 44, background: '#fff', boxShadow: '0 10px 0 #9CCFCB, 0 30px 40px rgba(0,60,66,0.22)', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 40, fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, transform: `translateX(${(1 - m) * 700}px)` }}><div style={{ fontSize: 64, color: c }}>{t}</div><div style={{ fontSize: 38, color: M.petroleo, marginTop: 12 }}>{s}</div></div> : null; })}
      {e.map((t) => <Efeito key={t} nome="pop" em={t} volume={0.42} />)}
      <AvisoMarca claro />
    </Palquinho>
  );
};
const CorConta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const n = quando(a, 'ninguem') - 6, r = quando(a, 'mas') - 6;
  const t = vai(f, a.ini - 6, 60);
  return (
    <Palquinho a={AMB.brasa} raios={1700}>
      <Titulo texto="A conta sai das / *provas da FAU.*" em={a.ini - 9} sai={n} tamanho={112} faixa={M.petroleo} />
      <Titulo texto="Ninguém sabe / *o que vai cair.*" em={n + 4} sai={r} tamanho={112} faixa={M.petroleo} />
      <Pc n="lupa_provas" x={540} y={1180} w={920} em={a.ini - 10} giro={-4 + t * 8} />
      <Corte em={r} tipo="direita">
        <Palquinho a={AMB.turquesa} raios={1500}>
          <Titulo texto="Dá pra saber o que / *mais se repete.*" em={r + 1} tamanho={104} />
          <Celular modelo="cel-esquerda" x={700} y={1190} largura={500} em={r - 4} de="direita" telas={[{ em: 0, src: 'telas/jan-chance.png' }]} />
          <Capi pose="explicando" x={235} y={1450} t={430} em={r + 6} />
        </Palquinho>
      </Corte>
      <Efeito nome="whoosh" em={a.ini - 9} volume={0.35} /><Efeito nome="whoosh" em={n} volume={0.25} /><Efeito nome="ding" em={r + 4} volume={0.4} />
      <AvisoMarca />
    </Palquinho>
  );
};
const CorFecho = fecho({ titulo: 'Veja a chance / *de cada questão.*', a: AMB.petroleo, Heroi: function H({ em }) { const f = useCurrentFrame(); const k = Math.floor(f / 14) % 3; return <><Semaforo x={300} y={1110} w={820} em={em} aceso={[2 - k === 0 ? 1 : 0.12, 2 - k === 1 ? 1 : 0.12, 2 - k === 2 ? 1 : 0.12]} /><Capi pose="boas_vindas" x={740} y={1180} t={620} em={em + 4} /></>; } });

const marca = CenaMarcaSite;
const tr = [chicote(), luzQuente()];
export const B = {
  parcela: { j: 'j07', cenas: { parcela: ParParcela, vezes: ParVezes, dentro: ParDentro, curso: ParCurso, fecho: ParFecho, marca }, tr },
  doce: { j: 'j09', cenas: { pergunta: DocePergunta, resposta: DoceResposta, banca: DoceBanca, app: DoceApp, oferta: oferta({ a: [AMB.petroleo, AMB.pessego, AMB.turquesa], pix: 'etiqueta', cartao: 'moedas', corte: ['esquerda', 'sobe'], Heroi: ({ em, passar, concurso }) => <><Capi pose="estudando" x={540} y={1130} t={800} em={em} /><Obj nome="icone_acerto" x={205} y={1480} tamanho={280} em={passar} de="gira" /><Obj nome="icone_medalha" x={875} y={1480} tamanho={290} em={concurso} de="gira" /></> }), fecho: DoceFecho, marca }, tr },
  horas: { j: 'j08', cenas: { horas: HorasGancho, treinou: HorasTreinou, simulado: HorasSim, modos: HorasModos, oferta: oferta({ a: [AMB.pessego, AMB.turquesa, AMB.petroleo], pix: 'letreiro', cartao: 'maquina', corte: ['direita', 'circulo'], Heroi: ({ em, passar, concurso }) => <><Capi pose="celebrando" x={540} y={1140} t={820} em={em} /><Obj nome="icone_relogio" x={200} y={1480} tamanho={270} em={passar} de="gira" /><Obj nome="icone_coroa_acesso" x={875} y={1480} tamanho={280} em={concurso} de="gira" /></> }), fecho: HorasFecho, marca }, tr },
  cores: { j: 'j06', cenas: { cores: CorGancho, niveis: CorNiveis, conta: CorConta, oferta: oferta({ a: [AMB.pessego, AMB.petroleo, AMB.brasa], pix: 'numero', cartao: 'carne', corte: ['circulo', 'desce'], Heroi: ({ em, passar, concurso }) => <><Capi pose="boas_vindas" x={540} y={1140} t={820} em={em} /><Obj nome="icone_alvo" x={205} y={1480} tamanho={280} em={passar} de="gira" /><Obj nome="icone_especificos_cargo" x={875} y={1480} tamanho={280} em={concurso} de="gira" /></> }), fecho: CorFecho, marca }, tr },
};
