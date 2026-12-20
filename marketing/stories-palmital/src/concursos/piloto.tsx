// Piloto de Sengés (27/12), refeito na identidade do Fuse Aprova dos v87 e v88 aprovados: fundos claros do app (água,
// pêssego, marfim) com o petróleo só de contraste, manchete com tarja, um elemento 3D oficial por tela, celular com as
// telas reais e etiquetas que entram uma a uma, e fecho com o ícone do app. Nada do dourado de fim de ano.
// Ordem da comunicação (pedido do dono): o gancho primeiro (cargo e salário, a questão, a data, o preço), logo depois de
// qual concurso é e que o Fuse Aprova tem o preparatório, e todo vídeo termina em app → preço → fecho.
import React from 'react';
import { AbsoluteFill, Freeze, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import glifos from './glifos.json';
import { Palco, px } from '../saiu/tres';
import { Clarao, Grao, Sombra, Vinheta } from '../mundos/kit';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { Carne, Pilula, Revela } from '../mundos/impulsionar';
import { AMB, type Ambiente, BotaoSite, Celular, Etiqueta, FundoMarca, M, type Nome3D, Obj, Titulo } from '../mundos/marca';
import { Logo3D } from '../mundos/v86';
import { BotaoGrupo, TelaGrupo, useE, type DadosAnuncio, type Questao } from './anuncio12';
import { Aviso, cabe, dm, fraseOferta, q, useD } from './molde';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });
const useQ = () => (useD() as DadosAnuncio).questao as Questao;
const valor = (v: number) => Math.floor(v).toLocaleString('pt-BR');

