import { useEffect } from 'react';
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { aoRedirecionar, chamar } from '../api/cliente';
import { MARCA } from '../marca/marca';
import { useMe } from './sessao';
import { Inicio } from '../telas/Inicio';
import { Cadastro, Entrar, Recuperar, Redefinir } from '../telas/Acesso';
import { Conta } from '../telas/Conta';
import { Pagamento } from '../telas/Pagamento';
import { Materias } from '../telas/Materias';
import { Materia } from '../telas/Materia';
import { Loja, PixLoja } from '../telas/Loja';
import { Simulado, Simulados } from '../telas/Simulados';
import { Privacidade, Termos } from '../telas/Legal';
import { Logo } from '../marca/Logo';

export function criarQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
  });
}

/** 401 e 402 de qualquer chamada levam à tela certa. */
function Redirecionador() {
  const ir = useNavigate();
  useEffect(() => aoRedirecionar((d) => ir(d, { replace: true })), [ir]);
  return null;
}

function Cabecalho() {
  const me = useMe();
  const naInicial = useLocation().pathname === '/';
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
    <header className={`cabecalho${me.data ? ' logado' : ''}`}>
      <Link to="/" className="marca" aria-label={`${MARCA.nome}, início`}>
        <Logo />
      </Link>
      <nav aria-label="Principal">
        {me.data ? (
          <>
            <NavLink to="/materias">Matérias</NavLink>
            <NavLink to="/simulados">Simulados</NavLink>
            <NavLink to="/conta">Minha conta</NavLink>
            <button type="button" className="link" onClick={() => sair.mutate()}>
              Sair
            </button>
          </>
        ) : (
          <>
            {naInicial && (
              <span className="cabecalho-ancoras">
                <a href="#por-dentro">Como é</a>
                <a href="#preco">Preço</a>
                <a href="#duvidas">Dúvidas</a>
              </span>
            )}
            <NavLink to="/entrar" className="botao pequeno">
              Entrar
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export function Rotas() {
  const naInicial = useLocation().pathname === '/';
  return (
    <>
      <a href="#conteudo" className="pular">
        Pular para o conteúdo
      </a>
      <Redirecionador />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className={naInicial ? 'largo' : undefined}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/recuperar" element={<Recuperar />} />
          <Route path="/redefinir/:token" element={<Redefinir />} />
          <Route path="/conta" element={<Conta />} />
          <Route path="/pagamento" element={<Pagamento />} />
          <Route path="/materias" element={<Materias />} />
          <Route path="/materias/:id" element={<Materia />} />
          <Route path="/simulados" element={<Simulados />} />
          <Route path="/simulados/:id" element={<Simulado />} />
          <Route path="/loja" element={<Loja />} />
          <Route path="/loja/:produto" element={<PixLoja />} />
          <Route path="/termos" element={<Termos />} />
          <Route path="/privacidade" element={<Privacidade />} />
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
      <footer className="rodape">
        <img
          className="logo-rodape"
          src="/logo-branca.webp"
          alt={MARCA.nome}
          width={176}
          height={40}
          loading="lazy"
        />
        <p>
          <Link to="/termos">Termos de uso</Link> ·{' '}
          <Link to="/privacidade">Política de privacidade</Link>
        </p>
        <p>
          Atendimento: <a href={`mailto:${MARCA.email}`}>{MARCA.email}</a> · WhatsApp{' '}
          <a href={`https://wa.me/${MARCA.whatsapp}`} target="_blank" rel="noopener noreferrer">
            {MARCA.whatsappTexto}
          </a>
        </p>
        <p>
          {MARCA.nome} · {MARCA.empresa} · CNPJ {MARCA.cnpj} · {MARCA.cidade}
        </p>
      </footer>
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
