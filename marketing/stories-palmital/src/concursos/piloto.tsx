// Piloto de Sengés (27/12), refeito na identidade do Fuse Aprova dos v87 e v88 aprovados: fundos claros do app (água,
// pêssego, marfim) com o petróleo só de contraste, manchete com tarja, um elemento 3D oficial por tela, celular com as
// telas reais e etiquetas que entram uma a uma, e fecho com o ícone do app. Nada do dourado de fim de ano.
// Ordem da comunicação (pedido do dono): o gancho primeiro (cargo e salário, a questão, a data, o preço), logo depois de
// qual concurso é e que o Fuse Aprova tem o preparatório, e todo vídeo termina em app → preço → fecho.
import React from 'react';
import { AbsoluteFill, Freeze, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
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

/** Calendário de mesa que vira as folhas até o dia da prova. */
const Calendario: React.FC<{ em: number; iso: string }> = ({ em, iso }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 12, stiffness: 90 });
  const [ano, mes, dia] = iso.split('-').map(Number);
  const meses = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
  const corre = interpolate(f, [em, em + 30], [1, dia], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 2 });
  const n = Math.floor(corre);
  const vira = n < dia ? corre - n : 1; // a folha de cima tomba a cada número
  return (
    <div style={{ position: 'absolute', left: 540 - 320, top: 600, width: 640, height: 720, perspective: 1800, opacity: Math.min(1, m * 2), transform: `translateY(${(1 - m) * 400}px) rotate(${(1 - m) * -8}deg)` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 48, background: '#fff', boxShadow: '0 50px 90px rgba(0,69,76,0.28)', overflow: 'hidden' }}>
        <div style={{ height: 170, background: `linear-gradient(135deg, ${M.laranjaVivo}, ${M.laranja})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 52, letterSpacing: '0.16em', color: '#fff' }}>{meses[mes - 1]} {ano}</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 340, lineHeight: 1, color: M.petroleo }}>{n}</div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 50, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: M.laranja }}>dia da prova</div>
      </div>
      {n < dia ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 170, height: 550, transformOrigin: '50% 0', transform: `rotateX(${vira * 110}deg)`, background: 'linear-gradient(180deg, #fff, #F1F5F5)', borderRadius: '0 0 48px 48px', opacity: 1 - vira * 0.6, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}>
          <div style={{ textAlign: 'center', marginTop: 30, fontFamily: fonte.display, fontWeight: 800, fontSize: 340, lineHeight: 1, color: M.petroleo }}>{n}</div>
        </div>
      ) : null}
      {[160, 480].map((x) => (
        <div key={x} style={{ position: 'absolute', left: x - 18, top: -26, width: 36, height: 70, borderRadius: 18, background: M.petroleo, boxShadow: '0 6px 10px rgba(0,0,0,0.25)' }} />
      ))}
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
type Item = { icone: Nome3D; texto: string; k: string };
const TELAS: Record<string, string> = { cai: 'telas/real-trilha.png', simulado: 'telas/real-simulado.png', trilha: 'telas/real-trilha.png', questoes: 'telas/real-acerto.png', simulados: 'telas/real-simulado.png', revisao: 'telas/real-revisao.png', licao: 'telas/real-trilha.png' };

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
      <Titulo texto={titulo} em={a.ini - 6} tamanho={cabe(titulo, 104)} claro={amb.claro} />
      <Celular modelo="cel-esquerda" x={760} y={1100} largura={430} em={a.ini - 8} de="direita" telas={[{ em: 0, src: 'telas/real-inicio.png' }, ...lista.map((it) => ({ em: it.em, src: TELAS[it.k] ?? 'telas/real-trilha.png' }))]} />
      {lista.map((it, i) => <Etiqueta key={it.k} icone={it.icone} texto={it.texto} em={it.em} x={40} y={720 + i * 175} largura={470} letra={36} de="esquerda" claro={amb.claro} />)}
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
  const preco = promo + 10;  // o preço já vem com o cartão: cartão vazio esperando a voz é proibido
  const depois = Math.max(q(a, 'depois', 0.9) - 6, preco + 12);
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
      <Titulo texto={titulo} em={a.ini - 8} tamanho={cabe(titulo, 104)} />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 900px', transform: `translateY(${-360 * m}px) scale(${1 - 0.5 * m})` }}>
        <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={900} tamanho={360} em={a.ini - 6} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 40, letterSpacing: '0.14em', color: '#7FE3DA', opacity: Math.min(1, mola(f, fps, a.ini + 4) * 2) * (1 - m), transform: `translateY(${m * 60}px)` }}>CURSO PREPARATÓRIO · {d.cidade.toUpperCase()}</div>
      {/* cartão */}
      <div style={{ position: 'absolute', left: 90, top: 700, width: 900, height: 690, borderRadius: 56, background: 'linear-gradient(170deg, #FFFFFF 0%, #F3FBFA 60%, #E3F4F2 100%)', boxShadow: '0 50px 100px rgba(0,20,25,0.55), 0 14px 0 #9CCFCB, inset 0 2px 0 #fff', transform: `translateY(${(1 - m) * 260}px) scale(${0.85 + 0.15 * m}) rotateX(${(1 - m) * 18}deg)`, opacity: Math.min(1, m * 2), overflow: 'hidden', fontFamily: fonte.display, textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${brilho - 12}%, rgba(255,255,255,0.9) ${brilho}%, transparent ${brilho + 12}%)`, pointerEvents: 'none' }} />
        <div style={{ marginTop: 84, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, letterSpacing: '0.14em', color: M.turquesa }}>CURSO PREPARATÓRIO · {d.cidade.toUpperCase()}</div>
        <div style={{ marginTop: 6, fontWeight: 800, fontSize: 50, color: M.petroleo, ...linha(promo) }}>Acesso completo ao app</div>
        <div style={{ marginTop: 4, fontWeight: 800, fontSize: 210, lineHeight: 1, color: M.laranjaVivo, textShadow: `0 3px 0 ${M.laranja}, 0 6px 0 #B9400D, 0 9px 0 #9E360B, 0 24px 30px rgba(168,56,11,0.35)`, transform: `scale(${0.6 + 0.4 * vp})`, opacity: Math.min(1, vp * 2.5) }}>
          <span style={{ fontSize: 92, verticalAlign: 'top', marginRight: 8 }}>R$</span>197
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 18, marginTop: 18, ...linha(preco + 6) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 26px', borderRadius: 40, background: M.petroleo, color: '#fff', fontWeight: 800, fontSize: 40, boxShadow: `0 6px 0 ${M.petroleoEsc}` }}>até {dm(d.r197_ate)}</div>
          <div style={{ display: 'flex', alignItems: 'center', padding: '12px 26px', borderRadius: 40, background: '#E3F4F2', color: M.petroleo, fontWeight: 800, fontSize: 40, boxShadow: '0 6px 0 #B5DCD8' }}>6x sem juros</div>
        </div>
        <div style={{ margin: '30px 70px 0', borderTop: '3px dashed #C4E2DF', paddingTop: 22, fontWeight: 800, fontSize: 40, color: '#5F7A7C', ...linha(depois) }}>
          Depois de {dm(d.r197_ate)}: R$ {cheio}
        </div>
      </div>
      {/* selo PROMOÇÃO e objetos 3D presos ao cartão */}
      <div style={{ position: 'absolute', left: 56, top: 652, padding: '12px 30px 16px', borderRadius: 22, background: `linear-gradient(160deg, ${M.laranjaVivo}, ${M.laranja})`, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 40, letterSpacing: '0.04em', boxShadow: '0 16px 30px rgba(168,56,11,0.5), inset 0 -6px 0 rgba(0,0,0,0.18)', ...(() => { const p = mola(f, fps, promo, { damping: 9, stiffness: 200 }); return { transform: `rotate(-8deg) scale(${p})`, opacity: Math.min(1, p * 2) }; })() }}>PROMOÇÃO</div>
      <Obj nome="icone_coroa_acesso" x={965} y={690} tamanho={160} em={promo + 4} de="gira" />
      <BotaoSite em={Math.min(ult.fim - 20, depois + 8)} y={1530} />
      <Efeito nome="whoosh" em={cartao - 2} volume={0.3} />
      <Efeito nome="pop" em={promo} volume={0.35} />
      <Efeito nome="ding" em={preco} volume={0.45} />
      <Efeito nome="pop" em={depois} volume={0.25} />
      <Aviso />
    </FundoMarca>
  );
};

