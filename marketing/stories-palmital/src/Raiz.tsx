import './fontes';
import React from 'react';
import { Composition, Still } from 'remotion';
import { Arte } from './arte/Arte';
import { DURACAO as DURACAO_RESULTADO, ResultadoSorteio } from './resultado-sorteio';
import { metaResposta, RespostaDia } from './respdia/RespostaDia';
import { ALTURA, FPS, LARGURA } from './tema';
import * as v1 from './v1';
import * as v2 from './v2';
import * as v3 from './v3';
import * as v4 from './v4';
import * as v5 from './v5';
import * as v6 from './v6';
import * as v7 from './v7';
import * as v8 from './v8';
import * as v9 from './v9';
import * as v10 from './v10';
import * as v11 from './v11';
import * as v12 from './v12';
import * as v13 from './v13';
import * as v14 from './v14';
import * as v15 from './v15';
import * as v16 from './v16';
import * as v17 from './v17';
import * as v18 from './v18';
import * as v19 from './v19';
import * as v20 from './v20';
import * as v21 from './v21';
import * as v22 from './v22';
import * as v23 from './v23';
import * as v24 from './v24';
import * as v25 from './v25';
import * as v26 from './v26';
import * as v27 from './v27';
import * as v28 from './v28';
import * as v29 from './v29';
import * as v30 from './v30';
import * as v31 from './v31';
import * as v32 from './v32';
import * as v33 from './v33';
import * as v34 from './v34';
import * as v35 from './v35';
import * as v36 from './v36';
import * as v37 from './v37';
import * as v38 from './v38';
import * as v39 from './v39';
import * as v40 from './v40';
import * as v41 from './v41';
import * as v42 from './v42';
import * as v43 from './v43';
import * as v44 from './v44';
import * as v45 from './v45';
import * as v46 from './v46';
import * as v47 from './v47';
import * as v48 from './v48';
import * as v49 from './v49';
import * as v50 from './v50';
import * as v51 from './v51';
import * as v52 from './v52';
import * as v53 from './v53';
import * as v54 from './v54';
import * as v55 from './v55';
import * as v56 from './v56';
import * as v57 from './v57';
import * as v58 from './v58';
import * as v59 from './v59';
import * as v60 from './v60';
import * as v61 from './v61';
import * as v62 from './v62';
import * as v63 from './v63';
import * as v64 from './v64';
import * as v65 from './v65';
import * as v66 from './v66';
import * as v67 from './v67';
import * as v68 from './v68';
import * as v69 from './v69';
import * as v71 from './v71';
import * as v72 from './v72';
import * as v73 from './v73';
import * as v74 from './v74';
import * as v75 from './v75';
import * as v76 from './v76';
import * as v77 from './v77';
import * as v78 from './v78';
import * as v79 from './v79';
import * as v80 from './v80';
import * as v81 from './v81';
import * as v82 from './v82';
import * as v83 from './v83';
import * as v84 from './v84';
import * as v85 from './v85';
import * as v86 from './v86';
import * as v87 from './v87';
import * as v88 from './v88';
import * as v89 from './v89';
import * as v90 from './v90';
import * as v91 from './v91';
import * as v92 from './v92';
import * as v93 from './v93';
import * as v94 from './v94';
import * as v94s from './v94s';
import * as v95 from './v95';
import * as v70 from './v70';
import * as aula1 from './aula1';
import * as aula2 from './aula2';
import * as videoaula1 from './videoaula1';
import * as videoaula2 from './videoaula2';
import { videoaulas } from './videoaula/registro.gerado';
import amostra from './concursos/amostra.gerado.json';
import { linhaMolde, PropsMolde, VideoMolde } from './concursos/molde';
import { linhaAnuncio, PropsAnuncio, VideoAnuncio } from './concursos/anuncio';

