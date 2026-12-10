// v84 "Como funciona" — identidade da marca no fundo claro do app (marfim + petróleo + laranja), com elementos novos:
// objetos 3D que caem e se acomodam em volta do celular, barra de progresso 3D dos passos, alvo que acerta a maleta,
// X que vira lâmpada e o preço numa tela de compra no próprio celular.
import React from 'react';
import { Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { atravessa, chicote, quando, SW } from './kit';
import { AMB, AvisoMarca, BotaoSite, Celular, Etiqueta, FundoMarca, M, Nome3D, Obj, Titulo } from './marca';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const C = true; // fundo claro

/** Objetos que caem do alto, quicam e se acomodam em volta do celular. */
const Chuva: React.FC<{ em: number; itens: { nome: Nome3D; x: number; y: number; t: number }[] }> = ({ em, itens }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {itens.map((it, i) => {
        const t0 = em + i * 5;
        if (frame < t0) return null;
        const m = spring({ frame: frame - t0, fps, config: { damping: 7, stiffness: 120, mass: 0.8 } });
        const giro = (1 - m) * (random(`g${i}`) > 0.5 ? 140 : -140) + Math.sin(frame / 28 + i) * 4;
        const boia = Math.sin(frame / 24 + i) * 8 * Math.min(1, (frame - t0) / 30);
        return (
          <div key={it.nome} style={{ position: 'absolute', left: it.x - it.t / 2, top: it.y - it.t / 2, width: it.t, height: it.t }}>
            <div style={{ position: 'absolute', left: it.t * 0.2, right: it.t * 0.2, bottom: -it.t * 0.05, height: it.t * 0.1, borderRadius: '50%', background: 'rgba(0,60,66,0.25)', filter: 'blur(10px)', opacity: m }} />
            <Img src={staticFile(`img/marca3d/${it.nome}.png`)} style={{ width: it.t, height: it.t, objectFit: 'contain', transform: `translateY(${-(1 - m) * 1400 + boia}px) rotate(${giro}deg)`, filter: 'drop-shadow(0 16px 18px rgba(0,50,56,0.25))' }} />
          </div>
        );
      })}
    </>
  );
};

