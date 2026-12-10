// v83 "Eu também posso" — identidade da marca (manchete com tarja, cores do app, Capi) com acabamento novo:
// celular realista, trilha de lições do app com a Capi pulando de nó em nó, cartão de acesso 3D que vira e mostra o preço.
import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { luzQuente, quando, SW } from './kit';
import { AMB, AvisoMarca, BotaoSite, Celular, Etiqueta, FundoMarca, M, Nome3D, Obj, Titulo } from './marca';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Tela de bloqueio com as notificações do grupo da família (390×844). */
const Bloqueio: React.FC<{ em: number; em2: number }> = ({ em, em2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = (t: number) => spring({ frame: frame - t, fps, config: { damping: 16, stiffness: 130 } });
  const cartao = (t: number, quem: string, texto: string, y: number) => (
    <div style={{ position: 'absolute', left: 14, right: 14, top: y, padding: '14px 16px', borderRadius: 22, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.18)', transform: `translateY(${(1 - n(t)) * -60}px) scale(${0.9 + 0.1 * n(t)})`, opacity: n(t), fontFamily: fonte.corpo, color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 800, opacity: 0.8 }}>
        <div style={{ width: 22, height: 22, borderRadius: 6, background: '#25D366' }} />
        <span style={{ flex: 1 }}>FAMÍLIA</span>
        <span>agora</span>
      </div>
      <div style={{ fontSize: 17, fontWeight: 900, marginTop: 8 }}>{quem}</div>
      <div style={{ fontSize: 17, fontWeight: 600, marginTop: 2, lineHeight: 1.25 }}>{texto}</div>
    </div>
  );
  return (
    <div style={{ width: SW, height: 844, background: `radial-gradient(ellipse at 30% 15%, ${M.turquesa} 0%, ${M.petroleo} 45%, #021c20 100%)`, position: 'relative' }}>
      <div style={{ position: 'absolute', top: 92, width: '100%', textAlign: 'center', color: '#fff', fontFamily: fonte.corpo }}>
        <div style={{ fontSize: 17, fontWeight: 700, opacity: 0.85 }}>quarta-feira, 9 de dezembro</div>
        <div style={{ fontSize: 96, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1 }}>23:47</div>
      </div>
      {cartao(em, 'Tia Cida', 'Saiu o concurso da Prefeitura de Palmital!', 320)}
      {cartao(em2, 'Pedro', 'Bora fazer? Tem vaga pra muito cargo', 462)}
    </div>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const eu = quando(a, 'eu');
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Saiu o / *concurso!*" em={a.ini} sai={quando(a, 'isso') - 10} />
      <Titulo texto="Isso não é / *pra mim?*" em={quando(a, 'isso')} sai={eu - 10} />
      <Titulo texto="Eu nem sei / *por onde começar.*" em={eu} tamanho={104} />
      <Celular modelo="cel-frente" x={540} y={1260} largura={500} em={0} acende={6} telas={[{ em: 0, conteudo: <Bloqueio em={a.ini + 2} em2={quando(a, 'prefeitura')} /> }]} />
      <Obj nome="icone_localizacao" x={175} y={1080} tamanho={210} em={quando(a, 'comecar') - 4} de="cima" />
      <Efeito nome="ding" em={a.ini + 2} volume={0.4} />
      <Efeito nome="ding" em={quando(a, 'prefeitura')} volume={0.3} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/* Trilha do app com a Capi pulando --------------------------------------------------------------- */
const NOS: { x: number; y: number; icone: Nome3D }[] = [
  { x: 300, y: 1640, icone: 'icone_livro_portugues' },
  { x: 760, y: 1440, icone: 'icone_matematica' },
  { x: 330, y: 1190, icone: 'icone_conhecimentos_gerais' },
  { x: 740, y: 930, icone: 'icone_medalha' },
];
const No: React.FC<{ x: number; y: number; icone: Nome3D; aceso: number; em: number }> = ({ x, y, icone, aceso, em }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 13, stiffness: 150 } });
  const R = 105;
  const topo = aceso > 0.5 ? M.laranjaVivo : '#DDE5E6';
  const base = aceso > 0.5 ? '#A8380B' : '#9FB1B3';
  return (
    <div style={{ position: 'absolute', left: x - R, top: y - R, width: R * 2, height: R * 2 + 22, transform: `scale(${m * (1 + Math.sin(Math.min(1, aceso) * Math.PI) * 0.12)})` }}>
      <div style={{ position: 'absolute', left: 6, right: 6, bottom: -18, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.35)', filter: 'blur(12px)' }} />
      <div style={{ position: 'absolute', left: 0, top: 22, width: R * 2, height: R * 2, borderRadius: '50%', background: base }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: R * 2, height: R * 2, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #ffffff55, transparent 55%), ${topo}`, boxShadow: aceso > 0.5 ? `0 0 ${50 * aceso}px rgba(255,140,60,0.8)` : 'inset 0 -6px 0 rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile(`img/marca3d/${icone}.png`)} style={{ width: 130, height: 130, objectFit: 'contain', filter: aceso > 0.5 ? 'drop-shadow(0 6px 8px rgba(0,0,0,0.3))' : 'grayscale(1) opacity(0.55)' }} />
      </div>
    </div>
  );
};
const Meio: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const segredo = quando(a, 'segredo');
  const pulos = NOS.map((_, i) => Math.round(segredo + 4 + i * ((duracao - segredo - 30) / NOS.length)));
  // Capi parada no nó atual; arco de pulo de P quadros até o próximo
  let atual = -1;
  pulos.forEach((p, i) => {
    if (frame >= p) atual = i;
  });
  const P = 16;
  const de = atual < 0 ? { x: 150, y: 1830 } : NOS[atual];
  const prox = NOS[atual + 1];
  const t = prox ? interpolate(frame, [pulos[atual + 1] - P, pulos[atual + 1]], [0, 1], CLAMP) : 0;
  const alvo = prox ?? de;
  const cx = de.x + (alvo.x - de.x) * t;
  const cy = de.y + (alvo.y - de.y) * t - Math.sin(t * Math.PI) * 260;
  const pousou = atual >= 0 ? frame - pulos[atual] : 99;
  const amassa = pousou < 8 ? 1 - Math.sin((pousou / 8) * Math.PI) * 0.18 : 1;
  const linha = interpolate(frame, [segredo, segredo + 20], [0, 1], CLAMP);
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Ninguém começa / *sabendo.*" em={quando(a, 'ninguem')} sai={segredo - 10} />
      <Titulo texto="Um passo / *de cada vez.*" em={segredo} tamanho={118} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: linha }}>
        <path d={`M ${NOS.map((n) => `${n.x} ${n.y}`).join(' L ')}`} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={12} strokeDasharray="1 34" strokeLinecap="round" />
      </svg>
      {NOS.map((n, i) => (
        <No key={i} {...n} em={segredo - 6 + i * 3} aceso={atual >= i ? Math.min(1, (frame - pulos[i]) / 6 + 0.5) : 0} />
      ))}
      <div style={{ position: 'absolute', left: cx - 120, top: cy - 105 - 250, width: 240, height: 260, transformOrigin: '50% 100%', transform: `scaleY(${amassa}) scaleX(${2 - amassa}) rotate(${prox && t > 0 ? (alvo.x > de.x ? 8 : -8) : 0}deg)` }}>
        <Img src={staticFile('img/marca3d/mascote_incentivando.png')} style={{ width: 240, height: 260, objectFit: 'contain', filter: 'drop-shadow(0 16px 18px rgba(0,0,0,0.35))' }} />
      </div>
      {pulos.map((p) => (
        <Efeito key={p} nome="pop" em={p} volume={0.35} />
      ))}
      <AvisoMarca />
    </FundoMarca>
  );
};