/* ---- peças ------------------------------------------------------------------------------------- */
/** Cartão de salário em 3D (mesma família do cartão de preço do v88): faixa turquesa, cargo e o valor. */
const CartaoSalario: React.FC<{ em: number; cargo: string; v: number }> = ({ em, cargo, v }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 11, stiffness: 90 });
  const gira = (1 - m) * 60 + Math.sin(f / 30) * 5;
  const conta = Math.round(interpolate(f, [em + 4, em + 26], [0, v], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 3 }));
  return (
    <div style={{ position: 'absolute', left: 540 - 330, top: 620, width: 660, height: 700, perspective: 1600, opacity: Math.min(1, m * 2), transform: `translateY(${(1 - m) * 500}px) scale(${0.85 + 0.15 * m})` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 44, background: '#fff', overflow: 'hidden', boxShadow: '0 50px 90px rgba(0,69,76,0.28), inset 0 -8px 0 rgba(0,0,0,0.05)', transform: `rotateY(${gira}deg) rotateX(4deg)` }}>
        <div style={{ height: 130, background: `linear-gradient(135deg, ${M.turquesa}, ${M.petroleo})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
          <Img src={staticFile('img/marca3d/icone_pagamento_pix.png')} style={{ width: 84, height: 84, objectFit: 'contain' }} />
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 34, letterSpacing: '0.18em', color: '#fff' }}>SALÁRIO</div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 46, padding: '0 40px', fontFamily: fonte.display, fontWeight: 800, fontSize: cargo.length > 18 ? 52 : 60, lineHeight: 1.1, color: M.petroleo }}>{cargo}</div>
        <div style={{ textAlign: 'center', marginTop: 36, fontFamily: fonte.display, fontWeight: 800, color: M.laranja, lineHeight: 1 }}>
          <span style={{ fontSize: 70, verticalAlign: 'top', marginRight: 8 }}>R$</span>
          <span style={{ fontSize: 190 }}>{valor(conta)}</span>
        </div>
        <div style={{ textAlign: 'center', marginTop: 14, fontFamily: fonte.display, fontWeight: 800, fontSize: 54, color: M.petroleo, opacity: 0.75 }}>por mês</div>
        <div style={{ position: 'absolute', left: 50, right: 50, bottom: 46, borderTop: '4px dashed #CFE8E5' }} />
      </div>
    </div>
  );
};

/** Crachá no cordão (o do v88), com o nome do concurso. */
const Cracha: React.FC<{ em: number; linhas: [string, string]; topo?: number; escala?: number }> = ({ em, linhas, topo = 470, escala = 0.82 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 10, stiffness: 80 });
  const gira = (1 - m) * 70 + Math.sin(f / 26) * 6;
  return (
    <div style={{ position: 'absolute', left: 540 - 300, top: topo, width: 600, height: 1000, transformOrigin: '50% 0', transform: `translateY(${(1 - m) * -1100}px) scale(${escala})`, perspective: 1600 }}>
      <svg width={600} height={240} style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d="M 140 0 L 300 230 L 460 0" fill="none" stroke={M.turquesa} strokeWidth={26} strokeLinejoin="round" />
      </svg>
      <div style={{ position: 'absolute', left: 60, top: 220, width: 480, height: 640, borderRadius: 40, background: '#fff', boxShadow: '0 50px 90px rgba(0,69,76,0.3)', transform: `rotateY(${gira}deg)`, overflow: 'hidden' }}>
        <div style={{ height: 130, background: `linear-gradient(135deg, ${M.turquesa}, ${M.petroleo})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: '0.2em', color: '#fff' }}>CONCURSO 2026</div>
        </div>
        <div style={{ margin: '36px auto 0', width: 240, height: 240, borderRadius: 120, background: 'linear-gradient(180deg, #FFE7D2, #FFC79E)', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <Img src={staticFile('img/marca3d/mascote_boas_vindas.png')} style={{ width: 280, height: 280, objectFit: 'contain', marginBottom: -40 }} />
        </div>
        <div style={{ textAlign: 'center', marginTop: 28, fontFamily: fonte.display, fontWeight: 800, fontSize: 44, color: M.petroleo, lineHeight: 1.1 }}>
          {linhas[0]}
          <br />
          {linhas[1]}
        </div>
      </div>
    </div>
  );
};

/** Tela de questão no estilo do app (desenhada em 390×844), com a questão real da banca. */
const TelaQuestao: React.FC<{ certa: number }> = ({ certa }) => {
  const f = useCurrentFrame();
  const qq = useQ();
  const c = interpolate(f, [certa, certa + 8], [0, 1], CLAMP);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#F7FAFA', fontFamily: fonte.corpo, padding: '62px 18px 0', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ fontSize: 18, color: '#9AA4A6' }}>✕</div>
        <div style={{ flex: 1, height: 10, borderRadius: 5, background: '#E3ECEC' }}>
          <div style={{ width: '60%', height: '100%', borderRadius: 5, background: M.turquesa }} />
        </div>
      </div>
      <div style={{ marginTop: 18, fontSize: 12, fontWeight: 800, color: M.turquesa, letterSpacing: '0.06em' }}>QUESTÃO REAL · {qq.banca.toUpperCase()}</div>
      <div style={{ marginTop: 8, fontSize: 19, fontWeight: 800, lineHeight: 1.25, color: M.tinta }}>{qq.enunciado}</div>
      {qq.alternativas.map(([l, t]) => {
        const ok = l === qq.gabarito;
        return (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12, padding: '12px 14px', borderRadius: 16, background: ok && c > 0 ? `rgba(34,197,94,${0.16 * c})` : '#fff', border: `2px solid ${ok && c > 0 ? `rgba(22,163,74,${c})` : '#E3ECEC'}`, borderBottomWidth: 4, opacity: ok ? 1 : 1 - c * 0.55 }}>
            <div style={{ width: 30, height: 30, borderRadius: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: ok && c > 0.5 ? '#fff' : M.petroleo, background: ok && c > 0.5 ? '#16A34A' : '#EEF5F5' }}>{l}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: M.tinta }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Contagem 3, 2, 1 num círculo petróleo (sem ouro). */
const Contagem: React.FC<{ em: number; x: number; y: number }> = ({ em, x, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const i = Math.floor((f - em) / 15);
  if (f < em || i > 2) return null;
  const m = mola(f, fps, em + i * 15, { damping: 10, stiffness: 200 });
  return (
    <div style={{ position: 'absolute', left: x - 90, top: y - 90, width: 180, height: 180, borderRadius: 90, background: `linear-gradient(160deg, ${M.laranjaVivo}, ${M.laranja})`, boxShadow: '0 24px 50px rgba(168,56,11,0.4), inset 0 -8px 0 rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 120, color: '#fff', transform: `scale(${0.5 + 0.5 * m})` }}>
      {3 - i}
    </div>
  );
};

/* ---- cenas comuns: app e fecho -------------------------------------------------------------------- */
type Item = { icone: Nome3D; texto: string; k: string; tela?: string };
const TELAS: Record<string, string> = { cai: 'telas/real-trilha.png', simulado: 'telas/real-simulado.png', trilha: 'telas/real-trilha.png', questoes: 'telas/real-acerto.png', simulados: 'telas/real-simulado.png', revisao: 'telas/real-revisao.png', licao: 'telas/real-trilha.png' };

/** GRADE (dono 20/12, "sem respiro"): margem lateral de 80 (conteúdo de 80 a 1000), logo e título até ~470, conteúdo
 *  centralizado entre 580 e 1580, legenda a partir de ~1660. Nada encosta na borda nem em outro elemento. */
/** O app: celular de lado com as telas reais trocando e as etiquetas que entram uma a uma (padrão do v87). */
export const cenaApp = (titulo: string, itens: (d: DadosAnuncio, e: ReturnType<typeof useE>) => Item[], amb: Ambiente = AMB.agua, extra?: React.ReactNode): React.FC<PropsCena> => ({ falas }) => {
  const [a] = falas;
  const d = useD() as DadosAnuncio;
  const e = useE();
  const ult = falas[falas.length - 1];
  // a palavra pode estar em qualquer fala da cena (ex.: 7-apresentador tem duas)
  const quando = (k: string, frac: number) => {
    const fa = falas.find((x) => x.palavras?.some(([w]) => w === k)) ?? ult;
    return Math.min(q(fa, k, frac), fa.fim - 10);
  };
  // dono 20/12: a etiqueta de cima entra primeiro, depois a do meio, depois a de baixo (ordenadas pelo tempo da fala),
  // cada uma um pouco antes da palavra e com pelo menos 8 quadros entre elas
  const lista = itens(d, e).map((it, i) => ({ ...it, em: quando(it.k, 0.2 + i * 0.2) - 6 })).sort((x, y) => x.em - y.em);
  lista.forEach((it, i) => { if (i > 0) it.em = Math.max(it.em, lista[i - 1].em + 8); });
  return (
    <FundoMarca a={amb}>
      {extra}
      <Titulo texto={titulo} em={a.ini - 6} tamanho={cabe(titulo, 104)} y={30} claro={amb.claro} />
      <Celular modelo="cel-esquerda" x={785} y={1090} largura={430} em={a.ini - 8} de="direita" telas={[{ em: 0, src: 'telas/real-inicio.png' }, ...lista.map((it) => ({ em: it.em, src: it.tela ?? TELAS[it.k] ?? 'telas/real-trilha.png' }))]} />
      {lista.map((it, i) => <Etiqueta key={it.k} icone={it.icone} texto={it.texto} em={it.em} x={80} y={1090 - (lista.length * 176 - 48) / 2 + i * 176} largura={440} letra={36} de="esquerda" claro={amb.claro} />)}
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.35} />
      {lista.map((it) => <Efeito key={it.k} nome="pop" em={it.em} volume={0.3} />)}
      <Aviso claro={amb.claro} />
    </FundoMarca>
  );
};

/** Fecho: título do concurso, ícone do app em 3D e o CARTÃO de preço (pedido do dono em 20/12: card com destaque e
 *  objetos 3D, nada de texto solto). Cada linha entra um pouco antes da palavra; nada fica parado esperando a fala. */
const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ult = falas[falas.length - 1];
  const promo = Math.min(q(a, 'promoção', 0.5) - 6, q(a, ['cento', 'r'], 0.1) - 16);
  const preco = promo + 2;  // o preço já vem com o cartão: cartão vazio esperando a voz é proibido
  const depois = preco + 12;  // o cartão já entra completo; nada de espaço vazio esperando a fala
  const botao = Math.min(ult.fim - 40, q(a, 'depois', 0.9) - 6);
  const cheio = (d as { preco?: { cheio: number } }).preco?.cheio ?? 297;
  const cartao = promo - 12;  // 1ª frase: o ícone grande; na promoção ele sobe e o cartão chega
  const m = mola(f, fps, cartao, { damping: 15, stiffness: 150 });
  const brilho = interpolate(f, [cartao + 8, cartao + 34], [-30, 130], CLAMP);
  const vp = mola(f, fps, preco, { damping: 11, stiffness: 190 });
  const linha = (em: number) => {
    const p = mola(f, fps, em, { damping: 15, stiffness: 170 });
    return { opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 26}px)`, filter: p < 0.7 ? `blur(${(0.7 - p) * 10}px)` : undefined };
  };
  const titulo = `Se prepare pro / *concurso de ${d.cidade}.*`;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Clarao x={540} y={980} cor="0,190,190" raio={820} forca={0.35} />
      <Titulo texto={titulo} em={a.ini - 8} tamanho={cabe(titulo, 104)} y={30} />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 980px', opacity: 1 - Math.min(1, m * 1.6), transform: `translateY(${-160 * m}px) scale(${1 - 0.3 * m})` }}>
        <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={980} tamanho={400} em={a.ini - 6} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1270, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 40, letterSpacing: '0.14em', color: '#7FE3DA', opacity: Math.min(1, mola(f, fps, a.ini + 4) * 2) * (1 - m), transform: `translateY(${m * 60}px)` }}>CURSO PREPARATÓRIO · {d.cidade.toUpperCase()}</div>
      {/* cartão */}
      <div style={{ position: 'absolute', left: 100, top: 630, width: 880, height: 730, borderRadius: 56, background: 'linear-gradient(170deg, #FFFFFF 0%, #F3FBFA 60%, #E3F4F2 100%)', boxShadow: '0 50px 100px rgba(0,20,25,0.55), 0 14px 0 #9CCFCB, inset 0 2px 0 #fff', transform: `translateY(${(1 - m) * 260}px) scale(${0.85 + 0.15 * m}) rotateX(${(1 - m) * 18}deg)`, opacity: Math.min(1, m * 2), overflow: 'hidden', fontFamily: fonte.display, textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${brilho - 12}%, rgba(255,255,255,0.9) ${brilho}%, transparent ${brilho + 12}%)`, pointerEvents: 'none' }} />
        <div style={{ marginTop: 84, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, letterSpacing: '0.14em', color: M.turquesa }}>CURSO PREPARATÓRIO · {d.cidade.toUpperCase()}</div>
        <div style={{ marginTop: 6, fontWeight: 800, fontSize: 50, color: M.petroleo, ...linha(promo) }}>Acesso completo ao app</div>
        <div style={{ marginTop: 22, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', fontWeight: 800, fontSize: 210, lineHeight: 0.92, color: M.laranjaVivo, textShadow: `0 3px 0 ${M.laranja}, 0 6px 0 #B9400D, 0 9px 0 #9E360B, 0 24px 30px rgba(168,56,11,0.35)`, transform: `scale(${0.6 + 0.4 * vp})`, opacity: Math.min(1, vp * 2.5) }}>
          <span style={{ fontSize: 92, marginTop: 20, marginRight: 14 }}>R$</span>197
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 18, marginTop: 18, ...linha(preco + 6) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 26px', borderRadius: 40, background: M.petroleo, color: '#fff', fontWeight: 800, fontSize: 40, boxShadow: `0 6px 0 ${M.petroleoEsc}` }}>até {dm(d.r197_ate)}</div>
          <div style={{ display: 'flex', alignItems: 'center', padding: '12px 26px', borderRadius: 40, background: '#E3F4F2', color: M.petroleo, fontWeight: 800, fontSize: 40, boxShadow: '0 6px 0 #B5DCD8' }}>6x sem juros</div>
        </div>
        <div style={{ margin: '30px 70px 0', borderTop: '3px dashed #C4E2DF', paddingTop: 22, fontWeight: 800, fontSize: 40, color: '#5F7A7C', ...linha(depois) }}>
          Depois de {dm(d.r197_ate)}: R$ {cheio}
        </div>
      </div>
      {/* selo centralizado na borda de cima do cartão */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 592, display: 'flex', justifyContent: 'center' }}>
        <div style={{ padding: '10px 38px 14px', borderRadius: 24, background: `linear-gradient(160deg, ${M.laranjaVivo}, ${M.laranja})`, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 42, letterSpacing: '0.06em', boxShadow: '0 14px 28px rgba(168,56,11,0.45), inset 0 -6px 0 rgba(0,0,0,0.16)', transform: `scale(${mola(f, fps, promo, { damping: 11, stiffness: 190 })})` }}>PROMOÇÃO</div>
      </div>
      <BotaoSite em={botao} y={1450} />
      <Efeito nome="whoosh" em={cartao - 2} volume={0.3} />
      <Efeito nome="pop" em={promo} volume={0.35} />
      <Efeito nome="ding" em={preco} volume={0.45} />
      <Efeito nome="pop" em={depois} volume={0.25} />
      <Aviso />
    </FundoMarca>
  );
};

/* ---- 1 · salário ---------------------------------------------------------------------------------- */
// Dono 20/12: roteiro aprovado (valor primeiro). Visual: UM objeto com sentido por cena, realista, e o resto quieto. O valor é
// 3D de verdade (Three.js, luz de estúdio); crachá, calendário e caderno são peças geradas, com a área de texto em branco.
const PECAS = { cracha: [1024, 1536], calendario: [1122, 1402], prova: [1122, 1402], livros: [1122, 1402], maquina: [1122, 1402] } as const;
const Peca: React.FC<{ nome: keyof typeof PECAS; x: number; y: number; largura: number; ry?: number; rz?: number; children?: React.ReactNode }> = ({ nome, x, y, largura, ry = 0, rz = 0, children }) => {
  const [w, h] = PECAS[nome];
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${largura / w}) perspective(3200px) rotateY(${ry}deg) rotateZ(${rz}deg)`, filter: 'drop-shadow(0 50px 50px rgba(0,50,56,0.28))' }}>
      <Img src={staticFile(`img/pecas3d/${nome}_3d.png`)} style={{ position: 'absolute', inset: 0, width: w, height: h }} />
      {children}
    </div>
  );
};

/** Contornos de um glifo em formas com furos: furo é o contorno que fica dentro de um número ímpar de outros (não depende
 *  do sentido do traçado, que varia entre fontes). */
const formasGlifo = (sp: THREE.ShapePath): THREE.Shape[] => {
  const cs = sp.subPaths.map((c) => c.getPoints(24));
  const dentro = (pt: THREE.Vector2, poly: THREE.Vector2[]) => {
    let r = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [a, b] = [poly[i], poly[j]];
      if (a.y > pt.y !== b.y > pt.y && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) r = !r;
    }
    return r;
  };
  const nivel = cs.map((c, i) => cs.filter((o, j) => j !== i && dentro(c[0], o)).length);
  const fora = cs.map((c, i) => ({ c, i })).filter(({ i }) => nivel[i] % 2 === 0);
  return fora.map(({ c, i }) => {
    const forma = new THREE.Shape(THREE.ShapeUtils.isClockWise(c) ? [...c].reverse() : c);
    cs.forEach((h, j) => {
      if (nivel[j] === nivel[i] + 1 && dentro(h[0], c)) forma.holes.push(new THREE.Path(THREE.ShapeUtils.isClockWise(h) ? h : [...h].reverse()));
    });
    return forma;
  });
};

type Glifos = { upm: number; g: Record<string, { d: string; a: number }> };
/** Texto 3D com a fonte da marca (só "R$", algarismos, ponto e vírgula). `altura` = tamanho da letra em unidades do palco. */
const Valor3D: React.FC<{ texto: string; largura: number; cor: string }> = ({ texto, largura, cor }) => {
  const letras = React.useMemo(() => {
    const { upm, g } = glifos as Glifos;
    let x = 0;
    const r: { geo: THREE.ExtrudeGeometry; x: number }[] = [];
    texto.split('').forEach((c) => {
            const formas = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${g[c].d}"/></svg>`).paths.flatMap((p) => formasGlifo(p));
      const geo = new THREE.ExtrudeGeometry(formas, { depth: upm * 0.16, bevelEnabled: true, bevelSize: upm * 0.012, bevelThickness: upm * 0.016, bevelOffset: -upm * 0.006, bevelSegments: 8, curveSegments: 40 });
      r.push({ geo, x });
      x += g[c].a + upm * 0.012;
    });
    return { r, total: x, upm };
  }, [texto]);
  const e = largura / letras.total;
  return (
    <group scale={e} position={[-largura / 2, -letras.upm * 0.31 * e, 0]}>
      {letras.r.map((l, i) => (
        <mesh key={i} geometry={l.geo} position={[l.x, 0, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial color={cor} roughness={0.42} metalness={0} clearcoat={0.55} clearcoatRoughness={0.25} envMapIntensity={0.7} />
        </mesh>
      ))}
    </group>
  );
};

/** "R$ 2.832 por mês. Esse é o salário de...": o valor enche a tela desde o 1º quadro; a câmera recua e o cargo entra. */
const Salario1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD() as DadosAnuncio & { cargo_curto?: string };
  const e = useE();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const curto = (d.cargo_curto ?? e?.nome ?? '').toLowerCase();
  const troca = q(a, 'esse', 0.55) - 8;
  const abre = interpolate(f, [0, 22], [0, 1], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 4 });
  const m = mola(f, fps, troca, { damping: 18, stiffness: 90 });
  const giro = interpolate(f, [0, troca], [-0.34, 0.16], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 2 }) * (1 - m);
  const t = `Salário de / *${curto}* / em ${d.cidade}`;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Clarao x={540} y={960 + 110 * m} cor="0,175,180" raio={760} forca={0.5} />
      {/* R$ em cima, à esquerda; o valor ocupa a largura toda; uma luz de estúdio atravessa as letras */}
      <div style={{ position: 'absolute', left: 110, width: 860, top: 1120 + 110 * m, height: 54, borderRadius: '50%', background: 'rgba(0,14,18,0.6)', filter: 'blur(28px)' }} />
      <Palco ambiente={0.7} forcaLuz={2.1} luz={[-4, 9, 9]}>
        <pointLight position={[interpolate(f, [0, 110], [-7, 7], CLAMP), 1.6, 3.2]} intensity={30} color="#FFA640" />
        <group position={px(540, 970 + 110 * m)} rotation={[0.14, giro * 0.6 + Math.sin(f / 40) * 0.04, 0]} scale={1.06 - 0.06 * abre}>
          <group position={[-3.75, 2.15, 0]}><Valor3D texto="R$" largura={1.7} cor="#FFF4E6" /></group>
          <Valor3D texto={valor(e?.valor ?? 0)} largura={9.2} cor="#FF5A0A" />
        </group>
      </Palco>
      <Titulo texto={t} em={troca} tamanho={Math.min(104, cabe(t, 104))} y={30} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1200 + 110 * m, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 110, lineHeight: 1, color: '#FFF4E6' }}>por mês</div>
      <Efeito nome="ding" em={2} volume={0.3} />
      <Efeito nome="whoosh" em={troca} volume={0.25} />
      <Aviso />
    </FundoMarca>
  );
};

