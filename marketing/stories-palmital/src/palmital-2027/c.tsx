// Vídeos 9–13: errou (bumerangue), saúde (visitas), dígrafo (ímã), cinco questões (dominós) e oxítona (marreta).
import { CenaMarcaSite } from '../comum';
import { chicote, luzQuente } from '../mundos/kit';
import { AMB, app, AvisoMarca, banca, Capi, CLAMP, Corte, Efeito, Explosao, Face, fecho, fonte, Img, interpolate, M, mola, Obj, oferta, Palquinho, Pc, type PropsCena, quando, React, staticFile, Titulo, useCurrentFrame, useVideoConfig, vai } from './kit';

const P = (n: string) => staticFile(`img/palmital27/${n}.png`);
const frase: React.CSSProperties = { position: 'absolute', left: 60, right: 60, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1.05 };
const heroi = (pose: 'boas_vindas' | 'celebrando' | 'incentivando' | 'estudando', o1: Parameters<typeof Obj>[0]['nome'], o2: Parameters<typeof Obj>[0]['nome']): React.FC<{ em: number; passar: number; concurso: number }> => function H({ em, passar, concurso }) {
  return <><Capi pose={pose} x={540} y={1140} t={820} em={em} /><Obj nome={o1} x={205} y={1480} tamanho={280} em={passar} de="gira" /><Obj nome={o2} x={875} y={1480} tamanho={280} em={concurso} de="gira" /></>;
};