const App: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const t = { cargo: quando(a, 'cargo'), caminho: quando(a, 'caminho'), licoes: quando(a, 'licoes'), questoes: quando(a, 'questoes'), explicacao: quando(a, 'explicacao') };
  const itens: { icone: Nome3D; texto: string; em: number }[] = [
    { icone: 'icone_especificos_cargo', texto: 'Seu cargo', em: t.cargo },
    { icone: 'icone_localizacao', texto: 'O caminho', em: t.caminho },
    { icone: 'icone_livro_portugues', texto: 'Lições curtas', em: t.licoes },
    { icone: 'icone_simulados', texto: 'Questões da banca', em: t.questoes },
    { icone: 'icone_dica', texto: 'Explicação no erro', em: t.explicacao },
  ];
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="O app mostra / *o caminho.*" em={quando(a, 'app')} />
      <Celular
        modelo="cel-esquerda"
        x={710}
        y={1190}
        largura={500}
        em={a.ini - 8}
        de="direita"
        telas={[
          { em: 0, src: 'telas/real-edital.png', toque: [195, 520] },
          { em: t.caminho, src: 'telas/real-trilha.png', toque: [195, 380] },
          { em: t.questoes, src: 'telas/05-Pergunta.png', toque: [195, 560] },
          { em: t.explicacao, src: 'telas/07-Erro.png' },
        ]}
      />
      {itens.map((it, i) => (
        <Etiqueta key={it.texto} {...it} x={36} y={700 + i * 132} largura={400} de="esquerda" />
      ))}
      {itens.map((it) => (
        <Efeito key={it.em} nome="pop" em={it.em} volume={0.3} />
      ))}
      <AvisoMarca />
    </FundoMarca>
  );
};