const videos = [
  { id: 'v1', ...v1 },
  { id: 'v2', ...v2 },
  { id: 'v3', ...v3 },
  { id: 'v4', ...v4 },
  { id: 'v5', ...v5 },
  { id: 'v6', ...v6 },
  { id: 'v7', ...v7 },
  { id: 'v8', ...v8 },
  { id: 'v9', ...v9 },
  { id: 'v10', ...v10 },
  { id: 'v11', ...v11 },
  { id: 'v12', ...v12 },
  { id: 'v13', ...v13 },
  { id: 'v14', ...v14 },
  { id: 'v15', ...v15 },
  { id: 'v16', ...v16 },
  { id: 'v17', ...v17 },
  { id: 'v18', ...v18 },
  { id: 'v19', ...v19 },
  { id: 'v20', ...v20 },
  { id: 'v21', ...v21 },
  { id: 'v22', ...v22 },
  { id: 'v23', ...v23 },
  { id: 'v24', ...v24 },
  { id: 'v25', ...v25 },
  { id: 'v26', ...v26 },
  { id: 'v27', ...v27 },
  { id: 'v28', ...v28 },
  { id: 'v29', ...v29 },
  { id: 'v30', ...v30 },
  { id: 'v31', ...v31 },
  { id: 'v32', ...v32 },
  { id: 'v33', ...v33 },
  { id: 'v34', ...v34 },
  { id: 'v35', ...v35 },
  { id: 'v36', ...v36 },
  { id: 'v37', ...v37 },
  { id: 'v38', ...v38 },
  { id: 'v39', ...v39 },
  { id: 'v40', ...v40 },
  { id: 'v41', ...v41 },
  { id: 'v42', ...v42 },
  { id: 'v43', ...v43 },
  { id: 'v44', ...v44 },
  { id: 'v45', ...v45 },
  { id: 'v46', ...v46 },
  { id: 'v47', ...v47 },
  { id: 'v48', ...v48 },
  { id: 'v49', ...v49 },
  { id: 'v50', ...v50 },
  { id: 'v51', ...v51 },
  { id: 'v52', ...v52 },
  { id: 'v53', ...v53 },
  { id: 'v54', ...v54 },
  { id: 'v55', ...v55 },
  { id: 'v56', ...v56 },
  { id: 'v57', ...v57 },
  { id: 'v58', ...v58 },
  { id: 'v59', ...v59 },
  { id: 'v60', ...v60 },
  { id: 'v61', ...v61 },
  { id: 'v62', ...v62 },
  { id: 'v63', ...v63 },
  { id: 'v64', ...v64 },
  { id: 'v65', ...v65 },
  { id: 'v66', ...v66 },
  { id: 'v67', ...v67 },
  { id: 'v68', ...v68 },
  { id: 'v69', ...v69 },
  { id: 'v71', ...v71 },
  { id: 'v72', ...v72 },
  { id: 'v73', ...v73 },
  { id: 'v74', ...v74 },
  { id: 'v75', ...v75 },
  { id: 'v76', ...v76 },
  { id: 'v77', ...v77 },
  { id: 'v78', ...v78 },
  { id: 'v79', ...v79 },
  { id: 'v80', ...v80 },
  { id: 'v81', ...v81 },
  { id: 'v82', ...v82 },
  { id: 'v83', ...v83 },
  { id: 'v84', ...v84 },
  { id: 'v85', ...v85 },
  { id: 'v86', ...v86 },
  { id: 'v87', ...v87 },
  { id: 'v88', ...v88 },
  { id: 'v89', ...v89 },
  { id: 'v90', ...v90 },
  { id: 'v91', ...v91 },
  { id: 'v92', ...v92 },
  { id: 'v93', ...v93 },
  { id: 'v94', ...v94 },
  { id: 'v94s', ...v94s },
  { id: 'v95', ...v95 },
  { id: 'v70', ...v70 },
  { id: 'aula1', ...aula1 },
  { id: 'aula2', ...aula2 },
  { id: 'videoaula1', ...videoaula1 },
  { id: 'videoaula2', ...videoaula2 },
  ...videoaulas,
];

export const Raiz: React.FC = () => (
  <>
    {videos.map((v) => (
      <Composition key={v.id} id={v.id} component={v.Video} durationInFrames={v.linha.duracao} fps={FPS} width={LARGURA} height={ALTURA} />
    ))}
    {/* molde dos concursos: scripts/molde.py renderiza com --props (dados + narração); a amostra é só para o Studio */}
    {[1, 2, 3, 4, 5].map((n) => (
      <Composition
        key={`molde-${n}`}
        id={`molde-${n}`}
        component={VideoMolde}
        defaultProps={((amostra as Record<string, unknown>)[n] ?? { n, dados: null, narracao: {}, legendas: {} }) as PropsMolde}
        calculateMetadata={({ props }) => ({ durationInFrames: props.dados ? linhaMolde(props).duracao : 30 })}
        durationInFrames={30}
        fps={FPS}
        width={LARGURA}
        height={ALTURA}
      />
    ))}
    {/* anúncios curtos e Mega dos concursos: scripts/anuncio.py (tipo + dados + narração por props) */}
    <Composition
      id="anuncio"
      component={(p: PropsAnuncio) => (p.dados ? <VideoAnuncio {...p} /> : null)}
      defaultProps={((amostra as Record<string, unknown>).anuncio ?? { tipo: 'mega', dados: null, narracao: {}, legendas: {} }) as PropsAnuncio}
      calculateMetadata={({ props }) => ({ durationInFrames: props.dados ? linhaAnuncio(props).duracao : 30 })}
      durationInFrames={30}
      fps={FPS}
      width={LARGURA}
      height={ALTURA}
    />
    <Composition id="respdia" component={RespostaDia} calculateMetadata={metaResposta} defaultProps={{ n: 0 }} durationInFrames={900} fps={FPS} width={LARGURA} height={ALTURA} />
    <Composition id="resultado-sorteio" component={ResultadoSorteio} durationInFrames={DURACAO_RESULTADO} fps={FPS} width={LARGURA} height={ALTURA} />
    <Still id="arte-feed" component={Arte} width={1080} height={1350} />
    <Still id="arte-story" component={Arte} width={1080} height={1920} defaultProps={{ story: true }} />
  </>
);