/* 9 · O erro que volta --------------------------------------------------------------------------------- */
const ErrGancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const q = quando(a, 'melhor') - 6;
  // o bumerangue sai da mão da Capi, dá a volta e retorna
  const t = interpolate(f, [-4, a.fim - 4], [0, 1], CLAMP);
  const ang = t * Math.PI * 2 - Math.PI / 2;
  const x = 560 + Math.cos(ang + Math.PI) * 330, y = 1010 - Math.sin(ang) * -250;
  const e = 0.75 + 0.45 * Math.sin(t * Math.PI);
  return (
    <Palquinho a={AMB.brasa} raios={1700}>
      <Titulo texto="Errou / *a questão?*" em={-12} sai={q} tamanho={148} faixa={M.petroleo} />
      <Titulo texto="Melhor agora / *que na prova.*" em={q + 4} tamanho={124} faixa={M.petroleo} />
      <Capi pose="incentivando" x={540} y={1380} t={720} em={-26} />
      {[3, 2, 1, 0].map((k) => { const tt = Math.max(0, t - k * 0.022); const an = tt * Math.PI * 2 - Math.PI / 2; const w = 430 * e; return <div key={k} style={{ position: 'absolute', left: 560 + Math.cos(an + Math.PI) * 330 - w / 2, top: 1010 + Math.sin(an) * 250 - w / 2, width: w, height: w, opacity: k ? 0.22 / k : 1, transform: `rotate(${(f - k * 2) * 21}deg)` }}><Img src={P('bumerangue')} style={{ width: w, height: w, objectFit: 'contain' }} /></div>; })}
      <div style={{ position: 'absolute', left: x - 95, top: y - 95 }}><Img src={staticFile('img/marca3d/icone_erro.png')} style={{ width: 190, height: 190, filter: 'drop-shadow(0 14px 14px rgba(40,10,0,0.4))' }} /></div>
      <Efeito nome="whoosh" em={0} volume={0.45} /><Efeito nome="whoosh" em={q} volume={0.35} />
      <AvisoMarca />
    </Palquinho>
  );
};
const ErrVolta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ds = [['1', 'um'], ['3', 'tres'], ['7', 'sete'], ['15', 'quinze']] as const;
  const em = ds.map(([, k]) => quando(a, k) - 6);
  const pos = [[285, 890], [795, 890], [285, 1385], [795, 1385]];
  let bx = -200, by = 600;
  em.forEach((e, i) => { const de = i ? pos[i - 1] : [-200, 600]; const t = vai(f, e - 9, 10, (k) => k); if (f >= e - 9) { bx = de[0] + (pos[i][0] - de[0]) * t; by = de[1] + (pos[i][1] - de[1]) * t - Math.sin(t * Math.PI) * 70; } });
  const foi = f > em[3] + 14;
  return (
    <Palquinho a={AMB.agua}>
      <Titulo texto="A questão errada / *volta pra você.*" em={a.ini - 9} tamanho={112} claro />
      {ds.map(([d], i) => { const w = 490; const bate = f >= em[i] ? Math.sin(Math.min(1, (f - em[i]) / 11) * Math.PI) : 0; const m = mola(f, fps, a.ini - 8 + i * 3, { damping: 13, stiffness: 130 }); return (
        <div key={d} style={{ position: 'absolute', left: pos[i][0] - w / 2, top: pos[i][1] - w / 2 + (1 - m) * 1200, width: w, height: w, transform: `scale(${1 + bate * 0.12}) rotate(${Math.sin(f / 26 + i) * 1.5}deg)` }}>
          <Img src={P(f >= em[i] ? 'tecla_laranja' : 'tecla_creme')} style={{ width: w, height: w, objectFit: 'contain', filter: 'drop-shadow(0 24px 22px rgba(0,60,66,0.28))' }} />
          <Face w={w} t={0.16} h={0.68} tam={0.4} cor={f >= em[i] ? '#fff' : M.petroleo}><span>{d}</span><span style={{ fontSize: w * 0.12 }}>{d === '1' ? 'dia' : 'dias'}</span></Face>
        </div>); })}
      {foi ? null : <Img src={P('bumerangue')} style={{ position: 'absolute', left: bx - 10, top: by - 300, width: 260, height: 260, objectFit: 'contain', transform: `rotate(${f * 24}deg)`, filter: 'drop-shadow(0 20px 16px rgba(0,40,45,0.35))' }} />}
      {em.map((e) => <Efeito key={e} nome="pop" em={e} volume={0.45} />)}
      <AvisoMarca claro />
    </Palquinho>
  );
};
const ErrSabe = app({ titulo: 'Até você saber / *de verdade.*', tam: 116, a: AMB.turquesa, telas: [['jan-revisao', null], ['jan-acerto', 'quando']], ets: [['icone_revisao', 'Revisão automática', 'para'], ['icone_acerto', 'Até você acertar', 'quando']] });
const ErrProva: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const s = quando(a, 'sem') - 6;
  return (
    <Palquinho a={AMB.pessego} raios={1600}>
      <Titulo texto="Chegue na prova / *sem repetir o erro.*" em={a.ini - 9} tamanho={104} claro />
      <Capi pose="celebrando" x={540} y={1200} t={860} em={a.ini - 9} />
      <Obj nome="icone_erro" x={205} y={1520} tamanho={270} em={a.ini} sai={s} de="gira" /><Obj nome="icone_acerto" x={205} y={1520} tamanho={320} em={s + 3} de="gira" />
      <Explosao em={s + 5} x={205} y={1520} n={18} raio={300} />
      <Efeito nome="ding" em={s + 4} volume={0.45} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const ErrFecho = fecho({ titulo: 'Erre no app, / *não na prova.*', a: AMB.petroleo, tam: 116, Heroi: function H({ em }) { return <><Pc n="bumerangue" x={300} y={1080} w={480} em={em} de="gira" chao={false} /><Capi pose="boas_vindas" x={690} y={1180} t={640} em={em + 4} /></>; } });

/* 10 · Agente de saúde ------------------------------------------------------------------------------------ */
const SauSalario: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ag = quando(a, 'agente') - 8;
  const m = mola(f, fps, -16, { damping: 12, stiffness: 120 });
  return (
    <Palquinho a={AMB.agua} raios={1500} yr={1300}>
      <Titulo texto="Agente Comunitário / *de Saúde ganha:*" em={-12} tamanho={100} claro />
      <div style={{ ...frase, top: 640, color: M.laranja, transform: `scale(${m})` }}><span style={{ fontSize: 110, color: M.petroleo, verticalAlign: 'top' }}>R$ </span><span style={{ fontSize: 300, lineHeight: 0.9, letterSpacing: -6 }}>3.242</span></div>
      <div style={{ ...frase, top: 920, fontSize: 78, color: M.petroleo }}>por mês</div>
      <Pc n="bolsa_saude" x={360} y={1400} w={700} em={-26} flutua={0.4} />
      <Capi pose="explicando" x={820} y={1480} t={520} em={ag} />
      <Efeito nome="ding" em={2} volume={0.42} /><Efeito nome="pop" em={ag} volume={0.38} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const SauVagas: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pr = quando(a, 'prova') - 8;
  const cam = interpolate(f, [a.ini - 8, pr + 8], [0, 1], CLAMP);
  return (
    <Palquinho a={AMB.noite} raios={1500}>
      <Titulo texto="São / *6 vagas.*" em={a.ini - 9} sai={pr} tamanho={150} />
      <Titulo texto="A prova é dia / *21 de fevereiro.*" em={pr + 4} tamanho={116} />
      {Array.from({ length: 6 }, (_, i) => { const w = 350; const m = mola(f, fps, a.ini - 9 + i * 4, { damping: 11, stiffness: 160 }); return <Img key={i} src={P('casinha')} style={{ position: 'absolute', left: 540 + ((i % 3) - 1) * 325 - w / 2, top: 690 + Math.floor(i / 3) * 360 + Math.max(0, 1 - m) * 900, width: w, height: w, objectFit: 'contain', transform: `scale(${m})`, filter: `drop-shadow(0 0 ${30 + 14 * Math.sin(f / 9 + i)}px rgba(255,190,100,0.45))` }} />; })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1690, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.14)' }} />
      <div style={{ position: 'absolute', left: -380 + cam * 760, top: 1400, width: 380, height: 380, transform: `translateY(${Math.sin(f / 3) * 3}px)` }}><Img src={P('bicicleta')} style={{ width: 380, height: 380, objectFit: 'contain' }} /></div>
      <Obj nome="icone_calendario" x={830} y={1540} tamanho={330} em={pr + 2} de="zoom" />
      <Efeito nome="pop" em={a.ini - 4} volume={0.42} /><Efeito nome="pop" em={a.ini + 12} volume={0.35} /><Efeito nome="ding" em={pr + 4} volume={0.45} />
      <AvisoMarca />
    </Palquinho>
  );
};
const SauBanca = banca({ a: AMB.brasa, t2: 'Estude pelas / *questões da FAU.*', k2: 'entao', pose: 'incentivando' });
const SauApp = app({ titulo: 'No app / *Fuse Aprova:*', a: AMB.marfim, telas: [['jan-questao-selo', null], ['jan-acerto', 'todas']], ets: [['icone_acerto', '+14 mil questões', 'catorze'], ['icone_dica', 'Todas explicadas', 'todas']] });
const SauFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="bolsa_saude" x={320} y={1180} w={540} em={em} flutua={0.4} /><Capi pose="celebrando" x={750} y={1180} t={600} em={em + 4} /></> });

