// Vídeos 1–4: preço que sobe (balões), sequência (cofre), professor (sala de aula) e 60 pontos (gangorra).
import { CenaMarcaSite } from '../comum';
import { chicote, luzQuente } from '../mundos/kit';
import { AMB, app, AvisoMarca, banca, Capi, CLAMP, Efeito, Explosao, Face, fecho, fonte, Img, interpolate, M, mola, Num3D, Numero4, Obj, oferta, Palquinho, Pc, type PropsCena, quando, React, Sequence, staticFile, Titulo, useCurrentFrame, useVideoConfig, vai } from './kit';

const Preco: React.FC<{ w: number; v: string }> = ({ w, v }) => (
  <Face w={w} t={0.34} h={0.54} tam={0.25} cor="#fff" style={{ textShadow: '0 6px 0 rgba(140,45,5,0.45)' }}><span style={{ fontSize: w * 0.12, color: '#FFE9C7' }}>R$</span><span style={{ lineHeight: 0.95 }}>{v}</span></Face>
);

/* 1 · O preço sobe --------------------------------------------------------------------------------- */
const PrecoHoje: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const c = quando(a, 'cento') - 6, k = quando(a, 'completo') - 7;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Palquinho a={AMB.pessego} raios={1500}>
      <Titulo texto="Hoje ainda custa / *R$ 197*" em={-12} tamanho={124} claro />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 690px', transform: `rotate(${Math.sin(f / 11) * 7 * Math.exp(-f / 50)}deg) scale(${1 + (f > c ? Math.sin(Math.min(1, (f - c) / 14) * Math.PI) * 0.12 : 0)})` }}><Pc n="etiqueta" x={440} y={1120} w={900} em={-26} de="cima" chao={false}><Preco w={900} v="197" /></Pc></div>
      <Explosao em={c} x={440} y={1180} n={26} raio={560} />
      <Capi pose="explicando" x={850} y={1440} t={500} em={6} />
      <div style={{ position: 'absolute', left: 70, top: 1610, padding: '18px 44px 24px', borderRadius: 50, background: M.petroleo, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, lineHeight: 1, transform: `scale(${mola(f, fps, k, { damping: 11, stiffness: 170 })})` }}>Curso completo</div>
      <Efeito nome="whoosh" em={0} volume={0.3} /><Efeito nome="pop" em={c} volume={0.35} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const PrecoSobe: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = quando(a, 'sobe') - 6;
  const pix = quando(a, 'duzentos') - 5, car = quando(a, 'duzentos', 1) - 6;
  const b = mola(f, fps, a.ini - 6, { damping: 12, stiffness: 80 });
  const voa = interpolate(f, [s, pix], [0, 1], { ...CLAMP, easing: (t) => t * t * (3 - 2 * t) });
  const y = 1430 - voa * 130 + Math.sin(f / 22) * 14;
  const vira = vai(f, pix, 9), vira2 = vai(f, car, 9);
  const face = Math.abs(Math.cos((vira + vira2) * Math.PI));
  const v = vira2 > 0.5 ? '297' : vira > 0.5 ? '247' : '197';
  return (
    <Palquinho a={AMB.turquesa}>
      {/* nuvens de luz descem: dá para sentir que está subindo */}
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: 'absolute', left: [-120, 640, 120, 760, 300][i], top: ((i * 460 + voa * 900 + f * 3) % 2300) - 300, width: 420, height: 130, borderRadius: 90, background: 'rgba(255,255,255,0.10)', filter: 'blur(14px)' }} />)}
      <Titulo texto="Neste fim de semana / *o preço sobe.*" em={a.ini - 9} tamanho={100} />
      <div style={{ position: 'absolute', left: 540 - 265, top: y - 690 + (1 - b) * 1500, width: 530, height: 530, transform: `rotate(${Math.sin(f / 26) * 3}deg)` }}><Img src={staticFile('img/palmital27/baloes.png')} style={{ width: 530, height: 530, objectFit: 'contain', filter: 'drop-shadow(0 30px 30px rgba(0,20,25,0.35))' }} /></div>
      <div style={{ position: 'absolute', left: 540 - 260, top: y - 180, width: 520, height: 520, transform: `rotate(${Math.sin(f / 20) * 4}deg) scaleX(${Math.max(0.06, face)})` }}><Img src={staticFile('img/palmital27/etiqueta.png')} style={{ width: 520, height: 520, objectFit: 'contain', filter: 'drop-shadow(0 30px 30px rgba(0,20,25,0.35))' }} /><Preco w={520} v={v} /></div>
      {[['R$ 247 no Pix', pix, 0], ['R$ 297 no cartão', car, 1]].map(([t, e, i]) => { const m = mola(f, fps, (e as number) + 3, { damping: 12, stiffness: 170 }); return f >= (e as number) ? <div key={t} style={{ position: 'absolute', left: i ? 550 : 60, width: 470, top: 1670, padding: '18px 0 22px', textAlign: 'center', borderRadius: 34, background: i ? M.laranjaVivo : '#fff', color: i ? '#fff' : M.petroleo, fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1, boxShadow: `0 8px 0 ${i ? '#A8380B' : '#9CCFCB'}`, transform: `scale(${m})` }}>{t}</div> : null; })}
      <Efeito nome="whoosh" em={s} volume={0.45} /><Efeito nome="pop" em={pix + 4} volume={0.45} /><Efeito nome="pop" em={car + 4} volume={0.45} />
      <AvisoMarca />
    </Palquinho>
  );
};
const PrecoCurso = app({ titulo: 'Pra passar em / *Palmital.*', a: AMB.agua, telas: [['jan-inicio', null], ['jan-questao', 'questoes'], ['jan-acerto', 'explicadas'], ['jan-simulado', 'simulados']], ets: [['icone_especificos_cargo', 'Trilha do seu cargo', 'concurso'], ['icone_acerto', 'Questões da FAU', 'questoes'], ['icone_dica', 'Todas explicadas', 'explicadas'], ['icone_simulados', 'Simulados', 'simulados']] });
const PrecoAinda: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = quando(a, 'cento') - 5, seis = quando(a, 'seis') - 5;
  return (
    <Palquinho a={AMB.brasa} raios={1600}>
      <Titulo texto="Ainda dá tempo / *de pagar R$ 197*" em={a.ini - 9} tamanho={108} faixa={M.petroleo} />
      <Sequence from={Math.max(0, c - 20)} layout="none"><Numero4 texto="197" largura={7.4} troca={4} legenda="" cor="#FFB63D" /></Sequence>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 1430, display: 'flex', justifyContent: 'space-between' }}>
        {[1, 2, 3, 4, 5, 6].map((i) => { const m = mola(f, fps, seis + i * 3, { damping: 10, stiffness: 190 }); return <div key={i} style={{ position: 'relative', width: 138, height: 138, transform: `scale(${m}) translateY(${Math.sin(f / 14 + i) * 5}px)` }}><Img src={staticFile('img/palmital27/moeda.png')} style={{ width: 138, height: 138 }} /><Face w={138} t={0.3} h={0.4} tam={0.32} cor="#7A4300">{i}x</Face></div>; })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1610, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#fff', opacity: vai(f, quando(a, 'sem') - 5) }}>em até 6x sem juros</div>
      <Efeito nome="ding" em={c} volume={0.45} /><Efeito nome="pop" em={seis} volume={0.4} />
      <AvisoMarca />
    </Palquinho>
  );
};
const PrecoFecho = fecho({ titulo: 'Garanta o seu acesso / *hoje.*', a: AMB.petroleo, tam: 100, Heroi: ({ em }) => <><Pc n="etiqueta" x={350} y={1120} w={600} em={em} de="cima" chao={false} giro={-7}><Preco w={600} v="197" /></Pc><Capi pose="celebrando" x={735} y={1230} t={560} em={em + 4} /></> });

