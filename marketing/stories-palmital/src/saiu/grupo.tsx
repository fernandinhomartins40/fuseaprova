import React from 'react';
import { AcaoBio, Aviso, TextoAviso, type PropsCena } from '../comum';
import { em } from '../campanha/Cabeca';
import { cores } from '../contagem';
import { Manchete } from '../v8/cinema';
import { cor } from '../tema';
import { FundoVivo } from '../vivo';

// v80: vídeo só do grupo de estudos, sem marca e sem oferta (D51). As outras cenas vêm da série; aqui só o fecho sem logo.

const AVISO = 'Grupo de estudos sem vínculo com a Prefeitura de Palmital nem com a FAU-Unicentro.';

/** Troca o aviso do rodapé (que cita a marca) em todas as cenas do vídeo. */
export const semMarca = (c: React.FC<PropsCena>): React.FC<PropsCena> =>
  function SemMarca(p) {
    return <TextoAviso.Provider value={AVISO}>{React.createElement(c, p)}</TextoAviso.Provider>;
  };

export const FGrupo: React.FC<PropsCena> = ({ falas, duracao }) => {
  const [a] = falas;
  return (
    <FundoVivo paleta={cores.turquesa} duracao={duracao}>
      <div style={{ position: 'absolute', left: 40, top: 300, width: 1000, display: 'flex', justifyContent: 'center' }}>
        <Manchete texto="Entre / *no grupo!*" atraso={a.ini - 4} tamanho={150} faixa={cor.laranjaVivo} centro />
      </div>
      <AcaoBio em={em(a, 0.3)} y={900} texto="Entrar no grupo" fundo={cor.laranjaVivo} sombra={cor.laranjaSombra} corBio={cor.tealSombra} />
      <Aviso />
    </FundoVivo>
  );
};