/* 11 · Qual não tem dígrafo --------------------------------------------------------------------------------- */
const LETRA: React.FC<{ t: string; x: number; y: number; w: number; quente?: boolean; rot?: number }> = ({ t, x, y, w, quente, rot = 0 }) => <div style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, height: w, transform: `rotate(${rot}deg)` }}><Img src={P(quente ? 'tecla_laranja' : 'tecla_creme')} style={{ width: w, height: w, objectFit: 'contain', filter: 'drop-shadow(0 16px 14px rgba(0,20,25,0.32))' }} /><Face w={w} t={0.16} h={0.68} tam={0.5} cor={quente ? '#fff' : M.petroleo}>{t}</Face></div>;
const PAL: [string, string, number[]][] = [['EQUIPE', 'equipe', [1, 2]], ['BLOCO', 'bloco', []], ['PESSOAS', 'pessoas', [2, 3]], ['TERRA', 'terra', [2, 3]], ['CHUVAS', 'chuvas', [0, 1]]];
const DigPergunta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const q = quando(a, 'qual') - 7;
  return (
    <Palquinho a={AMB.turquesa}>
      <Titulo texto="Essa caiu / *na prova da FAU.*" em={-12} sai={q} tamanho={112} />
      <Titulo texto="Qual palavra / *NÃO tem dígrafo?*" em={q + 4} tamanho={110} />
      {PAL.map(([p, k], i) => { const e = i === 0 ? -24 : quando(a, k) - 8; const passo = 142; return p.split('').map((l, j) => { const m = mola(f, fps, e + j * 1.3, { damping: 12, stiffness: 160 }); return f < e ? null : <div key={`${p}${j}`} style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - m) * -900}px)` }}><LETRA t={l} x={540 + (j - (p.length - 1) / 2) * passo} y={735 + i * 205 + Math.sin(f / 16 + j + i) * 4} w={172} rot={(1 - m) * 40 + Math.sin(i * 3 + j * 2) * 2} /></div>; }); })}
      {PAL.slice(1).map(([p, k]) => <Efeito key={p} nome="pop" em={quando(a, k) - 3} volume={0.4} />)}<Efeito nome="whoosh" em={q} volume={0.35} />
      <AvisoMarca />
    </Palquinho>
  );
};
const DigResposta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = quando(a, 'be') - 5, l = quando(a, 'ele') - 5, o = quando(a, 'outras') - 9, jun = quando(a, 'fazem') - 6;
  const pulo = (t: number) => Math.sin(interpolate(f, [t, t + 14], [0, Math.PI], CLAMP)) * -95;
  const j = vai(f, jun, 9);
  const treme = f > jun + 9 ? Math.exp(-(f - jun - 9) / 8) * Math.sin(f * 1.6) * 9 : 0;
  return (
    <Palquinho a={AMB.brasa} raios={1700}>
      <Titulo texto="A resposta / *é BLOCO.*" em={a.ini - 9} tamanho={138} faixa={M.petroleo} />
      {'BLOCO'.split('').map((c, i) => { const m = mola(f, fps, a.ini - 8 + i * 2, { damping: 11, stiffness: 150 }); return <LETRA key={i} t={c} x={540 + (i - 2) * 196} y={1000 + (i === 0 ? pulo(b) : i === 1 ? pulo(l) : 0) + (1 - m) * 1100} w={240} quente={i < 2 && f >= (i ? l : b)} />; })}
      <div style={{ ...frase, top: 1190, fontSize: 70, color: '#fff', opacity: vai(f, l + 4) }}>você ouve o <span style={{ color: '#FFD27A' }}>B</span> e o <span style={{ color: '#FFD27A' }}>L</span></div>
      <Capi pose="celebrando" x={540} y={1530} t={480} em={a.ini + 2} />
      <Explosao em={a.ini} x={540} y={1000} n={22} raio={560} />
      <Corte em={o} tipo="sobe">
        <Palquinho a={AMB.petroleo}>
          <Titulo texto="Nas outras, / *um som só.*" em={o + 1} tamanho={128} />
          {[['QU', 'equipe'], ['SS', 'pessoas'], ['RR', 'terra'], ['CH', 'chuvas']].map(([p, k], i) => { const cx = i % 2 ? 800 : 280, cy = 900 + Math.floor(i / 2) * 430; const m = mola(f, fps, o + i * 3, { damping: 12, stiffness: 140 }); return (
            <div key={p} style={{ position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `translateX(${treme * (i % 2 ? -1 : 1)}px) scale(${m})` }}>
              <LETRA t={p[0]} x={cx - 120 + j * 22} y={cy} w={212} quente={j > 0.9} /><LETRA t={p[1]} x={cx + 120 - j * 22} y={cy} w={212} quente={j > 0.9} />
              <div style={{ position: 'absolute', left: cx - 240, width: 480, top: cy + 112, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 58, color: '#fff' }}>{k}</div>
            </div>); })}
          <Pc n="ima" x={540} y={1610} w={300} em={jun - 12} giro={180} flutua={0.4} chao={false} />
        </Palquinho>
      </Corte>
      <Efeito nome="ding" em={a.ini} volume={0.45} /><Efeito nome="pop" em={b} volume={0.45} /><Efeito nome="pop" em={l} volume={0.45} /><Efeito nome="whoosh" em={o} volume={0.35} /><Efeito nome="pop" em={jun + 8} volume={0.6} />
      <AvisoMarca />
    </Palquinho>
  );
};
const DigBanca = banca({ a: AMB.pessego, t1: 'Essa já caiu / *numa prova da FAU.*', t2: 'É a banca do / *concurso de Palmital.*', k2: 'mesma', ano: 'Janiópolis, 2024', pose: 'estudando' });
const DigApp = app({ titulo: 'Treine com as / *questões da banca.*', tam: 104, a: AMB.agua, telas: [['jan-questao-selo', null], ['jan-marcada', 'banca'], ['jan-acerto', 've']], ets: [['icone_livro_portugues', 'Questões da FAU', 'questoes'], ['icone_dica', 'Explicação na hora', 've']] });
const DigFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="tecla_laranja" x={270} y={1010} w={380} em={em} de="cima" chao={false}><Face w={380} t={0.16} h={0.68} tam={0.5} cor="#fff">B</Face></Pc><Pc n="tecla_creme" x={340} y={1340} w={380} em={em + 3} de="baixo"><Face w={380} t={0.16} h={0.68} tam={0.5}>L</Face></Pc><Capi pose="celebrando" x={745} y={1190} t={620} em={em + 4} /></> });

/* 12 · Cinco questões --------------------------------------------------------------------------------------- */
const Dominos: React.FC<{ inicio: number; n?: number; passo?: number; textos?: string[]; y?: number; w?: number }> = ({ inicio, n = 5, passo = 7, textos, y = 1200, w = 400 }) => {
  const f = useCurrentFrame();
  const d = w * 0.53;
  return <>{Array.from({ length: n }, (_, i) => { const t = interpolate(f, [inicio + i * passo, inicio + i * passo + 9], [0, 1], { ...CLAMP, easing: (k) => k * k }); const ult = i === n - 1; const ang = t * (ult ? 20 : 17); return <div key={i} style={{ position: 'absolute', left: 490 + (i - (n - 1) / 2) * d - w / 2, top: y - w / 2, width: w, height: w, transformOrigin: '60% 92%', transform: `rotate(${ang}deg)` }}><Img src={P('domino')} style={{ width: w, height: w, objectFit: 'contain', filter: `drop-shadow(0 18px 16px rgba(0,20,25,0.32))` }} /><Face w={w} t={0.2} h={0.6} tam={0.3} cor={t > 0.5 ? M.laranja : M.petroleo}>{textos?.[i] ?? i + 1}</Face></div>; })}</>;
};
const CinGancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const l = quando(a, 'licao') - 6, s = quando(a, 'so') - 8;
  return (
    <Palquinho a={AMB.pessego} raios={1600}>
      <Titulo texto="Só 5 questões / *por lição.*" em={-12} tamanho={124} claro />
      <Dominos inicio={4} y={960} w={345} />
      <Capi pose="incentivando" x={540} y={1470} t={600} em={l - 14} />
      <Obj nome="icone_acerto" x={860} y={1500} tamanho={260} em={s} de="gira" />
      {[6, 13, 20, 27, 34].map((t) => <Efeito key={t} nome="pop" em={t} volume={0.4} />)}<Efeito nome="ding" em={s + 2} volume={0.4} />
      <AvisoMarca claro />
    </Palquinho>
  );
};
const CinCaminho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = [['icone_livro_portugues', 'Português', 'portugues'], ['icone_matematica', 'Matemática', 'matematica'], ['icone_conhecimentos_gerais', 'Conh. Gerais', 'conhecimentos'], ['icone_especificos_cargo', 'Seu cargo', 'materias']] as const;
  const pts = [[300, 1600], [770, 1390], [310, 1170], [770, 950]];
  const cam = interpolate(f, ms.map(([, , k]) => quando(a, k) - 4).flatMap((t) => [t - 9, t]), [0, 0, 0, 1, 1, 2, 2, 3].map((v) => v), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const i0 = Math.min(3, Math.floor(cam)), i1 = Math.min(3, i0 + 1), fr = cam - i0;
  const cx = pts[i0][0] + (pts[i1][0] - pts[i0][0]) * fr, cy = pts[i0][1] + (pts[i1][1] - pts[i0][1]) * fr - Math.sin(fr * Math.PI) * 170;
  return (
    <Palquinho a={AMB.turquesa}>
      <Titulo texto="Terminou uma, / *abre a próxima.*" em={a.ini - 9} tamanho={116} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><path d={`M${pts[0].join(' ')} C 640 1600, 560 1390, ${pts[1].join(' ')} C 1040 1390, 560 1220, ${pts[2].join(' ')} C 40 1130, 480 950, ${pts[3].join(' ')}`} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={34} strokeLinecap="round" strokeDasharray="4 62" /></svg>
      {ms.map(([n, t, k], i) => { const e = quando(a, k) - 8; const m = mola(f, fps, a.ini - 8 + i * 4, { damping: 12, stiffness: 140 }); const on = f >= e; const b = on ? Math.sin(Math.min(1, (f - e) / 12) * Math.PI) : 0; const dir = pts[i][0] < 540; return (
        <React.Fragment key={n}>
          <div style={{ position: 'absolute', left: pts[i][0] - 130, top: pts[i][1] - 130, width: 260, height: 260, borderRadius: '50%', background: on ? '#FFF6EE' : 'rgba(255,246,238,0.28)', boxShadow: on ? '0 14px 0 #C9D9D5, 0 34px 40px rgba(0,20,25,0.35)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${m * (1 + b * 0.16)})` }}><Img src={staticFile(`img/marca3d/${n}.png`)} style={{ width: 185, height: 185, objectFit: 'contain', filter: on ? 'none' : 'grayscale(1) opacity(0.55)' }} /></div>
          <div style={{ position: 'absolute', left: dir ? pts[i][0] + 155 : undefined, right: dir ? undefined : 1080 - pts[i][0] + 155, top: pts[i][1] - 36, fontFamily: fonte.display, fontWeight: 800, fontSize: 66, lineHeight: 1, color: '#fff', whiteSpace: 'nowrap', opacity: vai(f, e) }}>{t}</div>
        </React.Fragment>); })}
      <Img src={staticFile('img/marca3d/mascote_celebrando.png')} style={{ position: 'absolute', left: cx - 120, top: cy - 330, width: 240, height: 240, objectFit: 'contain', filter: 'drop-shadow(0 16px 14px rgba(0,20,25,0.4))' }} />
      {ms.map(([n, , k]) => <Efeito key={n} nome="pop" em={quando(a, k) - 5} volume={0.42} />)}
      <AvisoMarca />
    </Palquinho>
  );
};
const CinAula = app({ titulo: 'Não lembra / *do assunto?*', tam: 124, a: AMB.marfim, lado: 'esquerda', telas: [['jan-questao', null], ['jan-tema', 'tem']], ets: [['icone_dica', 'Explicação rápida', 'explicacao'], ['icone_relogio', 'Antes de responder', 'antes']] });
const CinChegada: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const v = quando(a, 'vinte') - 7, p = quando(a, 'prova') - 6;
  const z = interpolate(f, [a.ini - 10, a.fim], [0.86, 1.05], CLAMP);
  return (
    <Palquinho a={AMB.brasa} raios={1900} yr={1300}>
      <Titulo texto="No fim da trilha, / *a prova.*" em={a.ini - 9} tamanho={122} faixa={M.petroleo} />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 80%', transform: `scale(${z})` }}>
        <Pc n="arco_chegada" x={540} y={1180} w={930} em={a.ini - 10} flutua={0}><Face w={930} t={0.1} h={0.2} tam={0.11} cor="#fff" style={{ opacity: vai(f, v) }}>21 FEV</Face></Pc>
        <Capi pose="celebrando" x={540} y={1380} t={520} em={p} />
      </div>
      <Explosao em={v} x={540} y={900} n={26} raio={560} />
      <Efeito nome="whoosh" em={a.ini - 9} volume={0.35} /><Efeito nome="ding" em={v} volume={0.48} />
      <AvisoMarca />
    </Palquinho>
  );
};
const CinFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: function H({ em }) { return <><Dominos inicio={em + 12} y={910} w={335} /><Capi pose="incentivando" x={540} y={1300} t={540} em={em + 4} /></>; } });

