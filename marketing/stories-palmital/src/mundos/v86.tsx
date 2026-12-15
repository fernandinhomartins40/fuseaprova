// v86 "Baixe o aplicativo": para os alunos trocarem o navegador pelo app nativo (iPhone e Android).
// Identidade da marca (manchete com tarja, cores do app, celular realista, objetos 3D oficiais) com elementos novos:
// ícone do app em 3D com espessura, órbita de objetos em profundidade, passo a passo numerado que acende no tempo
// da voz e as duas lojas encenadas dentro do celular (busca digitando, botão que vira progresso e "Abrir").
import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { quando } from './kit';
import { AMB, Celular, cortina, Etiqueta, FundoMarca, M, type Nome3D, Obj, Titulo } from './marca';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });

/* Ícone do app em 3D: bloco com espessura (camadas), face com a Capi, reflexo que passa ------------- */
const IconeApp: React.FC<{ x: number; y: number; tamanho: number; em: number; pullback?: boolean }> = ({ x, y, tamanho, em, pullback }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 70 });
  const esc = pullback ? interpolate(m, [0, 1], [3.4, 1]) : 0.3 + 0.7 * m;
  const blur = pullback ? interpolate(m, [0, 0.7], [22, 0], CLAMP) : 0;
  const ry = (1 - m) * -200 + Math.sin(f / 38) * 16;
  const rx = 10 + Math.sin(f / 51) * 6;
  const raio = tamanho * 0.23;
  const brilho = (((f - em) % 110) / 110) * 220 - 60;
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho, perspective: 1800, filter: blur ? `blur(${blur}px)` : undefined, opacity: Math.min(1, m * 3) }}>
      <div style={{ position: 'absolute', left: tamanho * 0.1, right: tamanho * 0.1, bottom: -tamanho * 0.2, height: tamanho * 0.12, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', filter: 'blur(26px)' }} />
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `scale(${esc}) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${Math.sin(f / 26) * 10}px)` }}>
        {Array.from({ length: 16 }, (_, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: raio, background: i === 15 ? '#00262B' : `hsl(186, 100%, ${11 + i * 0.5}%)`, transform: `translateZ(${-(i + 1) * 2.4}px)` }} />
        ))}
        <div style={{ position: 'absolute', inset: 0, borderRadius: raio, overflow: 'hidden', boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.35)' }}>
          <Img src={staticFile('img/app/icone.png')} style={{ width: '100%', height: '100%', display: 'block' }} />
          <div style={{ position: 'absolute', top: -40, bottom: -40, left: `${brilho}%`, width: '28%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', transform: 'skewX(-18deg)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(255,255,255,0.22) 0%, transparent 40%)' }} />
        </div>
      </div>
    </div>
  );
};

/** Objetos 3D em órbita elíptica em volta do ícone: os de trás ficam menores e desfocados (profundidade). */
const Orbita: React.FC<{ em: number; cx: number; cy: number; itens: Nome3D[] }> = ({ em, cx, cy, itens }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em) return null;
  const m = mola(f, fps, em, { damping: 16, stiffness: 80 });
  return (
    <>
      {itens.map((nome, i) => {
        const a = (f - em) / 42 + (i / itens.length) * Math.PI * 2;
        const z = Math.sin(a); // 1 = frente
        const s = (0.62 + 0.38 * (z + 1) / 2) * m;
        const px = cx + Math.cos(a) * 420 * m;
        const py = cy + z * 120 - 40;
        const t = 190 * s;
        return (
          <Img key={nome} src={staticFile(`img/marca3d/${nome}.png`)} style={{ position: 'absolute', left: px - t / 2, top: py - t / 2, width: t, height: t, objectFit: 'contain', zIndex: z > 0 ? 3 : 1, filter: `blur(${z < 0 ? -z * 4 : 0}px) brightness(${0.75 + 0.25 * (z + 1) / 2}) drop-shadow(0 16px 18px rgba(0,0,0,0.3))`, transform: `rotate(${Math.cos(a) * 12}deg)` }} />
        );
      })}
    </>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const muito = quando(a, 'muito');
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Estude pelo / *aplicativo!*" em={a.ini - 8} sai={muito - 10} tamanho={118} />
      <Titulo texto="Muito mais / *fácil.*" em={muito} tamanho={124} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
        <IconeApp x={540} y={1160} tamanho={400} em={a.ini} pullback />
      </div>
      <Orbita em={quando(a, 'celular')} cx={540} cy={1160} itens={['icone_livro_portugues', 'icone_simulados', 'icone_revisao', 'icone_xp', 'icone_liga']} />
      <Obj nome="elemento_faisca" x={250} y={820} tamanho={120} em={muito + 2} />
      <Obj nome="elemento_faisca" x={850} y={1520} tamanho={100} em={muito + 6} />
      <Efeito nome="whoosh" em={a.ini} volume={0.45} />
      <Efeito nome="whoosh" em={quando(a, 'celular')} volume={0.3} />
      <Efeito nome="ding" em={muito + 2} volume={0.4} />
    </FundoMarca>
  );
};