/* 2 · Sequência no cofre ----------------------------------------------------------------------------- */
const NUMS = [['10', 'dez'], ['12', 'doze'], ['16', 'dezesseis'], ['24', 'vinte']] as const;
const Placa: React.FC<{ x: number; y: number; w: number; em: number; t: string; quente?: boolean }> = ({ x, y, w, em, t, quente }) => <Pc n={quente ? 'tecla_laranja' : 'tecla_creme'} x={x} y={y} w={w} em={em} de="cima" chao={false} flutua={0.5}><Face w={w} t={0.16} h={0.68} tam={0.4} cor={quente ? '#fff' : M.petroleo}>{t}</Face></Pc>;
const SeqPergunta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const qual = quando(a, 'qual') - 6;
  const treme = f > qual ? Math.sin(f * 1.3) * interpolate(f, [qual, qual + 10, qual + 30], [0, 7, 0], CLAMP) : 0;
  return (
    <Palquinho a={AMB.noite} raios={1400}>
      <Titulo texto="Descubra / *o segredo.*" em={-12} sai={qual} tamanho={132} />
      <Titulo texto="Qual é o próximo / *número?*" em={qual + 4} tamanho={116} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${treme}px)` }}>
        <Pc n="cofre_fechado" x={540} y={1330} w={800} em={-26} flutua={0}>
          <Face w={800} t={0.175} h={0.245} tam={0.2} cor={M.laranja}>?</Face>
        </Pc>
      </div>
      {NUMS.map(([t, k], i) => <Placa key={t} x={165 + i * 250} y={770} w={225} em={i === 0 ? -20 : quando(a, k) - 8} t={t} />)}
      {NUMS.slice(1).map(([, k]) => <Efeito key={k} nome="pop" em={quando(a, k) - 3} volume={0.42} />)}
      <Efeito nome="whoosh" em={qual} volume={0.35} />
      <AvisoMarca />
    </Palquinho>
  );
};
const SeqResposta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const q40 = quando(a, 'quarenta') - 6;
  const som = [quando(a, 'dois'), quando(a, 'quatro'), quando(a, 'oito'), quando(a, 'dezesseis')].map((t) => t - 7);
  return (
    <Palquinho a={AMB.brasa} raios={1900} yr={1330}>
      <Titulo texto="A resposta / *é 40.*" em={a.ini - 9} tamanho={140} faixa={M.petroleo} />
      <Pc n="cofre_aberto" x={540} y={1360} w={860} em={-8} de="zoom" flutua={0} />
      <Explosao em={q40} x={656} y={1350} n={30} raio={560} />
      <Num3D texto="40" x={656} y={1350} largura={3.3} em={q40} cor="#00616B" />
      {['10', '12', '16', '24', '40'].map((t, i) => <Placa key={t} x={130 + i * 205} y={810} w={185} em={i < 4 ? -20 : q40} t={t} quente={i === 4} />)}
      {['+2', '+4', '+8', '+16'].map((t, i) => { const m = vai(f, som[i], 7); return <div key={t} style={{ position: 'absolute', left: 232 + i * 205 - 62, top: 655, width: 124, textAlign: 'center', padding: '8px 0 10px', borderRadius: 30, background: '#fff', color: M.laranja, fontFamily: fonte.display, fontWeight: 800, fontSize: 48, lineHeight: 1, boxShadow: '0 6px 0 rgba(90,25,0,0.35)', transform: `scale(${m * (1 + Math.sin(Math.min(1, Math.max(0, f - som[i]) / 12) * Math.PI) * 0.25)})` }}>{t}</div>; })}
      <Efeito nome="ding" em={q40} volume={0.5} />{som.map((t) => <Efeito key={t} nome="pop" em={t} volume={0.35} />)}
      <AvisoMarca />
    </Palquinho>
  );
};
const SeqBanca = banca({ a: AMB.agua, t1: 'Essa já caiu / *numa prova da FAU.*', t2: 'É a banca do / *concurso de Palmital.*', k2: 'mesma', ano: 'Ponta Grossa, 2022' });
const SeqApp = app({ titulo: 'Treine com as / *questões da banca.*', tam: 104, a: AMB.turquesa, telas: [['jan-questao-seq', null], ['jan-marcada-seq', 'banca'], ['jan-acerto-seq', 've']], ets: [['icone_acerto', 'Questões da FAU', 'questoes'], ['icone_dica', 'Explicação na hora', 've']] });
const SeqFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="cofre_aberto" x={430} y={1180} w={660} em={em}><Face w={660} t={0.3} h={0.4} l={0.35} r={0.08} tam={0.26}>40</Face></Pc><Capi pose="incentivando" x={800} y={1290} t={500} em={em + 4} /></> });

/* 3 · Professor -------------------------------------------------------------------------------------- */
const ProfSalario: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const vinte = quando(a, 'vinte') - 6;
  const risca = interpolate(f, [0, 16], [25, 100], CLAMP);
  const giz = { fontFamily: fonte.display, fontWeight: 800, color: '#FFF9EA', textShadow: '0 0 10px rgba(255,255,255,0.35)' } as const;
  return (
    <Palquinho a={AMB.pessego}>
      <Titulo texto="Professor em / *Palmital ganha:*" em={-12} tamanho={110} claro />
      <Pc n="lousa" x={540} y={1060} w={1020} em={-28} flutua={0.2} chao={false}>
        <Face w={1020} t={0.24} h={0.5} tam={0.1} style={{ ...giz, clipPath: `inset(0 ${100 - risca}% 0 0)` }}>
          <div style={{ fontSize: 76, alignSelf: 'flex-start', marginLeft: 130 }}>R$</div>
          <div style={{ fontSize: 232, lineHeight: 0.95, color: '#FFD27A' }}>2.936</div>
          <div style={{ fontSize: 78 }}>por mês</div>
        </Face>
      </Pc>
      <Pc n="mesa_professor" x={250} y={1505} w={420} em={2} flutua={0.3} />
      <Capi pose="explicando" x={800} y={1490} t={500} em={16} />
      <div style={{ position: 'absolute', left: 60, top: 1725, opacity: vai(f, vinte), transform: `translateY(${(1 - vai(f, vinte)) * 40}px)`, padding: '14px 36px 18px', borderRadius: 40, background: M.petroleo, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1 }}>20 horas por semana</div>
      <Efeito nome="ding" em={4} volume={0.4} /><Efeito nome="pop" em={16} volume={0.35} /><Efeito nome="pop" em={vinte} volume={0.35} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const ProfVagas: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prova = quando(a, 'prova') - 8;
  return (
    <Palquinho a={AMB.agua}>
      <Titulo texto="São / *25 vagas.*" em={a.ini - 9} sai={prova} tamanho={146} claro />
      <Titulo texto="A prova é dia / *21 de fevereiro.*" em={prova + 4} tamanho={116} claro />
      {Array.from({ length: 25 }, (_, i) => {
        const l = Math.floor(i / 5), c = i % 5;
        const e = 0.72 + l * 0.08;
        const m = mola(f, fps, a.ini - 12 + i * 0.9, { damping: 11, stiffness: 170 });
        const w = 235 * e;
        return <Img key={i} src={staticFile('img/palmital27/carteira.png')} style={{ position: 'absolute', left: 540 + (c - 2) * 205 * e - w / 2, top: 690 + l * 172 - (1 - m) * 500, width: w, height: w, objectFit: 'contain', opacity: Math.min(1, m * 2), transform: `scale(${0.6 + 0.4 * m})`, filter: 'drop-shadow(0 14px 12px rgba(0,60,66,0.22))' }} />;
      })}
      <Pc n="plataforma_final" pasta="domingos" x={540} y={1180} w={860} em={prova} de="cima"><div style={{ position: 'absolute', left: 0, right: 0, top: 860 * 0.545, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, fontFamily: fonte.display, fontWeight: 800, color: '#fff', lineHeight: 1 }}><span style={{ fontSize: 190, textShadow: '0 6px 0 rgba(140,45,5,0.55)' }}>21</span><span style={{ fontSize: 110, color: '#FFE9C7' }}>FEV</span></div></Pc>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} /><Efeito nome="ding" em={prova + 6} volume={0.45} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const ProfBanca = banca({ a: AMB.turquesa, t2: 'Estude pelas / *questões da FAU.*', k2: 'entao', pose: 'estudando' });
const ProfApp = app({ titulo: 'No app / *Fuse Aprova:*', a: AMB.marfim, lado: 'esquerda', telas: [['jan-questao-selo', null], ['jan-acerto', 'todas']], ets: [['icone_acerto', '+14 mil questões', 'catorze'], ['icone_dica', 'Todas explicadas', 'todas']] });
const ProfFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="lousa" x={540} y={990} w={880} em={em} chao={false} flutua={0.3}><Face w={880} t={0.24} h={0.5} tam={0.09} cor="#FFF9EA"><span>25 vagas</span><span style={{ color: '#FFD27A' }}>21 de fevereiro</span></Face></Pc><Capi pose="incentivando" x={800} y={1310} t={460} em={em + 4} /><Pc n="mesa_professor" x={280} y={1370} w={370} em={em + 3} flutua={0.3} /></> });

/* 4 · 60 pontos na gangorra ---------------------------------------------------------------------------- */
const Gangorra: React.FC<{ ang: number; pesos: { lado: -1 | 1; n: string; t: string; alt: number; w: number; d?: number }[]; capi?: { alt: number; giro: number } }> = ({ ang, pesos, capi }) => (
  <div style={{ position: 'absolute', left: 540, top: 1440 }}>
    <Img src={staticFile('img/palmital27/gangorra_apoio.png')} style={{ position: 'absolute', left: -170, top: -8, width: 340, height: 340, objectFit: 'contain', filter: 'drop-shadow(0 30px 24px rgba(0,20,25,0.35))' }} />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: `rotate(${ang}deg)` }}>
      <Img src={staticFile('img/palmital27/gangorra_tabua.png')} style={{ position: 'absolute', left: -500, top: -500, width: 1000, height: 1000, objectFit: 'contain', filter: 'drop-shadow(0 20px 18px rgba(0,20,25,0.3))' }} />
      {pesos.map((p) => <div key={p.t} style={{ position: 'absolute', left: p.lado * (p.d ?? 320) - p.w / 2, top: -p.w - 22 - p.alt, width: p.w, height: p.w }}><Img src={staticFile(`img/palmital27/${p.n}.png`)} style={{ width: p.w, height: p.w, objectFit: 'contain' }} /><Face w={p.w} t={0.4} h={0.46} tam={0.32} cor="#fff" style={{ textShadow: '0 5px 0 rgba(0,0,0,0.2)' }}>{p.t}</Face></div>)}
      {capi ? <Img src={staticFile(`img/marca3d/mascote_${capi.alt > 20 ? 'celebrando' : 'incentivando'}.png`)} style={{ position: 'absolute', left: 310 - 190, top: -388 - capi.alt, width: 380, height: 380, objectFit: 'contain', transform: `rotate(${capi.giro}deg)` }} /> : null}
    </div>
  </div>
);
const SesGancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const bate = 13;
  const cargo = quando(a, 'parte') - 6;
  const cai = interpolate(f, [0, bate], [620, 0], { ...CLAMP, easing: (t) => t * t });
  const ang = f < bate ? 10 : 10 - 20 * vai(f, bate, 5) + Math.exp(-(f - bate) / 12) * Math.sin((f - bate) / 2.4) * 5;
  const t = f - bate;
  const alt = t < 0 ? 0 : Math.max(0, 47 * t - 1.75 * t * t) * 0.9;
  return (
    <Palquinho a={AMB.petroleo} raios={1600} yr={1250}>
      <Titulo texto="Seu cargo vale / *60 pontos.*" em={-12} tamanho={124} />
      <Gangorra ang={ang} pesos={[{ lado: -1, n: 'peso_laranja', t: '60', alt: cai, w: 440 }]} capi={{ alt, giro: t > 0 && alt > 0 ? t * 13.3 : 0 }} />
      <Explosao em={bate} x={230} y={1500} n={20} raio={300} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: '#fff', opacity: vai(f, cargo), transform: `translateY(${(1 - vai(f, cargo)) * 40}px)` }}>dos 100 pontos<br />da prova de Palmital</div>
      <Efeito nome="whoosh" em={0} volume={0.4} /><Efeito nome="pop" em={bate} volume={0.65} /><Efeito nome="pop" em={cargo} volume={0.3} />
      <AvisoMarca />
    </Palquinho>
  );
};
const SesQuarenta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const its = [['icone_livro_portugues', 'Português', 'portugues'], ['icone_matematica', 'Matemática', 'matematica'], ['icone_conhecimentos_gerais', 'Gerais', 'conhecimentos']] as const;
  const jun = quando(a, 'tudo') - 6, q = quando(a, 'valem') - 4;
  const j = vai(f, jun, 16);
  const cai = interpolate(f, [q, q + 9], [700, 0], { ...CLAMP, easing: (t) => t * t });
  return (
    <Palquinho a={AMB.agua}>
      <Titulo texto="Todo o resto / *vale 40.*" em={a.ini - 9} tamanho={130} claro />
      {its.map(([n, t, k], i) => { const e = quando(a, k) - 7; const m = mola(f, fps, e, { damping: 11, stiffness: 160 }); return f >= e ? (
        <div key={n} style={{ position: 'absolute', left: 540 + (i - 1) * 330 * (1 - j) - 160, top: 655 + j * 200, width: 320, textAlign: 'center', opacity: 1 - vai(f, q - 4, 8), transform: `scale(${m * (1 - j * 0.35)})` }}>
          <Img src={staticFile(`img/marca3d/${n}.png`)} style={{ width: 235, height: 235, objectFit: 'contain', filter: 'drop-shadow(0 20px 20px rgba(0,60,66,0.25))' }} />
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 54, color: M.petroleo, opacity: 1 - j }}>{t}</div>
        </div>) : null; })}
      <Gangorra ang={-9 + (f > q + 9 ? Math.exp(-(f - q - 9) / 10) * Math.sin((f - q - 9) / 2) * 3 : 0)} pesos={[{ lado: -1, n: 'peso_laranja', t: '60', alt: 0, w: 440 }, ...(f >= q ? [{ lado: 1 as const, n: 'peso_turquesa', t: '40', alt: cai, w: 330 }] : [])]} />
      {its.map(([n, , k]) => <Efeito key={n} nome="pop" em={quando(a, k) - 7} volume={0.35} />)}<Efeito nome="pop" em={q + 9} volume={0.6} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const SesMetade: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const fora = quando(a, 'fora') - 6;
  const ang = interpolate(f, [a.ini - 8, quando(a, 'metade')], [75, -38], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 2 }) + Math.sin(f / 3) * 2.2;
  return (
    <Palquinho a={AMB.noite}>
      <Titulo texto="Menos da metade? / *Está fora.*" em={a.ini - 9} tamanho={110} faixa="#D92D20" />
      <Pc n="medidor" x={540} y={1200} w={900} em={-10} de="zoom" flutua={0.3} chao={false}>
        <div style={{ position: 'absolute', left: 450 - 11, top: 900 * 0.71 - 300, width: 22, height: 300, borderRadius: 11, background: `linear-gradient(90deg, ${M.petroleo}, ${M.petroleoEsc})`, transformOrigin: '50% 100%', transform: `rotate(${ang}deg)`, boxShadow: '0 8px 14px rgba(0,0,0,0.3)' }} />
        <div style={{ position: 'absolute', left: 450 - 36, top: 900 * 0.71 - 36, width: 72, height: 72, borderRadius: 36, background: M.laranjaVivo, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.2)' }} />
      </Pc>
      <Obj nome="icone_erro" x={540} y={1560} tamanho={300} em={fora} de="cima" />
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} /><Efeito nome="pop" em={fora} volume={0.55} />
      <AvisoMarca />
    </Palquinho>
  );
};
const SesTrilha = app({ titulo: 'Sua trilha é / *do seu cargo.*', a: AMB.turquesa, telas: [['jan-inicio', null], ['jan-desempenho', 'conforme']], ets: [['icone_especificos_cargo', 'Montada pro seu cargo', 'montada'], ['icone_simulados', 'Conforme o edital', 'conforme']] });
const SesFecho = fecho({ titulo: 'Comece pelo que / *vale mais.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="peso_laranja" x={360} y={1180} w={600} em={em} de="cima" flutua={0.2}><Face w={600} t={0.4} h={0.46} tam={0.32} cor="#fff">60</Face></Pc><Capi pose="celebrando" x={760} y={1220} t={560} em={em + 4} /></> });

const marca = CenaMarcaSite;
const tr = [luzQuente(), chicote()];
export const A = {
  preco: { j: 'j01', cenas: { hoje: PrecoHoje, sobe: PrecoSobe, curso: PrecoCurso, ainda: PrecoAinda, fecho: PrecoFecho, marca }, tr },
  sequencia: { j: 'j05', cenas: { pergunta: SeqPergunta, resposta: SeqResposta, banca: SeqBanca, app: SeqApp, fecho: SeqFecho, marca }, tr },
  professor: { j: 'j03', cenas: { salario: ProfSalario, vagas: ProfVagas, banca: ProfBanca, numero: ProfApp, oferta: oferta({ a: [AMB.brasa, AMB.agua, AMB.petroleo], pix: 'etiqueta', cartao: 'carne', corte: ['circulo', 'esquerda'], Heroi: ({ em, passar, concurso }) => <><Pc n="lousa" x={540} y={1060} w={940} em={em} chao={false}><Face w={940} t={0.24} h={0.5} tam={0.095} cor="#FFF9EA"><span>Seu nome</span><span style={{ color: '#FFD27A' }}>na lista</span></Face></Pc><Capi pose="boas_vindas" x={780} y={1450} t={480} em={passar} /><Obj nome="icone_medalha" x={280} y={1480} tamanho={280} em={concurso} de="gira" /></> }), fecho: ProfFecho, marca }, tr },
  sessenta: { j: 'j04', cenas: { sessenta: SesGancho, quarenta: SesQuarenta, metade: SesMetade, trilha: SesTrilha, oferta: oferta({ a: [AMB.pessego, AMB.petroleo, AMB.agua], pix: 'moeda', cartao: 'maquina', corte: ['desce', 'circulo'], Heroi: ({ em, passar, concurso }) => <><Pc n="peso_laranja" x={540} y={1160} w={760} em={em} de="cima"><Face w={760} t={0.4} h={0.46} tam={0.3} cor="#fff">60</Face></Pc><Capi pose="incentivando" x={850} y={1440} t={420} em={passar} /><Obj nome="icone_especificos_cargo" x={220} y={1470} tamanho={270} em={concurso} de="gira" /></> }), fecho: SesFecho, marca }, tr },
};