/* 13 · A força na última sílaba ------------------------------------------------------------------------------ */
const OPS = [['Cúpula', 'A'], ['Logísticas', 'B'], ['Intercâmbio', 'C'], ['Paraná', 'D'], ['Polícia', 'E']];
const OxiPergunta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const q = quando(a, 'qual') - 7;
  return (
    <Palquinho a={AMB.noite} raios={1500}>
      <Titulo texto="Essa caiu / *na prova da FAU.*" em={-12} sai={q} tamanho={112} />
      <Titulo texto="Qual palavra / *é oxítona?*" em={q + 4} tamanho={134} />
      {OPS.map(([t, l], i) => { const m = mola(f, fps, -22 + i * 5, { damping: 14, stiffness: 120 }); const onda = f > q ? Math.sin(interpolate(f, [q + 6 + i * 9, q + 20 + i * 9], [0, Math.PI], CLAMP)) : 0; return <div key={t} style={{ position: 'absolute', left: 90 + (1 - m) * (i % 2 ? 1100 : -1100), top: 660 + i * 190, width: 900, height: 158, transform: `scale(${1 + onda * 0.05})` }}><div style={{ position: 'absolute', inset: 0, borderRadius: 46, background: 'linear-gradient(180deg, #FFFFFF, #FFF1E2)', boxShadow: '0 12px 0 #D9C3A6, 0 34px 40px rgba(0,8,14,0.45)' }} /><Img src={P('tecla_laranja')} style={{ position: 'absolute', left: 16, top: -6, width: 168, height: 168, objectFit: 'contain' }} /><div style={{ position: 'absolute', left: 16, top: -6, width: 168, height: 168 }}><Face w={168} t={0.16} h={0.68} tam={0.46} cor="#fff">{l}</Face></div><div style={{ position: 'absolute', left: 220, top: 0, height: 150, display: 'flex', alignItems: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 86, color: M.petroleo }}>{t}</div></div>; })}
      <Efeito nome="whoosh" em={0} volume={0.3} /><Efeito nome="whoosh" em={q} volume={0.35} />
      <AvisoMarca />
    </Palquinho>
  );
};
const OxiResposta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bate = quando(a, 'ultima') - 2;
  const g = interpolate(f, [bate - 16, bate - 7, bate, bate + 8], [0, 32, -44, -36], CLAMP);
  const dp = f - bate;
  const esm = dp >= 0 ? Math.exp(-dp / 7) * 0.3 : 0;
  return (
    <Palquinho a={AMB.turquesa} raios={1800} yr={1250}>
      <Titulo texto="A resposta / *é Paraná.*" em={a.ini - 9} tamanho={134} />
      {['PA', 'RA', 'NÁ'].map((s, i) => { const m = mola(f, fps, a.ini - 8 + i * 4, { damping: 11, stiffness: 150 }); const ult = i === 2; const w = ult ? 380 : 335; const quente = ult && dp >= 0; return <div key={s} style={{ position: 'absolute', left: 200 + i * 300 - w / 2 + (ult ? 15 : 0), top: 1400 - w / 2 + (1 - m) * 1100 - (ult ? 20 : 0) + (!ult && dp >= 0 ? -Math.sin(Math.min(1, dp / 13) * Math.PI) * (40 + i * 40) : 0), width: w, height: w, transformOrigin: '50% 100%', transform: ult ? `scale(${1 + esm * 0.6}, ${1 - esm})` : undefined }}><Img src={P(quente ? 'tecla_laranja' : 'tecla_creme')} style={{ width: w, height: w, objectFit: 'contain', filter: 'drop-shadow(0 26px 22px rgba(0,20,25,0.38))' }} /><Face w={w} t={0.16} h={0.68} tam={0.36} cor={quente ? '#fff' : M.petroleo}>{s}</Face></div>; })}
      <Explosao em={bate} x={815} y={1210} n={26} raio={460} />
      <div style={{ position: 'absolute', left: 271, top: 655, width: 560, height: 560, transformOrigin: '8% 92%', transform: `translateX(${(1 - mola(f, fps, a.ini, { damping: 14 })) * -900}px) rotate(${-g}deg)` }}><Img src={P('marreta')} style={{ width: 560, height: 560, objectFit: 'contain', transform: 'scaleX(-1)', filter: 'drop-shadow(0 26px 22px rgba(0,20,25,0.38))' }} /></div>
      <div style={{ ...frase, top: 1660, fontSize: 72, color: '#fff', opacity: vai(f, bate + 2) }}>a força está no <span style={{ color: '#FFB25E' }}>NÁ</span></div>
      <Efeito nome="whoosh" em={bate - 9} volume={0.45} /><Efeito nome="pop" em={bate} volume={0.75} /><Efeito nome="ding" em={bate + 2} volume={0.4} />
      <AvisoMarca />
    </Palquinho>
  );
};
const OxiBanca = banca({ a: AMB.pessego, t1: 'Caiu em / *Pinhalão, 2025.*', t2: 'E a FAU faz a / *prova de Palmital.*', k2: 'prova', ano: 'Pinhalão, 2025' });
const OxiApp = app({ titulo: 'Mais de 14 mil / *questões da FAU.*', tam: 108, a: AMB.agua, lado: 'esquerda', telas: [['jan-questao', null], ['jan-marcada', 'catorze'], ['jan-acerto', 'todas']], ets: [['icone_acerto', '+14 mil questões', 'catorze'], ['icone_dica', 'Todas explicadas', 'todas']] });
const OxiFecho = fecho({ titulo: 'Sua primeira lição: / *ainda hoje.*', a: AMB.petroleo, Heroi: ({ em }) => <><Pc n="marreta" x={320} y={1120} w={540} em={em} de="gira" chao={false} /><Capi pose="boas_vindas" x={735} y={1190} t={620} em={em + 4} /></> });