/** "São 13 vagas, e a prova é dia 17": primeiro o crachá, sozinho; depois o calendário, sozinho. */
const Vagas1: React.FC<PropsCena> = (p) => {
  const [a] = p.falas;
  const d = useD() as DadosAnuncio & { cargo_curto?: string };
  const e = useE();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const troca = q(a, 'prova', 0.42) - 12;
  const m = mola(f, fps, a.ini - 8, { damping: 13, stiffness: 95 });
  const s = interpolate(f, [troca, troca + 10], [0, 1], { ...CLAMP, easing: (t) => t * t });
  const curto = d.cargo_curto ?? e?.nome ?? '';
  const titulo = `Concurso da / *${d.orgao}*`;
  return (
    <FundoMarca a={AMB.agua}>
      {s < 1 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - s }}>
          <Titulo texto={titulo} em={a.ini - 8} tamanho={cabe(titulo, 104)} y={30} claro />
          {/* o cordão some por trás do título, sem corte seco */}
          <div style={{ position: 'absolute', inset: 0, WebkitMaskImage: 'linear-gradient(180deg, transparent 500px, #000 640px)', transform: `translateX(${-s * 500}px)` }}>
            <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px -400px', transform: `translateY(${(1 - m) * -1300}px) rotate(${(1 - m) * 9 + Math.sin(f / 20) * 1.1}deg)` }}>
              <Peca nome="cracha" x={540} y={-350 + 922} largura={1230}>
                <div style={{ position: 'absolute', left: 315, top: 936, width: 394, height: 102, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: curto.length > 16 ? 28 : 40, color: '#fff' }}>{curto}</div>
                <div style={{ position: 'absolute', left: 315, top: 1062, width: 394, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, color: M.petroleo, lineHeight: 1 }}>
                  <div style={{ fontSize: d.vagas ? 260 : 92, color: M.laranja, marginTop: d.vagas ? 0 : 70 }}>{d.vagas || 'Cadastro'}</div>
                  <div style={{ fontSize: 96, marginTop: d.vagas ? -14 : 10 }}>{d.vagas ? (d.vagas === 1 ? 'vaga' : 'vagas') : 'reserva'}</div>
                </div>
              </Peca>
            </div>
          </div>
        </div>
      ) : null}
      {f >= troca ? <Calendario1 em={troca + 4} chega={Math.max(troca + 20, q(a, 'dia', 0.6) - 2)} /> : null}
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.3} />
      <Efeito nome="pop" em={a.ini + 6} volume={0.25} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** Calendário de argolas realista; as folhas viram pelas argolas até o dia. */
