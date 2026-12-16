import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { aoRedirecionar } from './api';
import { Layout } from './Layout';
import { Convite, DoisFatores, Entrar } from './telas/Acesso';
import { VisaoGeral } from './telas/VisaoGeral';
import { Alunos } from './telas/Alunos';
import { Ficha } from './telas/Ficha';
import { Pagamentos } from './telas/Pagamentos';
import { Precos } from './telas/Precos';
import { Historico } from './telas/Historico';

export function criarQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
  });
}

function Redirecionador() {
  const ir = useNavigate();
  useEffect(() => aoRedirecionar((d) => ir(d, { replace: true })), [ir]);
  return null;
}

export function Rotas() {
  return (
    <>
      <Redirecionador />
      <Routes>
        <Route path="/entrar" element={<Entrar />} />
        <Route path="/convite/:token" element={<Convite />} />
        <Route path="/2fa" element={<DoisFatores />} />
        <Route element={<Layout />}>
          <Route index element={<VisaoGeral />} />
          <Route path="alunos" element={<Alunos />} />
          <Route path="alunos/:id" element={<Ficha />} />
          <Route path="pagamentos" element={<Pagamentos />} />
          <Route path="precos" element={<Precos />} />
          <Route path="historico" element={<Historico />} />
        </Route>
      </Routes>
    </>
  );
}

const cliente = criarQueryClient();
export function App() {
  return (
    <QueryClientProvider client={cliente}>
      <BrowserRouter basename="/painel">
        <Rotas />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
