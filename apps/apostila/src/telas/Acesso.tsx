import { type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ErroApi, chamar, mensagemDeErro } from '../api/cliente';

function Campo({
  nome,
  rotulo,
  tipo = 'text',
  autoComplete,
  erro,
}: {
  nome: string;
  rotulo: string;
  tipo?: string;
  autoComplete?: string;
  erro?: string;
}) {
  return (
    <div className="campo">
      <label htmlFor={nome}>{rotulo}</label>
      <input
        id={nome}
        name={nome}
        type={tipo}
        autoComplete={autoComplete}
        aria-invalid={!!erro}
        aria-describedby={erro ? `${nome}-erro` : undefined}
      />
      {erro && (
        <p id={`${nome}-erro`} className="erro">
          {erro}
        </p>
      )}
    </div>
  );
}

function useAcesso(rota: 'apostilaCadastro' | 'apostilaLogin') {
  const ir = useNavigate();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (corpo: Record<string, unknown>) =>
      chamar(rota, { corpo: corpo as never, semRedirecionar: true }),
    onSuccess: async (r) => {
      await qc.invalidateQueries({ queryKey: ['me'] });
      ir(r.comprado ? '/materias' : '/pagamento', { replace: true });
    },
  });
}

function valores(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  return Object.fromEntries(f.entries());
}

const camposDe = (e: unknown) => (e instanceof ErroApi ? e.campos : {});

export function Cadastro() {
  const m = useAcesso('apostilaCadastro');
  const c = camposDe(m.error);
  return (
    <section className="painel">
      <h1>Criar conta</h1>
      <form
        noValidate
        onSubmit={(e) => {
          const v = valores(e);
          m.mutate({ ...v, aceiteTermos: v.aceiteTermos === 'on' });
        }}
      >
        <Campo nome="nome" rotulo="Nome completo" autoComplete="name" erro={c.nome} />
        <Campo nome="email" rotulo="E-mail" tipo="email" autoComplete="email" erro={c.email} />
        <Campo nome="cpf" rotulo="CPF" autoComplete="off" erro={c.cpf} />
        <Campo
          nome="celular"
          rotulo="Celular com DDD"
          tipo="tel"
          autoComplete="tel"
          erro={c.celular}
        />
        <Campo
          nome="senha"
          rotulo="Senha"
          tipo="password"
          autoComplete="new-password"
          erro={c.senha}
        />
        <div className="campo">
          <label className="linha">
            <input type="checkbox" name="aceiteTermos" />{' '}
            <span>
              Li e aceito os <Link to="/termos">Termos de uso</Link> e a{' '}
              <Link to="/privacidade">Política de privacidade</Link>.
            </span>
          </label>
          {c.aceiteTermos && <p className="erro">{c.aceiteTermos}</p>}
        </div>
        {m.isError && !Object.keys(c).length && (
          <p className="erro" role="alert">
            {mensagemDeErro(m.error)}
          </p>
        )}
        <button className="botao" type="submit" disabled={m.isPending}>
          {m.isPending ? 'Criando…' : 'Criar conta'}
        </button>
      </form>
      <p>
        Já tem conta? <Link to="/entrar">Entrar</Link>
      </p>
    </section>
  );
}

export function Entrar() {
  const m = useAcesso('apostilaLogin');
  const c = camposDe(m.error);
  return (
    <section className="painel">
      <h1>Entrar</h1>
      <form noValidate onSubmit={(e) => m.mutate(valores(e))}>
        <Campo nome="email" rotulo="E-mail" tipo="email" autoComplete="email" erro={c.email} />
        <Campo
          nome="senha"
          rotulo="Senha"
          tipo="password"
          autoComplete="current-password"
          erro={c.senha}
        />
        {m.isError && !Object.keys(c).length && (
          <p className="erro" role="alert">
            {mensagemDeErro(m.error)}
          </p>
        )}
        <button className="botao" type="submit" disabled={m.isPending}>
          {m.isPending ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
      <p>
        Ainda não tem conta? <Link to="/cadastro">Criar conta</Link>
      </p>
    </section>
  );
}