const Calendario1: React.FC<{ em: number; chega: number; data?: string; rotulo?: string; titulo?: string; carimbo?: React.ReactNode }> = ({ em, chega: fim, data, rotulo = 'dia da prova', titulo, carimbo }) => {
  const d = useD();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 120 });
  const [ano, mes, dia] = (data ?? d.prova).split('-').map(Number);
  const MES = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'][mes - 1];
  const passos = Math.min(4, dia - 1);
  const p = interpolate(f, [em + 4, fim], [0, passos], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 1.6 });
  const i = Math.floor(p);
  const n = dia - passos + i;
  const vira = p - i;
  const url = staticFile('img/pecas3d/calendario_3d.png');
  const Folha: React.FC<{ n: number }> = ({ n: num }) => (
    <>
      <div style={{ position: 'absolute', left: 75, top: 205, width: 972, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 92, letterSpacing: '0.08em', color: '#fff' }}>{MES} {ano}</div>
      <div style={{ position: 'absolute', left: 75, top: 430, width: 972, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 620, lineHeight: 1, color: M.petroleo }}>{num}</div>
      <div style={{ position: 'absolute', left: 75, top: 1090, width: 972, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 104, lineHeight: 1, color: M.laranja, opacity: num === dia ? 1 : 0 }}>{rotulo}</div>
    </>
  );
  const pulo = Math.sin(interpolate(f, [fim, fim + 14], [0, 1], CLAMP) * Math.PI) * 0.04;
  return (
    <>
      <Titulo texto={titulo ?? `A prova é dia / *${dia} de ${MES.toLowerCase()}.*`} em={em} tamanho={110} y={30} claro />
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - m) * 900}px)` }}>
        <Peca nome="calendario" x={540} y={1080} largura={780 * (1 + pulo)} ry={(1 - m) * 34 + Math.sin(f / 30) * 3}>
          <Folha n={vira > 0 ? n + 1 : n} />
          {vira > 0 ? (
            <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 130px', transform: `perspective(7000px) rotateX(${vira * 105}deg)`, opacity: vira > 0.85 ? (1 - vira) / 0.15 : 1 }}>
              <div style={{ position: 'absolute', inset: 0, clipPath: 'inset(114px 75px 134px 75px)' }}>
                <Img src={url} style={{ width: 1122, height: 1402 }} />
                <Folha n={n} />
                <div style={{ position: 'absolute', inset: 0, background: `rgba(0,40,45,${vira * 0.10})` }} />
              </div>
            </div>
          ) : null}
          <div style={{ position: 'absolute', inset: 0, clipPath: 'inset(0 0 1206px 0)' }}><Img src={url} style={{ width: 1122, height: 1402 }} /></div>
          {carimbo}
        </Peca>
      </div>
      <Efeito nome="whoosh" em={em} volume={0.35} />
      <Efeito nome="ding" em={fim} volume={0.4} />
    </>
  );
};

/** "Quem faz a prova é a UniFil. Então estude pelas questões da UniFil.": o caderno de prova dá lugar a uma questão real dela. */
const Banca1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const troca = q(a, 'entao', 0.5) - 6;
  const m = mola(f, fps, a.ini - 8, { damping: 15, stiffness: 110 });
  const s = interpolate(f, [troca, troca + 9], [0, 1], { ...CLAMP, easing: (t) => t * t });
  const c = mola(f, fps, troca + 3, { damping: 15, stiffness: 120 });
  const t1 = `Quem faz a prova / *é a ${d.banca}.*`;
  const t2 = `Estude pelas / *questões da ${d.banca}.*`;
  return (
    <FundoMarca a={AMB.pessego}>
      {s < 1 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - s }}>
          <Titulo texto={t1} em={a.ini - 8} tamanho={cabe(t1, 104)} y={30} claro />
          <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - m) * 1100 - s * 160}px) scale(${1 + s * 0.08})` }}>
            <Peca nome="prova" x={536} y={1090} largura={960} ry={(1 - m) * -30 + Math.sin(f / 30) * 2.5}>
              <div style={{ position: 'absolute', left: 138, top: 138, width: 844, height: 302, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 130, color: '#FBF7EF' }}>Prova</div>
              <div style={{ position: 'absolute', left: 138, top: 610, width: 844, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: d.banca.length > 9 ? 130 : 210, lineHeight: 1, color: M.petroleo }}>{d.banca}</div>
            </Peca>
          </div>
        </div>
      ) : null}
      {f >= troca ? (
        <>
          <Titulo texto={t2} em={troca + 2} tamanho={cabe(t2, 104)} y={30} claro />
          <div style={{ position: 'absolute', left: FRENTE.x, top: FRENTE.y, width: 390, transformOrigin: '0 0', transform: `translateY(${(1 - c) * 900}px) scale(${FRENTE.e})`, borderRadius: 26, overflow: 'hidden', boxShadow: '0 24px 44px rgba(120,50,10,0.26)' }}>
            <CartaoQuestao certa={99999} />
          </div>
        </>
      ) : null}
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.3} />
      <Efeito nome="whoosh" em={troca} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

const App1 = cenaApp('Tudo no / *Fuse Aprova.*', (d) => {
  const mil = Math.floor((d.questao?.questoes_banca ?? 0) / 1000);
  return [
    { icone: 'icone_acerto', texto: mil ? `+${mil} mil questões da ${d.banca}` : `Questões da ${d.banca}`, k: 'aprova', tela: 'telas/real-acerto.png' },
    { icone: 'icone_relogio', texto: 'Lições curtas, no seu tempo', k: 'licoes', tela: 'telas/real-trilha.png' },
    { icone: 'icone_simulados', texto: `Simulados no estilo da ${d.banca}`, k: 'simulados' },
  ];
});

/* ---- 2 · questão ---------------------------------------------------------------------------------- */
// Pedido do dono (20/12): o celular fica, mas a TELA salta para a frente, grande, para a pessoa ler e responder; mostra a
// resposta e volta para dentro do celular. As três cenas (gancho, banca, resposta) têm corte invisível entre si.
const CEL = { y: 1110, l: 520 };
const kc = CEL.l / 703;  // cel-frente: 703×1404, tela de (40, 20) a (682, 1382)
const DENTRO = { x: 540 - CEL.l / 2 + 40 * kc, y: CEL.y - (1404 * kc) / 2 + 20 * kc, e: (642 * kc) / 390 };
const FRENTE = { x: 160, y: 590, e: 760 / 390 };  // abaixo do título e acima da legenda, com respiro