/* ---- 1 · salário ---------------------------------------------------------------------------------- */
const Salario1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const e = useE();
  const nome = e ? e.nome : 'Salário';
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={`*${nome}*`} em={-40} tamanho={cabe(nome, 104)} claro />
      {e ? <CartaoSalario em={-14} cargo={nome} v={e.valor} /> : null}
      <Obj nome="icone_coroa_acesso" x={860} y={650} tamanho={170} em={a.ini + 10} de="cima" giro={14} />
      <Efeito nome="ding" em={a.ini + 8} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** "É vaga do concurso da Prefeitura de X": crachá do concurso e as pílulas de vagas, escolaridade e data. */
const Concurso: React.FC<PropsCena & { pilulas?: boolean }> = ({ falas, pilulas = true }) => {
  const [a] = falas;
  const d = useD();
  const e = useE();
  const orgao = d.orgao;
  const corte = orgao.lastIndexOf(' de ') > 0 ? orgao.lastIndexOf(' de ') : orgao.length;
  const itens = [
    d.vagas ? `${d.vagas} ${d.vagas === 1 ? 'vaga' : 'vagas'}` : 'Cadastro reserva',
    e ? (/médio/i.test(e.nivel) ? 'Ensino médio' : /fundamental/i.test(e.nivel) ? 'Fundamental' : /técnico/i.test(e.nivel) ? 'Técnico' : 'Superior') : '',
    `Prova ${dm(d.prova)}`,
  ].filter(Boolean);
  const titulo = `Concurso da / *${orgao}*`;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto={titulo} em={a.ini - 6} tamanho={cabe(titulo, 100)} claro />
      <Cracha em={a.ini - 2} linhas={[orgao.slice(0, corte), orgao.slice(corte + 1) || d.uf]} />
      {pilulas ? itens.map((t, i) => <Pilula key={t} em={a.ini + 14 + i * 8} texto={t} x={[220, 540, 860][i] ?? 540} y={1430} claro />) : null}
      <Efeito nome="whoosh" em={a.ini - 2} volume={0.35} />
      {pilulas ? itens.map((t, i) => <Efeito key={t} nome="pop" em={a.ini + 14 + i * 8} volume={0.25} />) : null}
      <Aviso claro />
    </FundoMarca>
  );
};