const marca = CenaMarcaSite;
export const C = {
  errou: { j: 'j11', cenas: { errou: ErrGancho, volta: ErrVolta, sabe: ErrSabe, prova: ErrProva, oferta: oferta({ a: [AMB.petroleo, AMB.brasa, AMB.agua], pix: 'moeda', cartao: 'cofrinho', corte: ['direita', 'desce'], Heroi: heroi('boas_vindas', 'icone_revisao', 'icone_medalha') }), fecho: ErrFecho, marca }, tr: [chicote(), luzQuente()] },
  saude: { j: 'j12', cenas: { salario: SauSalario, vagas: SauVagas, banca: SauBanca, numero: SauApp, oferta: oferta({ a: [AMB.turquesa, AMB.petroleo, AMB.pessego], pix: 'numero', cartao: 'maquina', corte: ['sobe', 'esquerda'], Heroi: heroi('celebrando', 'icone_especificos_cargo', 'icone_coroa_acesso') }), fecho: SauFecho, marca }, tr: [luzQuente(), chicote()] },
  digrafo: { j: 'j15', cenas: { pergunta: DigPergunta, resposta: DigResposta, banca: DigBanca, app: DigApp, oferta: oferta({ a: [AMB.brasa, AMB.turquesa, AMB.petroleo], pix: 'letreiro', cartao: 'letreiro', corte: ['circulo', 'direita'], Heroi: heroi('estudando', 'icone_livro_portugues', 'icone_medalha') }), fecho: DigFecho, marca }, tr: [chicote(), luzQuente()] },
  cinco: { j: 'j13', cenas: { cinco: CinGancho, caminho: CinCaminho, aula: CinAula, chegada: CinChegada, oferta: oferta({ a: [AMB.agua, AMB.petroleo, AMB.turquesa], pix: 'etiqueta', cartao: 'moedas', corte: ['desce', 'circulo'], Heroi: heroi('incentivando', 'icone_acerto', 'icone_coroa_acesso') }), fecho: CinFecho, marca }, tr: [luzQuente(), chicote()] },
  oxitona: { j: 'j16', cenas: { pergunta: OxiPergunta, resposta: OxiResposta, banca: OxiBanca, numero: OxiApp, oferta: oferta({ a: [AMB.petroleo, AMB.agua, AMB.brasa], pix: 'moeda', cartao: 'carne', corte: ['esquerda', 'sobe'], Heroi: heroi('celebrando', 'icone_livro_portugues', 'icone_alvo') }), fecho: OxiFecho, marca }, tr: [chicote(), luzQuente()] },
};