/** A questão com o mesmo desenho da tela do app (390 de largura), para encaixar certinho na tela do celular. */
const CartaoQuestao: React.FC<{ certa: number }> = ({ certa }) => {
  const f = useCurrentFrame();
  const qq = useQ();
  const c = interpolate(f, [certa, certa + 8], [0, 1], CLAMP);
  return (
    <div style={{ width: 390, background: '#F7FAFA', fontFamily: fonte.corpo, padding: '62px 18px 20px', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ fontSize: 18, color: '#9AA4A6' }}>✕</div>
        <div style={{ flex: 1, height: 10, borderRadius: 5, background: '#E3ECEC' }}>
          <div style={{ width: '60%', height: '100%', borderRadius: 5, background: M.turquesa }} />
        </div>
      </div>
      <div style={{ marginTop: 18, fontSize: 12, fontWeight: 800, color: M.turquesa, letterSpacing: '0.06em' }}>QUESTÃO REAL · {qq.banca.toUpperCase()}</div>
      <div style={{ marginTop: 8, fontSize: 19, fontWeight: 800, lineHeight: 1.25, color: M.tinta }}>{qq.enunciado}</div>
      {qq.alternativas.map(([l, t]) => {
        const ok = l === qq.gabarito;
        return (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10, padding: '10px 14px', borderRadius: 16, background: ok && c > 0 ? `rgba(34,197,94,${0.16 * c})` : '#fff', border: `2px solid ${ok && c > 0 ? `rgba(22,163,74,${c})` : '#E3ECEC'}`, borderBottomWidth: 4, opacity: ok ? 1 : 1 - c * 0.55, transform: ok ? `scale(${1 + 0.04 * Math.sin(Math.min(c, 1) * Math.PI)})` : undefined }}>
            <div style={{ width: 30, height: 30, borderRadius: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: ok && c > 0.5 ? '#fff' : M.petroleo, background: ok && c > 0.5 ? '#16A34A' : '#EEF5F5' }}>{ok && c > 0.5 ? '✓' : l}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: M.tinta }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Celular grande e a tela que salta dele: `sai` = quando a tela vem para a frente (-999 = já está na frente),
 *  `volta` = quando volta para dentro. Com rastro e sombra que cresce no voo. */
const QuestaoSalta: React.FC<{ celEm: number; sai: number; volta?: number; certa: number }> = ({ celEm, sai, volta, certa }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ida = sai < -900 ? 1 : mola(f, fps, sai, { damping: 16, stiffness: 170 });
  const vol = volta === undefined ? 0 : mola(f, fps, volta, { damping: 18, stiffness: 190 });
  const p = Math.max(0, Math.min(1.04, ida - vol));  // 0 = dentro do celular, 1 = na frente
  const x = interpolate(p, [0, 1], [DENTRO.x, FRENTE.x]);
  const y = interpolate(p, [0, 1], [DENTRO.y, FRENTE.y]);
  const e = interpolate(p, [0, 1], [DENTRO.e, FRENTE.e]);
  const voando = Math.abs(ida - Math.round(ida)) + Math.abs(vol - Math.round(vol));
  const naFrente = Math.min(1, p);
  return (
    <>
      <AbsoluteFill style={{ filter: `blur(${naFrente * 6}px) brightness(${1 - naFrente * 0.25})` }}>
        <Celular modelo="cel-frente" x={540} y={CEL.y} largura={CEL.l} em={celEm} de="baixo" flutua={false} telas={[{ em: -999, conteudo: <TelaQuestao certa={certa} /> }]} />
      </AbsoluteFill>
      {f >= celEm + 4 && (
        <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${e}) rotate(${Math.sin(p * Math.PI) * -3}deg)`, transformOrigin: '0 0', borderRadius: 26 + naFrente * 10, overflow: 'hidden', boxShadow: `0 ${20 + naFrente * 30}px ${30 + naFrente * 50}px rgba(8,40,45,${0.15 + naFrente * 0.25})`, filter: voando > 0.08 ? `blur(${Math.min(voando * 10, 5)}px)` : undefined, opacity: p > 0.02 || f > celEm + 10 ? 1 : 0 }}>
          <CartaoQuestao certa={certa} />
        </div>
      )}
      {sai > -900 && <Efeito nome="whoosh" em={sai - 2} volume={0.35} />}
      {sai > -900 && <Efeito nome="pop" em={sai + 6} volume={0.3} />}
      {volta !== undefined && <Efeito nome="whoosh" em={volta - 2} volume={0.3} />}
    </>
  );
};

const Acerta2: React.FC<PropsCena> = () => (
  <FundoMarca a={AMB.agua}>
    <Titulo texto="Você acerta / *esta questão?*" em={-40} tamanho={110} claro />
    <QuestaoSalta celEm={-6} sai={10} certa={99999} />
    <Aviso claro />
  </FundoMarca>
);

const Banca2: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const qq = useQ();
  const titulo = `Questão da ${qq.banca}, / *banca do concurso de ${d.cidade}*`;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto={titulo} em={a.ini - 10} tamanho={cabe(titulo, 92)} claro />
      <QuestaoSalta celEm={-999} sai={-999} certa={99999} />
      <Contagem em={a.fim} x={900} y={1580} />
      {[0, 15, 30].map((k) => <Efeito key={k} nome="pop" em={a.fim + k} volume={0.3} />)}
      <Aviso claro />
    </FundoMarca>
  );
};

const Resposta2: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  const qq = useQ();
  const certa = q(a, 'letra', 0.5) - 6;  // regra do dono: o destaque vem um pouco antes da palavra
  const volta = Math.min(certa + 22, duracao - 16);
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto={`Resposta: / *letra ${qq.gabarito}*`} em={a.ini - 10} tamanho={110} claro />
      <QuestaoSalta celEm={-999} sai={-999} volta={volta} certa={certa} />
      <Obj nome="icone_acerto" x={880} y={1500} tamanho={220} em={certa} de="gira" />
      <Efeito nome="ding" em={certa} volume={0.45} />
      <Aviso claro />
    </FundoMarca>
  );
};

const App2 = cenaApp('No Fuse Aprova / *tem muito mais.*', (d) => {
  const mil = Math.floor((d.questao?.questoes_banca ?? 0) / 1000);
  return [
    { icone: 'icone_acerto', texto: mil ? `+${mil} mil questões da ${d.banca}` : `Questões da ${d.banca}`, k: 'questoes' },
    { icone: 'icone_simulados', texto: `Simulados no estilo da ${d.banca}`, k: 'simulados' },
    { icone: 'icone_revisao', texto: 'Revisão do que errou', k: 'revisao' },
  ];
});

/* ---- 3 · prazo ------------------------------------------------------------------------------------ */
// Dono 20/12: mesma técnica e mesmo padrão visual do 1-salário aprovado. Data em 3D → pilha de livros → caderno da banca → app.
const MESES3 = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const Prova3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [, mes, dia] = d.prova.split('-').map(Number);
  const troca = q(a, 'dia', 0.45) - 10;
  const abre = interpolate(f, [0, 22], [0, 1], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 4 });
  const m = mola(f, fps, troca, { damping: 18, stiffness: 90 });
  const giro = interpolate(f, [0, troca], [-0.22, 0.1], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 2 }) * (1 - m);
  const t = `Dia da prova / do *concurso* / *de ${d.cidade}*`;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Clarao x={540} y={930 + 110 * m} cor="0,175,180" raio={760} forca={0.5} />
      <div style={{ position: 'absolute', left: 240, width: 600, top: 1135 + 110 * m, height: 54, borderRadius: '50%', background: 'rgba(0,14,18,0.6)', filter: 'blur(28px)' }} />
      <Palco ambiente={0.7} forcaLuz={2.1} luz={[-4, 9, 9]}>
        <pointLight position={[interpolate(f, [0, 100], [-6, 6], CLAMP), 1.6, 3.2]} intensity={26} color="#FFA640" />
        <group position={px(540, 930 + 110 * m)} rotation={[0.14, giro + Math.sin(f / 40) * 0.04, 0]} scale={1.06 - 0.06 * abre}>
          <Valor3D texto={String(dia)} largura={dia > 9 ? 6.4 : 3.4} cor="#FF5A0A" />
        </group>
      </Palco>
      <Titulo texto={t} em={troca} tamanho={Math.min(104, cabe(t, 104))} y={30} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1230 + 110 * m, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 124, lineHeight: 1, color: '#FFF4E6' }}>de {MESES3[mes - 1]}</div>
      <Efeito nome="ding" em={2} volume={0.3} />
      <Efeito nome="whoosh" em={troca} volume={0.25} />
      <Aviso />
    </FundoMarca>
  );
};

/** Caderno de prova com a faixa e o texto da capa (mesma posição nas cenas 2 e 3, para o corte ficar invisível). */
const Caderno3: React.FC<{ capa: string; tam: number; salto?: number }> = ({ capa, tam, salto = 1 }) => (
  <Peca nome="prova" x={536} y={1090} largura={960}>
    <div style={{ position: 'absolute', left: 138, top: 138, width: 844, height: 302, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 130, color: '#FBF7EF' }}>Prova</div>
    <div style={{ position: 'absolute', left: 138, top: 600, width: 844, height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: tam, lineHeight: 1, color: M.petroleo, transform: `scale(${0.8 + 0.2 * salto})`, opacity: Math.min(1, salto * 2) }}>{capa}</div>
  </Peca>
);

/** "Não dá tempo de estudar tudo. Dá tempo de estudar o que cai.": a pilha sai e fica só o caderno da prova. */
const Tempo3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const troca = q(a, 'tudo', 0.49) + 12;
  const m = mola(f, fps, a.ini - 8, { damping: 15, stiffness: 110 });
  const s = interpolate(f, [troca, troca + 8], [0, 1], { ...CLAMP, easing: (t) => t * t });
  const c = mola(f, fps, troca + 3, { damping: 16, stiffness: 120 });
  return (
    <FundoMarca a={AMB.pessego}>
      {s < 1 ? (
        <>
          <div style={{ position: 'absolute', inset: 0, opacity: 1 - s }}><Titulo texto="Não dá tempo de / *estudar tudo.*" em={a.ini - 8} tamanho={104} y={30} claro /></div>
          <div style={{ position: 'absolute', inset: 0, transform: `translate(${s * -1150}px, ${(1 - m) * 1200}px) rotate(${s * -5}deg)` }}>
            <Peca nome="livros" x={540} y={1080} largura={800} />
          </div>
        </>
      ) : null}
      {f >= troca ? (
        <>
          <Titulo texto="Dá tempo de estudar / *o que cai.*" em={troca + 9} tamanho={98} y={30} claro />
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - c) * 1100}px)` }}><Caderno3 capa="O que cai" tam={170} /></div>
        </>
      ) : null}
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.3} />
      <Efeito nome="whoosh" em={troca} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** "E quem decide o que cai é a UniFil": o caderno fica e a capa passa a mostrar a banca. */
const Banca3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const em = a.ini + 8;
  const t = `Quem decide / *é a ${d.banca}.*`;
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={t} em={a.ini - 4} tamanho={cabe(t, 104)} y={30} claro />
      <Caderno3 capa={f < em ? 'O que cai' : d.banca} tam={f < em ? 170 : d.banca.length > 9 ? 130 : 210} salto={f < em ? 1 : mola(f, fps, em, { damping: 11, stiffness: 190 })} />
      <Efeito nome="pop" em={em} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* ---- 4 · oferta ----------------------------------------------------------------------------------- */
// Dono 20/12: padrão do 1-salário. Preço em 3D → parcela → salário → app → o 197 gira e vira o preço cheio → botão.
/** Número 3D no centro com legenda; desce quando o título entra (igual ao salário). A animação nunca espera a fala. */
const Numero4: React.FC<{ texto: string; largura: number; cor?: string; troca: number; giro?: number; legenda: React.ReactNode; acima?: string }> = ({ texto, largura, cor = '#FF5A0A', troca, giro: volta = 0, legenda, acima }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abre = interpolate(f, [0, 22], [0, 1], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 4 });
  const m = mola(f, fps, troca, { damping: 18, stiffness: 90 });
  const giro = interpolate(f, [0, troca], [-0.3, 0.12], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 2 }) * (1 - m);
  const y = 950 + 110 * m;
  return (
    <>
      <Clarao x={540} y={y} cor="0,175,180" raio={760} forca={0.5} />
      <div style={{ position: 'absolute', left: 160, width: 760, top: y + 170, height: 54, borderRadius: '50%', background: 'rgba(0,14,18,0.6)', filter: 'blur(28px)' }} />
      {acima ? <div style={{ position: 'absolute', left: 0, right: 0, top: y - 410, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 100, lineHeight: 1, color: '#FFF4E6' }}>{acima}</div> : null}
      <Palco ambiente={0.7} forcaLuz={2.1} luz={[-4, 9, 9]}>
        <pointLight position={[interpolate(f, [0, 110], [-7, 7], CLAMP), 1.6, 3.2]} intensity={30} color="#FFA640" />
        <group position={px(540, y)} rotation={[0.14, giro * 0.6 + volta + Math.sin(f / 40) * 0.04, 0]} scale={1.06 - 0.06 * abre}>
          <group position={[-largura / 2 + 0.55, 1.95, 0]}><Valor3D texto="R$" largura={1.3} cor="#FFF4E6" /></group>
          <Valor3D texto={texto} largura={largura} cor={cor} />
        </group>
      </Palco>
      <div style={{ position: 'absolute', left: 0, right: 0, top: y + 240, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 100, lineHeight: 1, color: '#FFF4E6' }}>{legenda}</div>
    </>
  );
};