/* Cartão de acesso 3D que vira e mostra o preço --------------------------------------------------- */
const CartaoAcesso: React.FC<{ em: number; vira: number; parc: number }> = ({ em, vira, parc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 15, stiffness: 90 } });
  const v = spring({ frame: frame - vira, fps, config: { damping: 14, stiffness: 80 } });
  const ang = (1 - m) * -70 + v * 180 + Math.sin(frame / 30) * 5;
  const brilho = (((frame - em) * 1.4) % 260) - 80;
  const face: React.CSSProperties = { position: 'absolute', inset: 0, borderRadius: 40, backfaceVisibility: 'hidden', overflow: 'hidden', boxShadow: '0 50px 90px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,255,255,0.35)' };
  const reflexo = <div style={{ position: 'absolute', top: -100, bottom: -100, left: `${brilho}%`, width: 160, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)', transform: 'skewX(-20deg)' }} />;
  return (
    <div style={{ position: 'absolute', left: 130, top: 700, width: 820, height: 500, perspective: 1800, transform: `translateY(${(1 - m) * 500}px) rotate(${(1 - m) * -8}deg)` }}>
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ang}deg) rotateX(${8 + Math.sin(frame / 40) * 3}deg)` }}>
        <div style={{ ...face, background: `linear-gradient(135deg, ${M.turquesa} 0%, ${M.petroleo} 55%, ${M.petroleoEsc} 100%)` }}>
          <div style={{ position: 'absolute', left: 48, top: 44, background: '#fff', borderRadius: 24, padding: '10px 22px' }}>
            <Img src={staticFile('img/mundos/logo.png')} style={{ height: 84, display: 'block' }} />
          </div>
          <div style={{ position: 'absolute', left: 52, bottom: 120, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.75)' }}>ACESSO COMPLETO</div>
          <div style={{ position: 'absolute', left: 52, bottom: 50, fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: '#fff', lineHeight: 1.05 }}>
            Preparatório · <span style={{ color: M.ouro }}>Prefeitura de Palmital</span>
          </div>
          <div style={{ position: 'absolute', right: 50, top: 60, width: 96, height: 72, borderRadius: 14, background: 'linear-gradient(135deg, #FFE08A, #D99A00)', boxShadow: 'inset 0 0 0 3px rgba(0,0,0,0.12)' }} />
          {reflexo}
        </div>
        <div style={{ ...face, transform: 'rotateY(180deg)', background: `linear-gradient(135deg, ${M.laranjaVivo} 0%, ${M.laranja} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.85)' }}>ATÉ 21 DE DEZEMBRO</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 210, lineHeight: 1, color: '#fff', textShadow: '0 8px 0 rgba(0,0,0,0.12)' }}>R$ 197</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: '#fff', opacity: interpolate(frame, [parc, parc + 8], [0, 1], CLAMP) }}>em até 6x</div>
          {reflexo}
        </div>
      </div>
    </div>
  );
};
const Oferta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const vira = quando(a, 'cento');
  const inclui = [
    { t: 'Trilha do seu cargo', em: quando(a, 'curso') },
    { t: '+10 mil questões da FAU', em: quando(a, 'preparatorio') },
    { t: 'Simulados e videoaulas', em: quando(a, 'completo') },
  ];
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto="Curso / *completo.*" em={a.ini} faixa={M.petroleo} />
      <CartaoAcesso em={a.ini + 2} vira={vira} parc={quando(a, 'seis')} />
      <Obj nome="icone_coroa_acesso" x={880} y={700} tamanho={220} em={a.ini + 10} de="cima" giro={14} />
      {inclui.map((it, i) => (
        <Etiqueta key={it.t} icone="icone_acerto" texto={it.t} em={it.em} x={150} y={1290 + i * 128} largura={780} />
      ))}
      <Obj nome="elemento_faisca" x={150} y={760} tamanho={120} em={vira} />
      <Obj nome="elemento_faisca" x={960} y={1180} tamanho={90} em={vira + 4} />
      <Efeito nome="whoosh" em={vira - 2} volume={0.4} />
      <Efeito nome="ding" em={vira + 8} volume={0.45} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const pode = quando(a, 'pode');
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto="Eu também / *posso.*" em={a.ini} tamanho={124} />
      <Obj nome="elemento_confetes" x={540} y={980} tamanho={820} em={pode} sombra={false} flutua={0.4} style={{ opacity: interpolate(frame, [pode, pode + 8], [0, 1], CLAMP) }} />
      <Obj nome="mascote_celebrando" x={540} y={1060} tamanho={560} em={a.ini + 4} de="baixo" brilho="rgba(255,170,90,0.45)" />
      <BotaoSite em={quando(a, 'acesse')} y={1450} />
      <Efeito nome="pop" em={pode} volume={0.4} />
      <AvisoMarca />
    </FundoMarca>
  );
};

export const V83 = {
  cenas: { gancho: Gancho, meio: Meio, app: App, oferta: Oferta, fecho: Fecho, marca: CenaMarcaSite },
  transicoes: [luzQuente()],
};
