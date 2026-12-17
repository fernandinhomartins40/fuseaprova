import { useNavigate } from 'react-router-dom';
import { AVISO_INDEPENDENTE } from '@fuse/shared/api';
import { useMeusConcursos } from '../api/consultas';
import s from './FaixaConcurso.module.css';

/**
 * D77: nas telas de estudo, o concurso ativo (brasão, concurso, cargo e dias para a prova) com o
 * botão Trocar. Só aparece para quem acompanha 2 ou mais concursos: com um só não há o que
 * confundir, e a tela de quem estuda só Palmital continua igual ao design.
 */
export function FaixaConcurso() {
  const navegar = useNavigate();
  const lista = useMeusConcursos();
  const seguidos = lista.data?.seguidos ?? [];
  const c = seguidos.find((x) => x.ativo);
  if (seguidos.length < 2 || !c) return null;
  return (
    <section className={s.faixa} aria-label="Concurso que você está estudando">
      <div className={s.linha}>
        {c.brasaoUrl ? (
          <img src={c.brasaoUrl} alt="" width={36} height={36} className={s.brasao} />
        ) : null}
        <div className={s.textos}>
          <p className={s.titulo}>{c.titulo}</p>
          <p className={s.meta}>
            {c.cargo ? c.cargo.nome : 'Cargo a escolher'}
            {c.diasParaProva != null && c.diasParaProva >= 0
              ? ` · faltam ${c.diasParaProva} dias`
              : ''}
          </p>
        </div>
        <button type="button" className={s.trocar} onClick={() => navegar('/meus-concursos')}>
          Trocar
        </button>
      </div>
      <p className={s.aviso}>{AVISO_INDEPENDENTE}</p>
    </section>
  );
}