/** "R$ 197. Esse é o preço do curso preparatório pra você passar no concurso de Sengés." */
const Preco4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const troca = q(a, 'esse', 0.5) - 8;
  const t = `Curso preparatório / pro concurso / *de ${d.cidade}*`;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Numero4 texto="197" largura={6} troca={troca} legenda="na promoção" />
      <Titulo texto={t} em={troca} tamanho={Math.min(100, cabe(t, 100))} y={30} />
      <Efeito nome="ding" em={2} volume={0.3} />
      <Efeito nome="whoosh" em={troca} volume={0.25} />
      <Aviso />
    </FundoMarca>
  );
};

/** "Dá menos de R$ 33 por mês, em 6x sem juros.": a maquininha entra com a parcela já na tela. */
const Parcelas4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, a.ini - 10, { damping: 15, stiffness: 120 });
  const sj = mola(f, fps, q(a, 'seis', 0.3) - 4, { damping: 12, stiffness: 190 });
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto="Menos de R$ 33 / *por mês.*" em={a.ini - 10} tamanho={110} y={30} claro />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - m) * 1200}px) rotate(${(1 - m) * 8}deg)` }}>
        <Peca nome="maquina" x={540} y={1120} largura={1000} ry={Math.sin(f / 30) * 3}>
          <div style={{ position: 'absolute', left: 368, top: 243, width: 389, height: 359, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, color: M.petroleo, background: 'linear-gradient(180deg, #FFFFFF, #EEF7F6)' }}>
            <div style={{ fontSize: 70 }}>6x de</div>
            <div style={{ fontSize: 112, color: M.laranja, marginTop: 6 }}><span style={{ fontSize: 50 }}>R$ </span>32,83</div>
            <div style={{ marginTop: 18, padding: '8px 22px', borderRadius: 30, background: M.petroleo, color: '#fff', fontSize: 44, transform: `scale(${sj})` }}>sem juros</div>
          </div>
        </Peca>
      </div>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      <Efeito nome="pop" em={q(a, 'seis', 0.3) - 4} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** "Pra disputar uma vaga de guarda civil que paga R$ 2.832 por mês.": o crachá do cargo desce com o salário. */
const Salario4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD() as DadosAnuncio & { cargo_curto?: string };
  const e = useE();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, a.ini - 10, { damping: 13, stiffness: 95 });
  const v = mola(f, fps, a.ini + 2, { damping: 12, stiffness: 170 });
  const curto = d.cargo_curto ?? e?.nome ?? '';
  const t = `Vaga de / *${curto.toLowerCase()}* / em ${d.cidade}`;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto={t} em={a.ini - 10} tamanho={Math.min(104, cabe(t, 104))} y={30} claro />
      <div style={{ position: 'absolute', inset: 0, WebkitMaskImage: 'linear-gradient(180deg, transparent 560px, #000 700px)' }}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px -400px', transform: `translateY(${(1 - m) * -1300}px) rotate(${(1 - m) * 9 + Math.sin(f / 20) * 1.1}deg)` }}>
          <Peca nome="cracha" x={540} y={-300 + 922} largura={1230}>
            <div style={{ position: 'absolute', left: 315, top: 936, width: 394, height: 102, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: curto.length > 16 ? 28 : 40, color: '#fff' }}>{curto}</div>
            <div style={{ position: 'absolute', left: 300, top: 1090, width: 424, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, color: M.petroleo, transform: `scale(${0.7 + 0.3 * v})`, opacity: Math.min(1, v * 2) }}>
              <div style={{ fontSize: 50, color: M.petroleo }}>salário</div>
              <div style={{ fontSize: 118, color: M.laranja, marginTop: 6 }}><span style={{ fontSize: 56 }}>R$ </span>{valor(e?.valor ?? 0)}</div>
              <div style={{ fontSize: 56, marginTop: 6 }}>por mês</div>
            </div>
          </Peca>
        </div>
      </div>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      <Efeito nome="ding" em={a.ini + 2} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** "Mas o R$ 197 é promoção e vai só até 6 de janeiro. Depois, fica R$ 297.": o calendário vira até o dia; depois cai o carimbo. */
const Prazo4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD() as DadosAnuncio & { preco?: { cheio: number } };
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [, mes, dia] = d.r197_ate.split('-').map(Number);
  const depois = q(a, 'depois', 0.9) - 4;
  const c = mola(f, fps, depois, { damping: 10, stiffness: 210 });
  const carimbo = f >= depois ? (
    <div style={{ position: 'absolute', left: 326, top: 1000, width: 470, height: 250, borderRadius: 30, border: '12px solid #D9480F', color: '#D9480F', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, background: 'rgba(255,248,240,0.9)', transform: `rotate(-12deg) scale(${2.2 - 1.2 * c})`, opacity: Math.min(1, c * 2), boxShadow: '0 18px 30px rgba(120,40,0,0.25)' }}>
      <div style={{ fontSize: 54 }}>depois</div>
      <div style={{ fontSize: 120 }}>R$ {d.preco?.cheio ?? 297}</div>
    </div>
  ) : null;
  return (
    <FundoMarca a={AMB.pessego}>
      <Calendario1 em={a.ini - 8} chega={Math.max(a.ini + 14, q(a, 'janeiro', 0.6) - 2)} data={d.r197_ate} rotulo={f >= depois ? '' : 'último dia do R$ 197'}
        titulo={`R$ 197 só até / *${dia} de ${MESES3[mes - 1]}.*`} carimbo={carimbo} />
      <Efeito nome="pop" em={depois} volume={0.45} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* ---- 6 · grupo ------------------------------------------------------------------------------------ */
const CelGrupo: React.FC<{ em: number; telaEm: number }> = ({ em, telaEm }) => (
  <Celular modelo="cel-frente" x={540} y={1060} largura={430} em={em} de="zoom" flutua={false} telas={[{ em: -999, conteudo: <TelaGrupo em={telaEm} /> }]} />
);

const Grupo1: React.FC<PropsCena> = () => (
  <FundoMarca a={AMB.agua}>
    <Titulo texto="Uma questão por dia, / *grátis no WhatsApp.*" em={-40} tamanho={92} claro />
    <CelGrupo em={-30} telaEm={-20} />
    <Aviso claro />
  </FundoMarca>
);

const Grupo2: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const titulo = `Grupo do Fuse Aprova / *pro concurso de ${d.cidade}*`;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto={titulo} em={a.ini - 6} tamanho={cabe(titulo, 92)} claro />
      <CelGrupo em={-30} telaEm={-20} />
      <Obj nome="mascote_explicando" x={880} y={1380} tamanho={300} em={a.ini + 8} de="baixo" />
      <Aviso claro />
    </FundoMarca>
  );
};

/** 8h a questão, 20h a resposta: dois cartões com ícones oficiais. */
const Horarios: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const vinte = q(a, 'vinte', 0.55);
  const cartao = (em: number, hora: string, texto: string, icone: Nome3D, y: number) => (
    <Revela em={em} style={{ position: 'absolute', left: 110, right: 110, top: y }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 34, padding: '30px 40px', borderRadius: 40, background: '#fff', boxShadow: '0 30px 60px rgba(0,69,76,0.2)' }}>
        <Img src={staticFile(`img/marca3d/${icone}.png`)} style={{ width: 150, height: 150, objectFit: 'contain' }} />
        <div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 110, lineHeight: 1, color: M.laranja }}>{hora}</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 50, color: M.petroleo }}>{texto}</div>
        </div>
      </div>
    </Revela>
  );
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="Todo dia / *no grupo*" em={a.ini - 6} tamanho={116} claro />
      {cartao(a.ini + 2, '8h', 'a questão', 'icone_dica', 640)}
      {cartao(vinte, '20h', 'a resposta comentada', 'icone_acerto', 1020)}
      <Efeito nome="pop" em={a.ini + 2} volume={0.35} />
      <Efeito nome="pop" em={vinte} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

const App6 = cenaApp('E no app: / *o curso completo.*', (_d, e) => [
  { icone: 'icone_especificos_cargo', texto: e ? `Trilha de ${e.nome}` : 'Trilha completa', k: 'trilha' },
  { icone: 'icone_simulados', texto: 'Simulados', k: 'simulados' },
]);

/** "Toque no botão e entre no grupo": a Capi e o botão verde. */
const Botao6: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto="Toque no botão / *e entre no grupo.*" em={a.ini - 6} tamanho={104} claro />
      <Obj nome="mascote_celebrando" x={540} y={1000} tamanho={460} em={a.ini - 4} de="baixo" />
      <BotaoGrupo em={a.ini + 4} y={1330} />
      <Efeito nome="pop" em={a.ini + 4} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};


/* ---- 7 · apresentador (clipe gerado por IA, entra como dado do concurso) ------------------------------- */
const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

/** Legenda grande do clipe de IA: blocos de até 3 palavras, quebra na pontuação; os destaques (a cidade, "de graça")
 *  ficam sozinhos, na tarja. */
export const blocos = (ws: string[], destaques: string[]): { de: number; ws: string[]; tarja: boolean }[] => {
  const marca = ws.map(() => false);
  for (const frase of destaques.map((x) => x.split(/\s+/).map(semAcento))) {
    for (let i = 0; i + frase.length <= ws.length; i++) {
      if (frase.every((p, j) => semAcento(ws[i + j]) === p)) frase.forEach((_, j) => (marca[i + j] = true));
    }
  }
  const out: { de: number; ws: string[]; tarja: boolean }[] = [];
  let trecho: number[] = [];
  const fecha = () => {
    const n = Math.ceil(trecho.length / 3);
    for (let g = 0, k = 0; g < n; g++) {
      const tam = Math.ceil((trecho.length - k) / (n - g));
      out.push({ de: trecho[k], ws: trecho.slice(k, k + tam).map((i) => ws[i]), tarja: false });
      k += tam;
    }
    trecho = [];
  };
  ws.forEach((w, i) => {
    if (marca[i]) {
      fecha();
      const ult = out[out.length - 1];
      if (ult?.tarja && ult.de + ult.ws.length === i && !/[?!.,:;]$/.test(ws[i - 1])) ult.ws.push(w);
      else out.push({ de: i, ws: [w], tarja: true });
      return;
    }
    trecho.push(i);
    if (/[?!.,:;]$/.test(w)) fecha();
  });
  fecha();
  return out;
};

type Clipe = { video: string; texto: string; palavras?: [string, number][]; destaques?: string[] };
/** Cena do clipe de IA em tela cheia, sem logo, com a legenda grande no tempo da fala. `y`: centro da legenda
 *  (fora dos rostos); `cor`: a tarja dos destaques. */
export const cenaClipe = ({ y = 1300, cor = M.laranjaVivo, sombraCor = 'rgba(168,56,11,0.45)', letra = 1, Meio }: { y?: number; cor?: string; sombraCor?: string; letra?: number; Meio?: React.FC<{ t: (i: number) => number }> } = {}): React.FC<PropsCena> => ({ falas }) => {
  const [a] = falas;
  const d = useD() as DadosAnuncio;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ap = d.apresentador as Clipe;
  const src = staticFile(ap.video);
  const ws = ap.palavras ? ap.palavras.map((p) => p[0]) : ap.texto.split(/\s+/);
  const seg = (i: number) => (ap.palavras ? ap.palavras[i]?.[1] : a.palavras?.[i]?.[1]) ?? 0;
  const t = (i: number) => a.ini + Math.round(seg(i) * fps);
  const bs = blocos(ws, ap.destaques ?? [d.cidade]);
  const atual = [...bs].reverse().find((b) => f >= t(b.de) - 2) ?? bs[0];
  const m = mola(f, fps, t(atual.de) - 2, { damping: 12, stiffness: 220 });
  // o áudio do clipe começa 8 quadros depois (scripts/anuncio.py): o vídeo dura a fala + 8; depois o último quadro fica parado
  const dur = a.fim - a.ini + 8 - 3;
  // entra de perto (punch-in) e respira devagar; a origem alta não corta os rostos
  const z = interpolate(f, [0, 10], [1.12, 1.02], { ...CLAMP, easing: (x) => 1 - (1 - x) ** 3 }) + interpolate(f, [10, dur], [0, 0.05], CLAMP);
  const emCima = y < 960;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '50% 28%' }}>
        <Sequence durationInFrames={dur}>
          <OffthreadVideo src={src} muted />
        </Sequence>
        <Sequence from={dur}>
          <Freeze frame={dur - 1}>
            <OffthreadVideo src={src} muted />
          </Freeze>
        </Sequence>
      </AbsoluteFill>
      <Vinheta forca={0.35} />
      <Sombra de={emCima ? 'topo' : 'base'} altura={emCima ? 700 : 1000} forca={emCima ? 0.45 : 0.55} />
      {Meio && <Meio t={t} />}
      <div style={{ position: 'absolute', left: 60, right: 60, top: y - 150, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * m})`, opacity: Math.min(1, m * 2.5), filter: m < 0.6 ? `blur(${(0.6 - m) * 14}px)` : undefined }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: (atual.tarja ? 150 : 124) * letra, lineHeight: 1.05, textAlign: 'center', color: '#fff', textShadow: atual.tarja ? 'none' : '0 6px 0 rgba(0,40,45,0.55), 0 14px 40px rgba(0,0,0,0.45)', ...(atual.tarja ? { background: cor, padding: '10px 44px 22px', borderRadius: 26, transform: 'rotate(-3deg)', boxShadow: `0 24px 50px ${sombraCor}, inset 0 -10px 0 rgba(0,0,0,0.12)` } : {}) }}>
          {atual.ws.join(' ')}
        </div>
      </div>
      <Grao forca={0.08} />
      {bs.map((b) => <Efeito key={b.de} nome={b.tarja ? 'ding' : 'pop'} em={t(b.de) - 2} volume={b.tarja ? 0.35 : 0.14} />)}
      <Aviso />
    </AbsoluteFill>
  );
};
const Apresentador7 = cenaClipe();

