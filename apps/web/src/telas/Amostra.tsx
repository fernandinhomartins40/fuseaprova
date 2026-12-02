import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMe } from '../api/consultas';
import { BarraProgresso, Botao3D, CabecalhoApp, Capi, IconeTraco, Pagina } from '../ui';
import s from './Amostra.module.css';

/**
 * D51: amostra grátis. Quem ainda não pagou estuda a trilha do cargo até QUESTOES_AMOSTRA questões
 * (o servidor conta e trava). Aqui ficam o aviso da trilha e o convite das abas que seguem pagas.
 */

const NO_COMPLETO = ['Todas as lições da trilha do seu cargo', 'Revisão automática dos seus erros', 'Simulados no formato da prova', 'Videoaulas, liga e redação com correção'];

/** Faixa no topo da trilha: quanto da amostra já foi usado e o botão de garantir. */
export function BannerAmostra() {
  const me = useMe();
  const navegar = useNavigate();
  const a = me.data?.amostra;
  if (!a) return null;
  const acabou = a.usadas >= a.limite;
  return (
    <section className={`${s.banner} ${acabou ? s.acabou : ''}`} aria-labelledby="amostra-titulo">
      <div className={s.bannerTopo}>
        <span className={s.selo}>AMOSTRA GRÁTIS</span>
        <span className={s.conta}>
          {Math.min(a.usadas, a.limite)} de {a.limite} questões
        </span>
      </div>
      <h2 id="amostra-titulo" className={s.bannerTitulo}>
        {acabou ? 'Você concluiu a amostra! Continue de onde parou.' : 'Estude de verdade e veja como é o preparatório.'}
      </h2>
      <BarraProgresso valor={Math.min(1, a.usadas / a.limite)} rotulo="Questões grátis usadas" />
      <Botao3D variante={acabou ? 'laranja' : 'claro'} onClick={() => navegar('/pagamento')} iconeDireita={<IconeTraco nome="seta" tamanho={20} />}>
        {acabou ? 'GARANTIR O PREPARATÓRIO' : 'GARANTIR ACESSO COMPLETO'}
      </Botao3D>
    </section>
  );
}

/** Abas que seguem pagas: quem está na amostra vê o que ganha e o caminho para garantir. */
export function SoAssinantes({ titulo, rotulo, children }: { titulo: string; rotulo: string; children: ReactNode }) {
  const me = useMe();
  const navegar = useNavigate();
  if (!me.data?.amostra) return <>{children}</>;
  return (
    <Pagina comNav rotulo={rotulo}>
      <CabecalhoApp nome={me.data.nome} id={me.data.id} />
      <h1 className={s.titulo}>{titulo}</h1>
      <section className={s.convite} aria-labelledby="convite-titulo">
        <Capi pose="incentivando" tamanho={150} />
        <h2 id="convite-titulo" className={s.conviteTitulo}>
          Esta parte é do preparatório completo
        </h2>
        <p className={s.conviteTexto}>Na amostra grátis você estuda a trilha do seu cargo. Com o acesso completo, você leva também:</p>
        <ul className={s.lista}>
          {NO_COMPLETO.map((b) => (
            <li key={b}>
              <span className={s.check} aria-hidden="true">
                <IconeTraco nome="check" tamanho={14} espessura={3.4} />
              </span>
              {b}
            </li>
          ))}
        </ul>
        <Botao3D onClick={() => navegar('/pagamento')}>GARANTIR ACESSO COMPLETO</Botao3D>
        <Link className={s.voltar} to="/aprender">
          Voltar para a trilha grátis
        </Link>
      </section>
      {rotulo === 'Perfil' ? (
        <Link className={s.voltar} to="/configuracoes">
          Configurações da conta
        </Link>
      ) : null}
    </Pagina>
  );
}