/** Barra de progresso 3D dos 3 passos (estilo do app). */
const Barra: React.FC<{ passo: number; em: number }> = ({ passo, em }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = spring({ frame: frame - em, fps, config: { damping: 18, stiffness: 90 } });
  const cheio = (passo - 1 + m) / 3;
  return (
    <div style={{ position: 'absolute', left: 140, top: 690, width: 800 }}>
      <div style={{ position: 'relative', height: 34, borderRadius: 17, background: 'rgba(255,255,255,0.7)', boxShadow: 'inset 0 4px 0 rgba(0,0,0,0.08)' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${cheio * 100}%`, borderRadius: 17, background: `linear-gradient(180deg, ${M.laranjaVivo}, ${M.laranja})`, boxShadow: '0 5px 0 #A8380B' }}>
          <div style={{ position: 'absolute', left: 16, right: 16, top: 6, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.4)' }} />
        </div>
      </div>
      {[1, 2, 3].map((n) => {
        const ok = n <= passo;
        return (
          <div key={n} style={{ position: 'absolute', top: -23, left: `${(n / 3) * 100}%`, marginLeft: -40, width: 80, height: 80, borderRadius: 40, background: ok ? M.petroleo : '#fff', border: `5px solid ${ok ? M.petroleo : '#E4E0D6'}`, boxShadow: ok ? '0 6px 0 #00363C' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 42, color: ok ? '#fff' : '#B9B3A6', transform: `scale(${n === passo ? 1 + Math.sin(Math.min(1, m) * Math.PI) * 0.25 : 1})`, boxSizing: 'border-box' }}>
            {n}
          </div>
        );
      })}
    </div>
  );
};

const Gancho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const acha = quando(a, 'acha');
  const olha = quando(a, 'olha');
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo claro texto="Quer passar / no concurso da / *Prefeitura de Palmital?*" em={a.ini} sai={acha - 10} tamanho={86} />
      <Titulo claro texto="Acha / *difícil?*" em={acha} sai={olha - 10} tamanho={124} />
      <Titulo claro texto="É simples / *no celular.*" em={olha} />
      <Celular modelo="cel-frente" x={540} y={1200} largura={440} em={a.ini - 4} acende={olha} sombra="rgba(0,50,56,0.35)" telas={[{ em: 0, src: 'telas/real-inicio.png' }]} />
      <Chuva
        em={olha + 4}
        itens={[
          { nome: 'icone_livro_portugues', x: 170, y: 920, t: 210 },
          { nome: 'icone_matematica', x: 910, y: 920, t: 210 },
          { nome: 'icone_relogio', x: 170, y: 1460, t: 210 },
          { nome: 'icone_simulados', x: 910, y: 1460, t: 210 },
        ]}
      />
      <Efeito nome="ding" em={olha} volume={0.4} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Cargo: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const mostra = quando(a, 'mostra');
  // o alvo voa até a maleta e "crava"
  const v = interpolate(frame, [mostra - 2, mostra + 12], [0, 1], { ...CLAMP, easing: (x) => x * x });
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo claro texto="Escolha o seu cargo na / *Prefeitura de Palmital.*" tamanho={86} em={a.ini} />
      <Barra passo={1} em={a.ini} />
      <Celular modelo="cel-direita" x={340} y={1210} largura={420} em={a.ini - 6} de="esquerda" sombra="rgba(0,50,56,0.35)" telas={[{ em: 0, src: 'telas/real-edital.png', toque: [195, 520] }, { em: mostra, src: 'telas/edital-perfil.png' }]} />
      <Obj nome="icone_especificos_cargo" x={790} y={1320} tamanho={300} em={a.ini + 6} de="baixo" />
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${interpolate(v, [0, 1], [1100, 0])}px, ${interpolate(v, [0, 1], [-500, 0])}px)` }}>
        <Obj nome="icone_alvo" x={790} y={1030} tamanho={190} em={mostra - 4} flutua={0.3} />
      </div>
      <Etiqueta claro icone="icone_acerto" texto="Só o que cai na sua prova" em={quando(a, 'so')} x={130} y={1700} largura={820} />
      <Efeito nome="pop" em={mostra + 12} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Licao: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo claro texto="Lições pro concurso da / *Prefeitura de Palmital.*" em={a.ini} tamanho={86} />
      <Barra passo={2} em={a.ini} />
      <Celular modelo="cel-esquerda" x={740} y={1210} largura={420} em={a.ini - 6} de="direita" sombra="rgba(0,50,56,0.35)" telas={[{ em: 0, src: 'telas/real-trilha.png', toque: [195, 380] }, { em: quando(a, 'minutos'), src: 'telas/06-Acerto.png' }]} />
      <Obj nome="icone_relogio" x={270} y={910} tamanho={260} em={quando(a, 'minutos') - 6} de="gira" />
      <Etiqueta claro icone="icone_localizacao" texto="No ônibus" em={quando(a, 'onibus')} x={70} y={1130} largura={400} de="esquerda" />
      <Etiqueta claro icone="icone_perfil" texto="Na fila" em={quando(a, 'fila')} x={70} y={1262} largura={400} de="esquerda" />
      <Etiqueta claro icone="icone_play" texto="No intervalo" em={quando(a, 'intervalo')} x={70} y={1394} largura={400} de="esquerda" />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Questao: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const errou = quando(a, 'errou');
  const explica = quando(a, 'explica');
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo claro texto="FAU: a banca / do concurso da / *Prefeitura de Palmital.*" tamanho={80} em={a.ini} sai={errou - 10} />
      <Titulo claro texto="Errou? / *O app explica.*" em={errou} />
      <Barra passo={3} em={a.ini} />
      <Celular modelo="cel-direita" x={340} y={1210} largura={420} em={a.ini - 6} de="esquerda" sombra="rgba(0,50,56,0.35)" telas={[{ em: 0, src: 'telas/05-Pergunta.png', toque: [195, 560] }, { em: errou, src: 'telas/07-Erro.png' }]} />
      <Obj nome="icone_erro" x={790} y={1210} tamanho={240} em={errou} de="gira" sai={explica - 4} />
      <Obj nome="icone_dica" x={790} y={1210} tamanho={290} em={explica} brilho="rgba(255,190,60,0.55)" />
      <Efeito nome="pop" em={errou} volume={0.4} />
      <Efeito nome="ding" em={explica} volume={0.4} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Tela de compra no estilo do app (390×844): o preço aparece quando é dito. */
const Compra: React.FC<{ preco: number; parc: number }> = ({ preco, parc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - preco, fps, config: { damping: 12, stiffness: 160 } });
  const q = interpolate(frame, [parc, parc + 8], [0, 1], CLAMP);
  return (
    <div style={{ width: SW, height: 844, background: M.marfim, fontFamily: fonte.corpo, position: 'relative' }}>
      <div style={{ padding: '58px 22px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Img src={staticFile('img/mundos/logo.png')} style={{ height: 40 }} />
      </div>
      <div style={{ margin: '26px 18px 0', borderRadius: 24, background: `linear-gradient(160deg, ${M.turquesa}, ${M.petroleo})`, padding: '22px 22px 26px', color: '#fff' }}>
        <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.14em', opacity: 0.8 }}>CURSO PREPARATÓRIO</div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 28, lineHeight: 1.05, marginTop: 6 }}>Pra você passar no concurso da Prefeitura de Palmital</div>
      </div>
      <div style={{ margin: '18px 30px 0', fontSize: 16, fontWeight: 800, lineHeight: 1.7, color: M.petroleo }}>
        {['Seu cargo na Prefeitura de Palmital', 'Questões da FAU, a banca do concurso', 'Simulados e videoaulas'].map((t) => (
          <div key={t}><span style={{ color: M.laranja }}>✓</span> {t}</div>
        ))}
      </div>
      <div style={{ margin: '18px 18px 0', opacity: p, borderRadius: 24, background: '#fff', padding: '20px 22px', boxShadow: '0 6px 0 #E8E2D4' }}>
        <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.12em', color: M.laranja }}>ATÉ 21 DE DEZEMBRO</div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 66, color: M.petroleo, lineHeight: 1.1, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: 'left center', opacity: p }}>R$ 197</div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#6B7079', opacity: q }}>ou em até 6x</div>
      </div>
      <div style={{ position: 'absolute', left: 18, right: 18, bottom: 60, padding: '18px 0', borderRadius: 20, background: M.laranjaVivo, boxShadow: '0 6px 0 #A8380B', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 24, color: '#fff' }}>COMEÇAR AGORA</div>
    </div>
  );
};

const Oferta: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const preco = quando(a, 'cento');
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo claro texto="Curso pra você passar / no concurso da / *Prefeitura de Palmital.*" tamanho={86} em={a.ini} />
      <Celular modelo="cel-frente" x={540} y={1230} largura={470} em={a.ini - 6} de="zoom" sombra="rgba(0,50,56,0.35)" telas={[{ em: 0, conteudo: <Compra preco={preco} parc={quando(a, 'seis')} /> }]} />
      <Obj nome="icone_medalha" x={800} y={800} tamanho={200} em={preco} de="gira" />
      <Obj nome="elemento_faisca" x={280} y={1660} tamanho={110} em={preco + 4} />
      <Efeito nome="ding" em={preco} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo claro texto="Estude hoje pra passar / no concurso da / *Prefeitura de Palmital.*" em={a.ini} tamanho={86} />
      <Obj nome="mascote_boas_vindas" x={540} y={1080} tamanho={580} em={a.ini + 2} de="baixo" brilho="rgba(255,150,70,0.25)" />
      <BotaoSite em={quando(a, 'acesse')} y={1460} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

export const V84 = {
  cenas: { gancho: Gancho, cargo: Cargo, licao: Licao, questao: Questao, oferta: Oferta, fecho: Fecho, marca: CenaMarcaSite },
  transicoes: [atravessa(), chicote()],
};