/** Faísca: raios curtos que estouram em volta do logo. */
export const Faisca: React.FC<{ em: number; x: number; y: number; raio?: number }> = ({ em, x, y, raio = 330 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [em, em + 18], [0, 1], { ...CLAMP, easing: (v) => 1 - (1 - v) ** 3 });
  if (f < em || p >= 1) return null;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
      {Array.from({ length: 16 }, (_, i) => {
        const ang = (i / 16) * Math.PI * 2 + 0.2;
        const r0 = raio * (0.55 + 0.45 * p);
        const r1 = raio * (0.7 + 0.75 * p);
        return <line key={i} x1={x + Math.cos(ang) * r0} y1={y + Math.sin(ang) * r0} x2={x + Math.cos(ang) * r1} y2={y + Math.sin(ang) * r1} stroke={i % 2 ? M.laranjaVivo : M.turquesa} strokeWidth={16 * (1 - p)} strokeLinecap="round" />;
      })}
    </svg>
  );
};

/** "Esse é o Fuse Aprova": a marca grande num cartão branco, com estouro, faísca e a Capi 3D. */
const Logo7: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const em = a.ini - 6;
  const m = mola(f, fps, em, { damping: 9, stiffness: 170 });
  const brilho = interpolate(f, [em + 6, em + 34], [-40, 140], CLAMP);
  return (
    <FundoMarca a={AMB.marfim}>
      <Clarao x={540} y={820} cor="255,178,122" raio={620} forca={0.45} />
      <div style={{ position: 'absolute', left: 540 - 440, top: 820 - 170, width: 880, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 56, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,40,45,0.24)', transform: `scale(${0.5 + 0.5 * m}) rotate(${(1 - m) * -6}deg)`, opacity: Math.min(1, m * 2) }}>
        <Img src={staticFile('img/logo-completa.webp')} style={{ width: 760 }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${brilho - 15}%, rgba(255,255,255,0.8) ${brilho}%, transparent ${brilho + 15}%)` }} />
      </div>
      <Faisca em={em + 2} x={540} y={820} raio={440} />
      <Obj nome="mascote_celebrando" x={540} y={1330} tamanho={520} em={em + 6} de="baixo" />
      <Efeito nome="pop" em={em + 2} volume={0.45} />
      <Efeito nome="ding" em={em + 8} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** O dado real: o cargo, o salário no cartão 3D e as pílulas de vagas e data. */
const Dado7: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const e = useE();
  const nome = e ? e.nome : d.orgao;
  const itens = [d.vagas ? `${d.vagas} ${d.vagas === 1 ? 'vaga' : 'vagas'}` : 'Cadastro reserva', `Prova ${dm(d.prova)}`];
  const pil = a.ini + 34; // depois do salário contar
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={`*${nome}*`} em={a.ini - 6} tamanho={cabe(nome, 104)} claro />
      {e ? <CartaoSalario em={a.ini - 4} cargo={nome} v={e.valor} /> : null}
      {itens.map((t, i) => <Pilula key={t} em={pil + i * 8} texto={t} x={[310, 770][i]} y={1440} claro />)}
      <Efeito nome="whoosh" em={a.ini - 4} volume={0.35} />
      <Efeito nome="ding" em={a.ini + 22} volume={0.35} />
      {itens.map((t, i) => <Efeito key={t} nome="pop" em={pil + i * 8} volume={0.25} />)}
      <Aviso claro />
    </FundoMarca>
  );
};

const App7 = cenaApp('Estude / *pelo app.*', (d) => {
  const mil = Math.floor((d.questao?.questoes_banca ?? 0) / 1000);
  return [
    { icone: 'icone_especificos_cargo', texto: 'Só o que cai no seu cargo', k: 'trilha' },
    { icone: 'icone_acerto', texto: mil ? `+${mil} mil questões da ${d.banca}` : `Questões da ${d.banca}`, k: 'questoes' },
    { icone: 'icone_simulados', texto: `Simulados no estilo da ${d.banca}`, k: 'simulados' },
    { icone: 'icone_revisao', texto: 'Revisão do que errou', k: 'revisao' },
  ];
});

/** A frase da regra de copy com o cartão de preço (o carnê fechado do v88) e a data do R$ 197. */
const Oferta7: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const frase = fraseOferta(d);
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={frase} em={a.ini - 6} tamanho={cabe(frase, 78)} claro />
      <Carne em={a.ini + 4} abre={99999} destaca={99999} />
      <Revela em={a.ini + 22} style={{ position: 'absolute', left: 0, right: 0, top: 1430, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: M.petroleo }}>
          até {dm(d.r197_ate)} · <span style={{ color: M.laranja }}>6x de R$ 32,83</span>
        </div>
      </Revela>
      <Efeito nome="whoosh" em={a.ini + 4} volume={0.35} />
      <Efeito nome="pop" em={a.ini + 22} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};


/** "R$ 2.832 por mês… trabalhando na sua cidade": o valor enorme em cima e o crachá 3D do cargo no centro. */
const Salario7: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const e = useE()!; // o formato do apresentador exige um cargo com salário (scripts/anuncio.py)
  const f = useCurrentFrame();
  const cidade = q(a, 'trabalhando', 0.6);
  const conta = Math.round(interpolate(f, [a.ini - 4, a.ini + 22], [0, e.valor], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 3 }));
  const corte = e.nome.indexOf(' ', 8) > 0 ? e.nome.indexOf(' ', 8) : e.nome.length;
  return (
    <FundoMarca a={AMB.pessego}>
      <Revela em={a.ini - 8} style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, color: M.laranja, lineHeight: 1 }}>
        <span style={{ fontSize: 90, verticalAlign: 'top', marginRight: 10 }}>R$</span>
        <span style={{ fontSize: 230 }}>{valor(conta)}</span>
        <div style={{ fontSize: 70, color: M.petroleo, marginTop: 6 }}>por mês</div>
      </Revela>
      <Cracha em={a.ini} linhas={[e.nome.slice(0, corte), e.nome.slice(corte + 1)]} topo={640} escala={0.86} />
      <Obj nome="icone_localizacao" x={850} y={1260} tamanho={210} em={cidade} de="cima" />
      <Efeito nome="ding" em={a.ini + 22} volume={0.4} />
      <Efeito nome="pop" em={cidade} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** A vaga: três cartões entram um a um no tempo da fala (vagas, escolaridade, data da prova). */
const Vaga7: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const e = useE()!; // o formato do apresentador exige um cargo com salário (scripts/anuncio.py)
  const nivel = /médio/i.test(e.nivel) ? 'Só ensino médio' : /fundamental/i.test(e.nivel) ? 'Só ensino fundamental' : /técnico/i.test(e.nivel) ? 'Ensino técnico' : 'Ensino superior';
  const itens: [number, string, Nome3D][] = [
    [q(a, ['vagas', 'vaga'], 0.15) - 4, d.vagas ? `${d.vagas} ${d.vagas === 1 ? 'vaga' : 'vagas'}` : 'Cadastro reserva', 'icone_perfil'],
    [q(a, 'ensino', 0.45) - 4, nivel, 'icone_livro_portugues'],
    [q(a, 'prova', 0.7) - 4, `Prova ${dm(d.prova)}`, 'icone_calendario'],
  ];
  const titulo = `Concurso da / *${d.orgao}*`;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto={titulo} em={a.ini - 6} tamanho={cabe(titulo, 100)} claro />
      {itens.map(([em, texto, icone], i) => (
        <Revela key={texto} em={em} style={{ position: 'absolute', left: 120, right: 120, top: 560 + i * 300 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, padding: '28px 44px', borderRadius: 40, background: '#fff', boxShadow: '0 30px 60px rgba(0,69,76,0.2)' }}>
            <Img src={staticFile(`img/marca3d/${icone}.png`)} style={{ width: 150, height: 150, objectFit: 'contain' }} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 78, lineHeight: 1.05, color: i === 2 ? M.laranja : M.petroleo }}>{texto}</div>
          </div>
        </Revela>
      ))}
      {itens.map(([em, texto]) => <Efeito key={texto} nome="pop" em={em} volume={0.35} />)}
      <Aviso claro />
    </FundoMarca>
  );
};

const AppAp = cenaApp('Quem vai passar / *já começou.*', (d, e) => {
  const mil = Math.floor((d.questao?.questoes_banca ?? 0) / 1000);
  return [
    { icone: 'icone_especificos_cargo', texto: `Só o que cai pra ${e!.nome}`, k: 'cai' },
    { icone: 'icone_acerto', texto: mil ? `+${mil} mil questões da ${d.banca}` : `Questões da ${d.banca}`, k: 'questoes' },
    { icone: 'icone_simulados', texto: `Simulados no estilo da ${d.banca}`, k: 'simulados' },
  ];
});

/** Oferta: a frase da regra de copy, o cartão de R$ 197 e a data com o parcelamento. */
const OfertaAp: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const frase = fraseOferta(d);
  const preco = q(a, 'cento', 0.5);
  const parcela = q(a, 'parcelar', 0.85);
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={frase} em={a.ini - 6} tamanho={cabe(frase, 78)} claro />
      <Carne em={a.ini + 6} abre={parcela} destaca={parcela + 6} />
      <Revela em={preco + 10} style={{ position: 'absolute', left: 0, right: 0, top: 1430, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: M.petroleo }}>
          R$ 197 até {dm(d.r197_ate)} · <span style={{ color: M.laranja }}>6x de R$ 32,83</span>
        </div>
      </Revela>
      <Efeito nome="whoosh" em={a.ini + 6} volume={0.35} />
      <Efeito nome="pop" em={preco + 10} volume={0.3} />
      <Efeito nome="whoosh" em={parcela} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** Encerramento: o logo grande (só aqui), faísca e o botão do site. */
const FechoAp: React.FC<PropsCena & { botaoY?: number }> = ({ falas, botaoY = 1130 }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const em = a.ini - 6;
  const m = mola(f, fps, em, { damping: 9, stiffness: 170 });
  const brilho = interpolate(f, [em + 6, em + 34], [-40, 140], CLAMP);
  return (
    <FundoMarca a={AMB.petroleo}>
      <Clarao x={540} y={760} cor="255,178,122" raio={640} forca={0.35} />
      <div style={{ position: 'absolute', left: 540 - 440, top: 760 - 170, width: 880, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 56, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.35)', transform: `scale(${0.5 + 0.5 * m}) rotate(${(1 - m) * -6}deg)`, opacity: Math.min(1, m * 2) }}>
        <Img src={staticFile('img/logo-completa.webp')} style={{ width: 760 }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${brilho - 15}%, rgba(255,255,255,0.8) ${brilho}%, transparent ${brilho + 15}%)` }} />
      </div>
      <Faisca em={em + 2} x={540} y={760} raio={440} />
      <BotaoSite em={em + 12} y={botaoY} />
      <Efeito nome="pop" em={em + 2} volume={0.45} />
      <Efeito nome="pop" em={em + 12} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