/** "E tem curso preparatório: o Fuse Aprova": ícone do app em 3D e a marca. */
const Preparatorio: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const marca = q(a, ['fuzi', 'fuse'], 0.6);
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="Tem curso / *preparatório.*" em={a.ini - 6} tamanho={112} claro />
      <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={930} tamanho={400} em={a.ini} />
      <Img src={staticFile('img/logo-completa.webp')} style={{ position: 'absolute', left: 540 - 300, top: 1210, width: 600, opacity: interpolate(f, [marca - 4, marca + 6], [0, 1], CLAMP), transform: `translateY(${interpolate(f, [marca - 4, marca + 8], [40, 0], CLAMP)}px)` }} />
      <Efeito nome="ding" em={marca} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

const App1 = cenaApp('Tudo / *no app.*', (d, e) => [
  { icone: 'icone_especificos_cargo', texto: e ? `Trilha de ${e.nome}` : 'Trilha do cargo', k: 'trilha' },
  { icone: 'icone_acerto', texto: `Questões da ${d.banca}`, k: 'questoes' },
  { icone: 'icone_simulados', texto: 'Simulados', k: 'simulados' },
  { icone: 'icone_revisao', texto: 'Revisão do que errou', k: 'revisao' },
]);

/* ---- 2 · questão ---------------------------------------------------------------------------------- */
// Pedido do dono (20/12): o celular fica, mas a TELA salta para a frente, grande, para a pessoa ler e responder; mostra a
// resposta e volta para dentro do celular. As três cenas (gancho, banca, resposta) têm corte invisível entre si.
const CEL = { y: 1060, l: 620 };
const kc = CEL.l / 703;  // cel-frente: 703×1404, tela de (40, 20) a (682, 1382)
const DENTRO = { x: 540 - CEL.l / 2 + 40 * kc, y: CEL.y - (1404 * kc) / 2 + 20 * kc, e: (642 * kc) / 390 };
const FRENTE = { x: 140, y: 490, e: 800 / 390 };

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
const Prova3: React.FC<PropsCena> = () => {
  const d = useD();
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={`Prova em / *${dm(d.prova)}*`} em={-40} tamanho={120} claro />
      <Calendario em={-10} iso={d.prova} />
      <Efeito nome="whoosh" em={0} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

const Concurso3: React.FC<PropsCena> = (p) => <Concurso {...p} pilulas={false} />;

const Agora3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const marca = q(a, ['fuzi', 'fuse'], 0.6);
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="Dá tempo, / *se começar hoje.*" em={a.ini - 6} tamanho={104} claro />
      <Obj nome="icone_relogio" x={290} y={1000} tamanho={300} em={a.ini} de="gira" giro={-10} />
      <Logo3D src="img/app/icone.png" raio={0.225} x={720} y={1040} tamanho={360} em={marca - 4} />
      <Efeito nome="ding" em={marca} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

const App3 = cenaApp('Uma lição / *por dia, no app.*', (_d, e) => [
  { icone: 'icone_especificos_cargo', texto: e ? `Trilha de ${e.nome}` : 'Trilha do cargo', k: 'trilha' },
  { icone: 'icone_relogio', texto: 'Lição curta por dia', k: 'licao' },
  { icone: 'icone_simulados', texto: 'Simulados', k: 'simulados' },
]);

/* ---- 4 · oferta ----------------------------------------------------------------------------------- */
const Preco4: React.FC<PropsCena> = () => {
  const d = useD();
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={`R$ 197, / *só até ${dm(d.r197_ate)}*`} em={-40} tamanho={120} claro />
      <Carne em={-30} abre={99999} destaca={99999} />
      <Obj nome="icone_relogio" x={860} y={760} tamanho={190} em={10} de="cima" giro={12} />
      <Aviso claro />
    </FundoMarca>
  );
};