const App: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const trilha = quando(a, 'trilha');
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="Abre num / *toque.*" em={a.ini} sai={trilha - 10} />
      <Titulo texto="Continua de / *onde parou.*" em={trilha} tamanho={104} />
      <Celular
        modelo="cel-direita"
        x={320}
        y={1230}
        largura={430}
        em={a.ini - 6}
        de="esquerda"
        telas={[
          { em: 0, src: 'telas/real-inicio.png' },
          { em: trilha, src: 'telas/real-trilha.png' },
          { em: quando(a, 'revisoes'), src: 'telas/real-revisao.png' },
          { em: quando(a, 'simulados'), src: 'telas/real-simulado.png' },
        ]}
      />
      <Etiqueta icone="icone_play" texto="Num toque" em={quando(a, 'toque')} x={600} y={900} largura={440} />
      <Etiqueta icone="icone_inicio" texto="Tela cheia" em={quando(a, 'cheia')} x={600} y={1040} largura={440} />
      <Etiqueta icone="icone_acerto" texto="Sem navegador" em={quando(a, 'navegador')} x={600} y={1180} largura={440} />
      <Obj nome="icone_progresso" x={830} y={1480} tamanho={230} em={trilha + 4} de="baixo" brilho="rgba(255,214,140,0.35)" />
      {['toque', 'cheia', 'navegador'].map((k) => (
        <Efeito key={k} nome="pop" em={quando(a, k)} volume={0.3} />
      ))}
      <Efeito nome="whoosh" em={trilha} volume={0.35} />
    </FundoMarca>
  );
};

