/**
 * Layout do painel (cópia do formato do painel da outra empresa, com a marca da Apostila Certa):
 * - computador (≥ 64rem): menu lateral fixo com a marca, os itens e, no rodapé, o dono e Sair;
 * - celular: barra superior com a marca e menu inferior fixo.
 */
import { Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './api';

const MENU = [
  { para: '/', rotulo: 'Visão geral', icone: '📊', fim: true },
  { para: '/alunos', rotulo: 'Alunos', icone: '👥' },
  { para: '/pagamentos', rotulo: 'Pagamentos', icone: '💰' },
  { para: '/precos', rotulo: 'Preços', icone: '🏷️' },
  { para: '/historico', rotulo: 'Histórico', icone: '📜' },
];

export function Layout() {
  const eu = useQuery({ queryKey: ['eu'], queryFn: () => api('apostilaPainelEu') });
  const qc = useQueryClient();
  const ir = useNavigate();
  const sair = useMutation({
    mutationFn: () => api('apostilaPainelSair'),
    onSettled: () => {
      qc.clear();
      ir('/entrar', { replace: true });
    },
  });
  if (eu.isPending) return <p className="carregando">Carregando…</p>;
  if (eu.isError) return <Navigate to="/entrar" replace />;
  if (!eu.data.doisFatoresVerificado) return <Navigate to="/2fa" replace />;
  const itens = MENU.map((m) => (
    <NavLink key={m.para} to={m.para} end={m.fim} className="menu-item">
      <span className="menu-icone" aria-hidden="true">
        {m.icone}
      </span>
      {m.rotulo}
    </NavLink>
  ));
  return (
    <div className="casca">
      <aside className="lateral">
        <img src="/painel/logo-branca.webp" alt="Apostila Certa" width={176} height={40} />
        <p className="selo-painel">Painel do dono</p>
        <nav aria-label="Menu do painel" className="menu">
          {itens}
        </nav>
        <div className="lateral-rodape">
          <p>
            <strong>{eu.data.nome}</strong>
            <br />
            <span>{eu.data.email}</span>
          </p>
          <button type="button" className="botao secundario" onClick={() => sair.mutate()}>
            Sair
          </button>
        </div>
      </aside>
      <header className="topo-celular">
        <img src="/painel/logo.webp" alt="Apostila Certa" width={132} height={30} />
        <button type="button" className="link" onClick={() => sair.mutate()}>
          Sair
        </button>
      </header>
      <main id="conteudo" className="conteudo">
        <Outlet />
      </main>
      <nav aria-label="Menu do painel no celular" className="menu-inferior">
        {itens}
      </nav>
    </div>
  );
}
