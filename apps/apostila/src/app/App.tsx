import { useEffect } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useMutation, useQueryClient } from '@tanstack/react-query';
import { aoRedirecionar, chamar } from '../api/cliente';
import { MARCA } from '../marca/marca';
import { useMe } from './sessao';
import { Inicio } from '../telas/Inicio';
import { Amostra } from '../telas/Amostra';
import { Cadastro, Entrar } from '../telas/Acesso';
import { Pagamento } from '../telas/Pagamento';
import { Materias } from '../telas/Materias';
import { Materia } from '../telas/Materia';

export function criarQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } } });
}

/** 401 e 402 de qualquer chamada levam à tela certa. */
function Redirecionador() {
  const ir = useNavigate();
  useEffect(() => aoRedirecionar((d) => ir(d, { replace: true })), [ir]);
  return null;
}

function Cabecalho() {
  const me = useMe();
  const qc = useQueryClient();
  const ir = useNavigate();
  const sair = useMutation({
    mutationFn: () => chamar('apostilaSair', { semRedirecionar: true }),
    onSuccess: () => {
      qc.clear();
      ir('/');
    },
  });
  return (
    <header className="cabecalho">
      <Link to="/" className="marca">
        {MARCA.nome}
      </Link>
      <nav aria-label="Principal">
        {me.data ? (
          <>
            <NavLink to="/materias">Matérias</NavLink>
            <button type="button" className="link" onClick={() => sair.mutate()}>
              Sair
            </button>
          </>
        ) : (
          <>
            <NavLink to="/amostra">Amostra grátis</NavLink>
            <NavLink to="/entrar">Entrar</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export function Rotas() {
  return (
    <>
      <a href="#conteudo" className="pular">
        Pular para o conteúdo
      </a>
      <Redirecionador />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/amostra" element={<Amostra />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/pagamento" element={<Pagamento />} />
          <Route path="/materias" element={<Materias />} />
          <Route path="/materias/:id" element={<Materia />} />
          <Route
            path="*"
            element={
              <section>
                <h1>Página não encontrada</h1>
                <Link to="/">Voltar ao início</Link>
              </section>
            }
          />
        </Routes>
      </main>
    </>
  );
}

const cliente = criarQueryClient();
export function App() {
  return (
    <QueryClientProvider client={cliente}>
      <BrowserRouter>
        <Rotas />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
