import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { AcaoBio, Aviso, TextoAviso, limita, type PropsCena } from '../comum';
import { em, TextoSelo } from '../campanha/Cabeca';
import { Efeito, useMola } from '../componentes';
import { cores } from '../contagem';
import { CenaGancho as MapaPalmital } from '../v50/cenas';
import { Manchete } from '../v8/cinema';
import { cor, fonte } from '../tema';
import { FundoVivo } from '../vivo';

// v80: vídeo só do grupo de estudos, sem marca e sem oferta (D51). Logo de cara: mapa de Palmital, "Concurso de Palmital"
// grande e o selo verde "Grupo de estudos"; a pílula do topo de toda cena repete "Grupo de estudos · Concurso Palmital".

const AVISO = 'Grupo de estudos sem vínculo com a Prefeitura de Palmital nem com a FAU-Unicentro.';
const SELO = 'Grupo de estudos · Concurso Palmital';
const VERDE_ZAP = '#25D366';

/** Troca o aviso do rodapé (que cita a marca) e o selo do topo em todas as cenas do vídeo. */
export const semMarca = (c: React.FC<PropsCena>): React.FC<PropsCena> =>
  function SemMarca(p) {
    return (
      <TextoAviso.Provider value={AVISO}>
        <TextoSelo.Provider value={SELO}>{React.createElement(c, p)}</TextoSelo.Provider>
      </TextoAviso.Provider>
    );
  };

/** Abertura: as ruas de Palmital (v50) com o selo verde do grupo batendo logo abaixo do alfinete da praça. */
export const GAbertura: React.FC<PropsCena> = (p) => {
  const [a] = p.falas;
  const frame = useCurrentFrame();
  const t0 = em(a, 0.12);
  const m = useMola(t0, { damping: 12, stiffness: 160 });
  const brilho = interpolate(frame, [t0 + 10, t0 + 40], [-30, 130], limita);
  const pulso = 1 + Math.sin(Math.max(0, frame - t0) / 9) * 0.015;
  return (
    <>
      <MapaPalmital {...p} titulo="Concurso / *de Palmital!*" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1370, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            padding: '26px 46px 26px 30px',
            borderRadius: 40,
            background: `linear-gradient(180deg, ${VERDE_ZAP}, #128C7E)`,
            boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.35), 0 10px 0 #075E54, 0 30px 60px rgba(0,0,0,0.45)',
            opacity: Math.min(1, m * 2),
            transform: `scale(${interpolate(m, [0, 1], [0.5, 1]) * pulso}) rotate(${(1 - m) * -8}deg)`,
          }}
        >
          <svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" />
            <path d="M9 9.2c0 3 2.6 5.8 5.8 5.8l1.2-1.5-2-1-.9.8a4.5 4.5 0 0 1-2.4-2.4l.8-.9-1-2z" fill="#fff" strokeWidth="1" />
          </svg>
          <div style={{ color: '#fff', lineHeight: 1 }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 82, textShadow: '0 4px 0 rgba(0,0,0,0.18)' }}>Grupo de estudos</div>
            <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 46, marginTop: 10, color: '#E8FFF1' }}>GRÁTIS no WhatsApp</div>
          </div>
          <div style={{ position: 'absolute', top: -20, bottom: -20, left: `${brilho}%`, width: 110, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)', transform: 'skewX(-20deg)' }} />
        </div>
      </div>
      <Efeito nome="pop" em={t0} volume={0.55} />
    </>
  );
};

export const FGrupo: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <FundoVivo paleta={cores.turquesa} duracao={duracao}>
      <div style={{ position: 'absolute', left: 40, top: 300, width: 1000, display: 'flex', justifyContent: 'center' }}>
        <Manchete texto="Entre no grupo / *de estudos!*" atraso={a.ini - 4} tamanho={104} faixa={cor.laranjaVivo} centro />
      </div>
      <AcaoBio em={em(a, 0.3)} y={900} texto="Entrar no grupo" fundo={cor.laranjaVivo} sombra={cor.laranjaSombra} corBio={cor.tealSombra} />
      <Aviso />
    </FundoVivo>
  );
};
