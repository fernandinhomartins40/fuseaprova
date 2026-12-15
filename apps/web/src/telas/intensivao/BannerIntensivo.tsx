import { useNavigate } from 'react-router-dom';
import { Botao3D, IconeTraco } from '../../ui';
import { plural } from '../comum';
import { useIntensivo } from './useIntensivo';
import s from './Intensivao.module.css';

/** Faixa no topo do Aprender: só existe quando o servidor diz que há intensivão. */
export function BannerIntensivo() {
  const { existe, diasParaProva } = useIntensivo();
  const navegar = useNavigate();
  if (!existe) return null;
  return (
    <section className={s.banner} aria-label="Intensivão">
      <h2 className={s.bannerTitulo}>
        {diasParaProva != null && diasParaProva > 0
          ? `Faltam ${plural(diasParaProva, 'dia', 'dias')}`
          : 'Reta final'}
      </h2>
      <Botao3D
        variante="laranja"
        bloco={false}
        compacto
        onClick={() => navegar('/intensivao')}
        iconeDireita={<IconeTraco nome="seta" tamanho={20} />}
      >
        Abrir o Intensivão
      </Botao3D>
    </section>
  );
}