const Curso4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const frase = fraseOferta(d);
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto={frase} em={a.ini - 6} tamanho={cabe(frase, 78)} claro />
      <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={1000} tamanho={420} em={a.ini} />
      <Efeito nome="whoosh" em={a.ini} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

const App4 = cenaApp('O curso / *é um app.*', (d, e) => [
  { icone: 'icone_especificos_cargo', texto: e ? `Trilha de ${e.nome}` : 'Trilha do cargo', k: 'trilha' },
  { icone: 'icone_acerto', texto: `Questões da ${d.banca}`, k: 'questoes' },
  { icone: 'icone_simulados', texto: 'Simulados', k: 'simulados' },
  { icone: 'icone_revisao', texto: 'Revisão do que errou', k: 'revisao' },
]);

/** Depois R$ 297, ou 6x: o carnê se abre em leque; o botão entra no fim. */
const Parcelas4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const seis = q(a, 'seis', 0.5);
  const trinta = q(a, 'trinta', 0.7);
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto="Depois, R$ 297. / *Ou 6x de R$ 32,83.*" em={a.ini - 6} tamanho={96} claro />
      <Carne em={a.ini - 8} abre={seis} destaca={trinta} />
      <BotaoSite em={a.fim - 4} y={1420} />
      <Efeito nome="whoosh" em={seis} volume={0.35} />
      <Efeito nome="pop" em={a.fim - 4} volume={0.4} />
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
const FechoAp: React.FC<PropsCena> = ({ falas }) => {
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
      <BotaoSite em={em + 12} y={1130} />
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
      <FechoAp {...p} />
      <Titulo texto="Comece a estudar / *hoje mesmo.*" em={em} tamanho={110} />
      <Obj nome="mascote_celebrando" x={540} y={1565} tamanho={440} em={em + 8} de="baixo" />
    </>
  );
};

/* ---- montagem ------------------------------------------------------------------------------------- */
export const PILOTO = {
  '1': { ordem: ['gancho', 'concurso', 'prep', 'app', 'fecho'], cenas: { gancho: Salario1, concurso: Concurso, prep: Preparatorio, app: App1, fecho: Fecho }, sobra: { gancho: -4, concurso: -6, prep: -6, app: -6, fecho: 10 }, trilha: 'audio/concursos/_trilha/1.wav' },
  '2': { ordem: ['gancho', 'banca', 'resposta', 'app', 'fecho', 'encerra'], cenas: { gancho: Acerta2, banca: Banca2, resposta: Resposta2, app: App2, fecho: Fecho, encerra: Encerra }, sobra: { gancho: -6, banca: 40, resposta: -4, app: -6, fecho: -2, encerra: 14 }, trilha: 'audio/concursos/_trilha/3.wav' },
  '3': { ordem: ['gancho', 'concurso', 'agora', 'app', 'fecho'], cenas: { gancho: Prova3, concurso: Concurso3, agora: Agora3, app: App3, fecho: Fecho }, sobra: { gancho: 0, concurso: -6, agora: -6, app: -6, fecho: 10 }, trilha: 'audio/concursos/_trilha/5.wav' },
  '4': { ordem: ['gancho', 'curso', 'app', 'parcelas'], cenas: { gancho: Preco4, curso: Curso4, app: App4, parcelas: Parcelas4 }, sobra: { gancho: -4, curso: -6, app: -6, parcelas: 24 }, trilha: 'audio/concursos/_trilha/4.wav' },
  apresentador: { ordem: ['gancho', 'salario', 'vaga', 'app', 'oferta', 'fecho'], cenas: { gancho: Apresentador7, salario: Salario7, vaga: Vaga7, app: AppAp, oferta: OfertaAp, fecho: FechoAp }, sobra: { gancho: -12, salario: -8, vaga: -8, app: -8, oferta: -6, fecho: 14 }, trilha: 'audio/concursos/_trilha/1.wav' },
  grupo: { ordem: ['gancho', 'grupo', 'horarios', 'app', 'botao'], cenas: { gancho: Grupo1, grupo: Grupo2, horarios: Horarios, app: App6, botao: Botao6 }, sobra: { gancho: -4, grupo: -6, horarios: -6, app: -6, botao: 14 }, trilha: 'audio/concursos/_trilha/2.wav' },
};