/* Passo a passo numerado que acende no tempo da voz ---------------------------------------------- */
const Passos: React.FC<{ x: number; y: number; largura: number; passos: { em: number; t: string }[]; cor: string; ate?: number }> = ({ x, y, largura, passos, cor, ate }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {passos.map((p, i) => {
        if (f < p.em - 1) return null;
        const m = mola(f, fps, p.em, { damping: 13, stiffness: 150 });
        const prox = passos[i + 1]?.em ?? ate ?? Infinity;
        const ativo = f < prox;
        const feito = !ativo;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y + i * 190, width: largura, height: 160, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px 0 16px', boxSizing: 'border-box', borderRadius: 34, background: ativo ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.14)', border: `2px solid ${ativo ? '#fff' : 'rgba(255,255,255,0.28)'}`, boxShadow: ativo ? `0 26px 50px rgba(0,0,0,0.3), 0 0 60px ${cor}55` : '0 10px 24px rgba(0,0,0,0.15)', backdropFilter: 'blur(20px)', opacity: Math.min(1, m * 1.6), transform: `translateX(${(1 - m) * 200}px) scale(${(ativo ? 1.04 : 0.96) * (0.8 + 0.2 * m)})` }}>
            <div style={{ flex: 'none', width: 104, height: 104, borderRadius: 30, background: feito ? `linear-gradient(180deg, #3FD08A, #1E9E5E)` : `linear-gradient(180deg, ${M.laranjaVivo}, ${M.laranja})`, boxShadow: `inset 0 3px 0 rgba(255,255,255,0.4), 0 7px 0 ${feito ? '#14703F' : '#A8380B'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 68, color: '#fff', transform: `rotate(${(1 - m) * -40}deg)` }}>
              {feito ? '✓' : i + 1}
            </div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: ativo ? M.petroleo : '#fff' }}>{p.t}</div>
          </div>
        );
      })}
    </>
  );
};

/* Telas das lojas, encenadas (390×844, coordenadas da tela do celular) ------------------------- */
const Toque: React.FC<{ em: number; x: number; y: number }> = ({ em, x, y }) => {
  const t = useCurrentFrame() - em;
  if (t < -6 || t > 20) return null;
  const desce = interpolate(t, [-6, 0], [0, 1], CLAMP);
  const a = interpolate(t, [-6, 0, 20], [0, 0.85, 0], CLAMP);
  const s = interpolate(t, [0, 20], [0.7, 2], CLAMP);
  return (
    <>
      <div style={{ position: 'absolute', left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: 26, background: 'rgba(255,255,255,0.75)', border: '3px solid rgba(0,0,0,0.25)', opacity: a, transform: `scale(${t < 0 ? 1.3 - 0.3 * desce : s})` }} />
    </>
  );
};

const digitado = (texto: string, f: number, ini: number) => texto.slice(0, Math.max(0, Math.min(texto.length, Math.floor((f - ini) / 2))));

const APPS = ['#F2B544', '#5AC8A8', '#E86D5A', '#7C8CF0', '#4FB0E8', '#F28CB1', '#9BD35A', '#B48CF2', '#F5A05C', '#6FD0E0', '#E3E36B', '#8E9AA8'];
/** Tela inicial genérica com a loja em destaque. */
const Inicio: React.FC<{ loja: 'ios' | 'android' }> = ({ loja }) => {
  const f = useCurrentFrame();
  const pulsa = 1 + Math.sin(f / 6) * 0.04;
  const fundo = loja === 'ios' ? 'linear-gradient(170deg, #0E4F5A 0%, #1C7F86 45%, #F0A35E 100%)' : 'linear-gradient(170deg, #1B2A3A 0%, #2D5B6B 50%, #E07A3F 100%)';
  return (
    <div style={{ position: 'absolute', inset: 0, background: fundo, fontFamily: fonte.corpo }}>
      <div style={{ position: 'absolute', top: 14, left: 26, right: 26, display: 'flex', justifyContent: 'space-between', color: '#fff', fontWeight: 800, fontSize: 15 }}>
        <span>9:41</span>
        <span>●●● ▮</span>
      </div>
      <div style={{ position: 'absolute', top: 80, left: 24, right: 24, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', rowGap: 26, justifyItems: 'center' }}>
        {APPS.map((c, i) => (
          <div key={i} style={{ width: 62, height: 62, borderRadius: loja === 'ios' ? 15 : 31, background: c, opacity: 0.55, boxShadow: '0 4px 8px rgba(0,0,0,0.15)' }} />
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, transform: `scale(${pulsa})` }}>
        <div style={{ width: 96, height: 96, borderRadius: loja === 'ios' ? 24 : 48, background: loja === 'ios' ? 'linear-gradient(180deg, #3BA4FF, #1462F0)' : '#fff', boxShadow: '0 0 0 4px rgba(255,255,255,0.8), 0 12px 30px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {loja === 'ios' ? (
            <svg width="58" height="58" viewBox="0 0 58 58"><path d="M29 8 L12 46 M29 8 L46 46 M16 36 H42" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" /></svg>
          ) : (
            <svg width="56" height="56" viewBox="0 0 56 56"><path d="M12 6 L48 28 L12 50 Z" fill="#1E9E5E" /><path d="M12 6 L34 28 L12 50 Z" fill="#3FD08A" /></svg>
          )}
        </div>
        <div style={{ color: '#fff', fontWeight: 900, fontSize: 17, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{loja === 'ios' ? 'App Store' : 'Google Play'}</div>
      </div>
    </div>
  );
};

/** Busca na loja (tempos em quadros da cena, não da tela): digita, aparece o resultado com as capturas reais, o botão vira progresso e depois "Abrir". */
const Loja: React.FC<{ loja: 'ios' | 'android'; digita: number; obter: number; pronto: number }> = ({ loja, digita, obter, pronto }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ios = loja === 'ios';
  const busca = digitado('Fuse Aprova', f, digita);
  const achou = mola(f, fps, digita + 26, { damping: 18, stiffness: 120 });
  const prog = interpolate(f, [obter + 4, pronto - 4], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const estado = f < obter + 4 ? 'obter' : f < pronto - 4 ? 'baixando' : 'abrir';
  const azul = '#1A73E8';
  const verde = '#01875F';
  const rotulo = estado === 'abrir' ? (ios ? 'ABRIR' : 'Abrir') : ios ? 'OBTER' : 'Instalar';
  const botaoY = ios ? 236 : 300;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', fontFamily: fonte.corpo, color: '#1d1d1f' }}>
      <div style={{ position: 'absolute', top: 14, left: 26, right: 26, display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 15 }}>
        <span>9:41</span>
        <span>●●● ▮</span>
      </div>
      {ios ? <div style={{ position: 'absolute', top: 52, left: 20, fontWeight: 900, fontSize: 34 }}>Buscar</div> : null}
      <div style={{ position: 'absolute', top: ios ? 104 : 54, left: 18, right: 18, height: 46, borderRadius: ios ? 12 : 23, background: ios ? '#EEEEF0' : '#EEF1F4', display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', fontSize: 18, fontWeight: 700 }}>
        <svg width="20" height="20" viewBox="0 0 20 20"><circle cx="8" cy="8" r="6" stroke="#8A8A8E" strokeWidth="2.4" fill="none" /><path d="M13 13 L18 18" stroke="#8A8A8E" strokeWidth="2.4" strokeLinecap="round" /></svg>
        <span style={{ color: busca ? '#1d1d1f' : '#8A8A8E' }}>{busca || (ios ? 'Jogos, apps e mais' : 'Pesquisar apps e jogos')}</span>
        {f >= digita && busca.length < 11 && f % 16 < 9 ? <span style={{ width: 2, height: 22, background: azul, marginLeft: -8 }} /> : null}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: ios ? 172 : 124, opacity: achou, transform: `translateY(${(1 - achou) * 40}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px' }}>
          <Img src={staticFile('img/app/icone.png')} style={{ width: ios ? 66 : 74, height: ios ? 66 : 74, borderRadius: ios ? 15 : 18, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 900, fontSize: 19 }}>Fuse Aprova</div>
            <div style={{ fontSize: 14, color: '#6e6e73', fontWeight: 600 }}>{ios ? 'Preparatório para concurso' : 'Educação'}</div>
            {ios ? null : <div style={{ fontSize: 13, color: '#6e6e73', fontWeight: 600 }}>Grátis para alunos · Português</div>}
          </div>
          {ios ? <BotaoLoja ios rotulo={rotulo} estado={estado} prog={prog} cor={azul} /> : null}
        </div>
        {ios ? null : (
          <div style={{ margin: '16px 18px 0', height: 44, borderRadius: 22, background: estado === 'baixando' ? '#E6F3EE' : verde, color: estado === 'baixando' ? verde : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 17, position: 'relative', overflow: 'hidden' }}>
            {estado === 'baixando' ? <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${prog * 100}%`, background: 'rgba(1,135,95,0.22)' }} /> : null}
            <span style={{ position: 'relative' }}>{estado === 'baixando' ? `Instalando… ${Math.round(prog * 100)}%` : rotulo}</span>
          </div>
        )}
        <div style={{ display: 'flex', gap: 10, padding: '18px 18px 0' }}>
          {['01', '02', '04'].map((n) => (
            <Img key={n} src={staticFile(`img/app/loja-${n}.png`)} style={{ width: 112, height: 243, borderRadius: 14, objectFit: 'cover', boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }} />
          ))}
        </div>
      </div>
      <Toque em={obter} x={ios ? 330 : 195} y={botaoY} />
    </div>
  );
};

const BotaoLoja: React.FC<{ ios: boolean; rotulo: string; estado: string; prog: number; cor: string }> = ({ rotulo, estado, prog, cor }) =>
  estado === 'baixando' ? (
    <svg width="40" height="40" viewBox="0 0 40 40" style={{ margin: '0 20px' }}>
      <circle cx="20" cy="20" r="16" stroke="#E3E3E8" strokeWidth="4" fill="none" />
      <circle cx="20" cy="20" r="16" stroke={cor} strokeWidth="4" fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog} transform="rotate(-90 20 20)" strokeLinecap="round" />
      <rect x="15" y="15" width="10" height="10" rx="2" fill={cor} />
    </svg>
  ) : (
    <div style={{ padding: '7px 20px', borderRadius: 16, background: '#EEEEF0', color: cor, fontWeight: 900, fontSize: 16 }}>{rotulo}</div>
  );

const Iphone: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const abra = quando(a, 'abra');
  const loja = quando(a, 'istor') + 12;
  const buscar = quando(a, 'buscar');
  const obter = quando(a, 'obter');
  const pronto = quando(a, 'pronto');
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="No *iPhone*" em={a.ini} tamanho={124} />
      <Celular
        modelo="cel-frente"
        x={320}
        y={1240}
        largura={470}
        em={a.ini - 6}
        de="baixo"
        telas={[
          { em: 0, conteudo: <Inicio loja="ios" />, toque: [195, 518] },
          { em: loja, conteudo: <Loja loja="ios" digita={quando(a, 'digite') + 4} obter={obter} pronto={pronto} /> },
        ]}
      />
      <Passos x={590} y={840} largura={460} cor={M.laranjaVivo} ate={pronto} passos={[{ em: abra, t: 'Abra a App Store' }, { em: buscar, t: 'Busque Fuse Aprova' }, { em: obter, t: 'Toque em Obter' }]} />
      <Obj nome="icone_acerto" x={820} y={1490} tamanho={220} em={pronto} de="gira" brilho="rgba(63,208,138,0.4)" />
      <Efeito nome="pop" em={abra} volume={0.3} />
      <Efeito nome="pop" em={buscar} volume={0.3} />
      <Efeito nome="pop" em={obter} volume={0.35} />
      <Efeito nome="ding" em={pronto} volume={0.45} />
    </FundoMarca>
  );
};

const Android: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const abra = quando(a, 'abra');
  const loja = quando(a, 'plei') + 10;
  const pesquise = quando(a, 'pesquise');
  const instalar = quando(a, 'instalar');
  const pronto = instalar + 34;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="No *Android*" em={a.ini} tamanho={124} />
      <Celular
        modelo="cel-frente"
        x={760}
        y={1240}
        largura={470}
        em={a.ini - 6}
        de="baixo"
        telas={[
          { em: 0, conteudo: <Inicio loja="android" />, toque: [195, 518] },
          { em: loja, conteudo: <Loja loja="android" digita={pesquise + 6} obter={instalar} pronto={pronto} /> },
        ]}
      />
      <Passos x={30} y={840} largura={460} cor={'#3FD08A'} ate={pronto} passos={[{ em: abra, t: 'Abra a Google Play' }, { em: pesquise, t: 'Pesquise Fuse Aprova' }, { em: instalar, t: 'Toque em Instalar' }]} />
      <Obj nome="icone_acerto" x={250} y={1490} tamanho={220} em={pronto} de="gira" brilho="rgba(63,208,138,0.4)" />
      <Efeito nome="pop" em={abra} volume={0.3} />
      <Efeito nome="pop" em={pesquise} volume={0.3} />
      <Efeito nome="pop" em={instalar} volume={0.35} />
      <Efeito nome="ding" em={pronto} volume={0.45} />
    </FundoMarca>
  );
};

/* Entrar: a tela de login do app, digitando e-mail e senha --------------------------------------- */
const Login: React.FC<{ email: number; senha: number; entra: number }> = ({ email, senha, entra }) => {
  const f = useCurrentFrame();
  const e = digitado('voce@email.com', f, email);
  const pontos = Math.max(0, Math.min(8, Math.floor((f - senha) / 2)));
  const aperta = f >= entra && f < entra + 6;
  const campo = (rotulo: string, valor: string, foco: boolean) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontWeight: 800, fontSize: 15, color: '#2D2F36' }}>{rotulo}</div>
      <div style={{ height: 50, borderRadius: 14, border: `2px solid ${foco ? M.turquesa : '#E2DDD2'}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 17, fontWeight: 700, color: '#2D2F36' }}>{valor}</div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, background: M.marfim, fontFamily: fonte.corpo, padding: '90px 26px 0', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Img src={staticFile('img/logo-completa.webp')} style={{ width: 210, alignSelf: 'center', marginBottom: 20 }} />
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 32, color: M.petroleo }}>Entrar</div>
      {campo('E-mail', e, f >= email && f < senha)}
      {campo('Senha', '•'.repeat(pontos), f >= senha && f < entra)}
      <div style={{ marginTop: 14, height: 54, borderRadius: 16, background: M.laranjaVivo, boxShadow: aperta ? '0 0 0 #A8380B' : '0 5px 0 #A8380B', transform: `translateY(${aperta ? 5 : 0}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 20, letterSpacing: '0.04em' }}>ENTRAR</div>
    </div>
  );
};

const Entrar: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const email = quando(a, 'email');
  const senha = quando(a, 'senha');
  const entra = quando(a, 'usa');
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto="Mesmo e-mail, / *mesma senha.*" em={a.ini} claro tamanho={104} />
      <Celular
        modelo="cel-esquerda"
        x={540}
        y={1250}
        largura={420}
        em={a.ini - 6}
        de="zoom"
        sombra="rgba(0,60,66,0.35)"
        telas={[
          { em: 0, conteudo: <Login email={email - 6} senha={senha} entra={entra + 4} />, toque: [195, 470] },
          { em: Math.min(entra + 16, duracao - 20), src: 'telas/real-inicio.png' },
        ]}
      />
      <Obj nome="icone_cadeado" x={180} y={960} tamanho={210} em={senha - 4} de="gira" />
      <Obj nome="icone_perfil" x={900} y={1500} tamanho={210} em={email} de="baixo" />
      <Efeito nome="pop" em={email} volume={0.25} />
      <Efeito nome="pop" em={senha} volume={0.25} />
      <Efeito nome="whoosh" em={entra + 14} volume={0.3} />
    </FundoMarca>
  );
};

/* Fecho: o ícone 3D de novo, com as duas lojas ----------------------------------------------------- */
const SeloLoja: React.FC<{ em: number; y: number; acima: string; nome: string; icone: React.ReactNode }> = ({ em, y, acima, nome, icone }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 12, stiffness: 150 });
  const brilho = interpolate(f, [em + 10, em + 40], [-30, 130], CLAMP);
  if (f < em - 1) return null;
  return (
    <div style={{ position: 'absolute', top: y, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, m * 2), transform: `translateY(${(1 - m) * 120}px) scale(${0.8 + 0.2 * m})` }}>
      <div style={{ position: 'relative', overflow: 'hidden', width: 600, height: 150, borderRadius: 36, background: 'linear-gradient(180deg, #1F2328, #0B0D10)', border: '3px solid rgba(255,255,255,0.35)', boxShadow: '0 10px 0 #000, 0 30px 60px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 40px', boxSizing: 'border-box' }}>
        {icone}
        <div style={{ color: '#fff' }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 700, fontSize: 30, opacity: 0.85 }}>{acima}</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 62, lineHeight: 1 }}>{nome}</div>
        </div>
        <div style={{ position: 'absolute', top: -20, bottom: -20, left: `${brilho}%`, width: 80, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)', transform: 'skewX(-20deg)' }} />
      </div>
    </div>
  );
};

const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const procura = mola(f, fps, quando(a, 'fuzi'), { damping: 14 });
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Baixe / *agora!*" em={a.ini} tamanho={124} />
      <IconeApp x={540} y={990} tamanho={330} em={a.ini + 2} />
      <SeloLoja em={quando(a, 'aplicativo')} y={1250} acima="Baixe na" nome="App Store" icone={<svg width="70" height="70" viewBox="0 0 58 58"><path d="M29 8 L12 46 M29 8 L46 46 M16 36 H42" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" /></svg>} />
      <SeloLoja em={quando(a, 'aplicativo') + 6} y={1430} acima="Disponível no" nome="Google Play" icone={<svg width="70" height="70" viewBox="0 0 56 56"><path d="M12 6 L48 28 L12 50 Z" fill="#1E9E5E" /><path d="M12 6 L34 28 L12 50 Z" fill="#3FD08A" /></svg>} />
      <div style={{ position: 'absolute', top: 1640, width: '100%', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: '#fff', opacity: procura, transform: `translateY(${(1 - procura) * 30}px)` }}>
        Procure: <span style={{ color: M.ouro }}>Fuse Aprova</span>
      </div>
      <Efeito nome="whoosh" em={a.ini + 2} volume={0.4} />
      <Efeito nome="pop" em={quando(a, 'aplicativo')} volume={0.35} />
      <Efeito nome="pop" em={quando(a, 'aplicativo') + 6} volume={0.35} />
    </FundoMarca>
  );
};

export const V86 = {
  cenas: { gancho: Gancho, app: App, iphone: Iphone, android: Android, entrar: Entrar, fecho: Fecho, marca: CenaMarcaSite },
  transicoes: [cortina()],
};