/** Fechamento dos vídeos sem apresentador: a chamada, o logo grande, o botão e a Capi comemorando. */
const Encerra: React.FC<PropsCena> = (p) => {
  const em = p.falas[0].ini - 6;
  return (
    <>
      <FechoAp {...p} botaoY={1050} />
      <Titulo texto="Comece a estudar / *hoje mesmo.*" em={em} tamanho={110} />
      <Obj nome="mascote_celebrando" x={540} y={1530} tamanho={420} em={em + 8} de="baixo" />
    </>
  );
};

/* ---- montagem ------------------------------------------------------------------------------------- */
export const PILOTO = {
  '1': { ordem: ['gancho', 'vagas', 'banca', 'app', 'fecho', 'encerra'], cenas: { gancho: Salario1, vagas: Vagas1, banca: Banca1, app: App1, fecho: Fecho, encerra: Encerra }, sobra: { gancho: -4, vagas: -4, banca: 4, app: -6, fecho: -2, encerra: 14 }, trilha: 'audio/concursos/_trilha/1.wav' },
  '2': { ordem: ['gancho', 'banca', 'resposta', 'app', 'fecho', 'encerra'], cenas: { gancho: Acerta2, banca: Banca2, resposta: Resposta2, app: App2, fecho: Fecho, encerra: Encerra }, sobra: { gancho: -6, banca: 40, resposta: -4, app: -6, fecho: -2, encerra: 14 }, trilha: 'audio/concursos/_trilha/3.wav' },
  '3': { ordem: ['gancho', 'tempo', 'banca', 'app', 'fecho', 'encerra'], cenas: { gancho: Prova3, tempo: Tempo3, banca: Banca3, app: App1, fecho: Fecho, encerra: Encerra }, sobra: { gancho: -4, tempo: -4, banca: 4, app: -6, fecho: -2, encerra: 14 }, trilha: 'audio/concursos/_trilha/5.wav' },
  '4': { ordem: ['gancho', 'parcelas', 'salario', 'app', 'prazo', 'encerra'], cenas: { gancho: Preco4, parcelas: Parcelas4, salario: Salario4, app: App1, prazo: Prazo4, encerra: Encerra }, sobra: { gancho: -4, parcelas: -4, salario: -4, app: -6, prazo: -2, encerra: 14 }, trilha: 'audio/concursos/_trilha/4.wav' },
  apresentador: { ordem: ['gancho', 'salario', 'vaga', 'app', 'oferta', 'fecho'], cenas: { gancho: Apresentador7, salario: Salario7, vaga: Vaga7, app: AppAp, oferta: OfertaAp, fecho: FechoAp }, sobra: { gancho: -12, salario: -8, vaga: -8, app: -8, oferta: -6, fecho: 14 }, trilha: 'audio/concursos/_trilha/1.wav' },
  grupo: { ordem: ['gancho', 'grupo', 'horarios', 'app', 'botao'], cenas: { gancho: Grupo1, grupo: Grupo2, horarios: Horarios, app: App6, botao: Botao6 }, sobra: { gancho: -4, grupo: -6, horarios: -6, app: -6, botao: 14 }, trilha: 'audio/concursos/_trilha/2.wav' },
};
