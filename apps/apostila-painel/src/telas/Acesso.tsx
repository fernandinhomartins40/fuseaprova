import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, ErroApi, mensagemDeErro } from '../api';

function CaixaAcesso({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <main className="acesso">
      <div className="acesso-caixa">
        <img src="/painel/logo.webp" alt="Apostila Certa" width={176} height={40} />
        <p className="selo-painel">Painel do dono</p>
        <h1>{titulo}</h1>
        {children}
      </div>
    </main>
  );
}

function Campo(p: {
  id: string;
  rotulo: string;
  tipo?: string;
  erro?: string | undefined;
  auto?: string;
  modo?: 'numeric' | undefined;
  /** Senha com botão de mostrar/ocultar. */
  senha?: boolean;
}) {
  const [visivel, setVisivel] = useState(false);
  return (
    <div className="campo">
      <label htmlFor={p.id}>{p.rotulo}</label>
      <div className="caixa-campo">
        <input
          id={p.id}
          name={p.id}
          type={p.senha ? (visivel ? 'text' : 'password') : (p.tipo ?? 'text')}
          autoComplete={p.auto}
          inputMode={p.modo}
          aria-invalid={p.erro ? true : undefined}
          aria-describedby={p.erro ? `${p.id}-erro` : undefined}
        />
        {p.senha && (
          <button
            type="button"
            className="olho"
            onClick={() => setVisivel((v) => !v)}
            aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
            aria-pressed={visivel}
          >
            {visivel ? 'Ocultar' : 'Mostrar'}
          </button>
        )}
      </div>
      {p.erro && (
        <p id={`${p.id}-erro`} className="erro" role="alert">
          {p.erro}
        </p>
      )}
    </div>
  );
}

const ler = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
};
const campos = (e: unknown) => (e instanceof ErroApi ? e.campos : {});

export function Entrar() {
  const ir = useNavigate();
  const qc = useQueryClient();
  const m = useMutation({
    mutationFn: (v: Record<string, string>) =>
      api('apostilaPainelEntrar', { corpo: { email: v.email ?? '', senha: v.senha ?? '' } }),
    onSuccess: () => {
      qc.clear();
      ir('/2fa');
    },
  });
  return (
    <CaixaAcesso titulo="Entrar no painel">
      <form noValidate onSubmit={(e) => m.mutate(ler(e))}>
        <Campo
          id="email"
          rotulo="E-mail"
          tipo="email"
          auto="username"
          erro={campos(m.error).email}
        />
        <Campo
          id="senha"
          rotulo="Senha"
          senha
          auto="current-password"
          erro={campos(m.error).senha}
        />
        {m.isError && (
          <p className="erro" role="alert">
            {mensagemDeErro(m.error)}
          </p>
        )}
        <button className="botao bloco" type="submit" disabled={m.isPending}>
          Entrar
        </button>
      </form>
    </CaixaAcesso>
  );
}

export function Convite() {
  const { token = '' } = useParams();
  const [erroConfirma, setErroConfirma] = useState<string>();
  const m = useMutation({
    mutationFn: (v: Record<string, string>) =>
      api('apostilaPainelConvite', {
        corpo: { token, nome: v.nome ?? '', email: v.email ?? '', senha: v.senha ?? '' },
      }),
  });
  if (m.isSuccess)
    return (
      <CaixaAcesso titulo="Conta criada">
        <p>
          Agora entre com o seu e-mail e a sua senha. No primeiro acesso, você liga a verificação em
          duas etapas no celular.
        </p>
        <Link to="/entrar" className="botao bloco">
          Entrar no painel
        </Link>
      </CaixaAcesso>
    );
  const c = campos(m.error);
  return (
    <CaixaAcesso titulo="Criar a sua conta do painel">
      <p className="nota">Este link vale uma vez só. Use um e-mail seu e uma senha forte.</p>
      <form
        noValidate
        onSubmit={(e) => {
          const v = ler(e);
          const erro = !v.confirma
            ? 'Repita a senha para confirmar.'
            : v.confirma !== v.senha
              ? 'As senhas não coincidem.'
              : undefined;
          setErroConfirma(erro);
          if (!erro) m.mutate(v);
        }}
      >
        <Campo id="nome" rotulo="Nome completo" auto="name" erro={c.nome} />
        <Campo id="email" rotulo="E-mail" tipo="email" auto="username" erro={c.email} />
        <Campo
          id="senha"
          rotulo="Senha (mínimo de 8 caracteres)"
          senha
          auto="new-password"
          erro={c.senha}
        />
        <Campo id="confirma" rotulo="Confirmar senha" senha auto="new-password" erro={erroConfirma} />
        {m.isError && (
          <p className="erro" role="alert">
            {mensagemDeErro(m.error)}
          </p>
        )}
        <button className="botao bloco" type="submit" disabled={m.isPending}>
          Criar conta
        </button>
      </form>
    </CaixaAcesso>
  );
}

/** Configura (QR + 1º código + códigos de recuperação) ou confirma o 2FA desta sessão. */
export function DoisFatores() {
  const ir = useNavigate();
  const qc = useQueryClient();
  const eu = useQuery({ queryKey: ['eu'], queryFn: () => api('apostilaPainelEu') });
  const iniciar = useMutation({ mutationFn: () => api('apostilaPainel2faIniciar') });
  const ativar = useMutation({
    mutationFn: (codigo: string) => api('apostilaPainel2faAtivar', { corpo: { codigo } }),
  });
  const [recuperacao, setRecuperacao] = useState(false);
  const verificar = useMutation({
    mutationFn: (codigo: string) =>
      api('apostilaPainel2faVerificar', {
        corpo: recuperacao ? { codigoRecuperacao: codigo } : { codigo },
      }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['eu'] });
      ir('/', { replace: true });
    },
  });
  const entrarNoPainel = async () => {
    await qc.invalidateQueries({ queryKey: ['eu'] });
    ir('/', { replace: true });
  };
  if (eu.isPending) return <p className="carregando">Carregando…</p>;
  if (eu.isError) return <Entrar />;

  if (ativar.data)
    return (
      <CaixaAcesso titulo="Guarde os códigos de recuperação">
        <p>
          Se perder o celular, cada código abaixo entra no painel <strong>uma vez</strong>. Guarde
          num lugar seguro. Eles não aparecem de novo.
        </p>
        <ul className="codigos">
          {ativar.data.codigos.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <button type="button" className="botao bloco" onClick={entrarNoPainel}>
          Guardei, entrar no painel
        </button>
      </CaixaAcesso>
    );

  if (!eu.data.doisFatoresConfigurado)
    return (
      <CaixaAcesso titulo="Verificação em duas etapas">
        <p>
          Para proteger os dados dos alunos, o painel pede um código do celular. Use um app
          autenticador, como o Google Authenticator ou o Microsoft Authenticator.
        </p>
        {!iniciar.data ? (
          <button
            type="button"
            className="botao bloco"
            onClick={() => iniciar.mutate()}
            disabled={iniciar.isPending}
          >
            Configurar agora
          </button>
        ) : (
          <>
            <p>1. No app, toque em adicionar e leia este QR code:</p>
            <div
              className="qr"
              role="img"
              aria-label="QR code para o app autenticador"
              dangerouslySetInnerHTML={{ __html: iniciar.data.qrSvg }}
            />
            <p className="nota">
              Sem câmera? Digite a chave: <code>{iniciar.data.chaveManual}</code>
            </p>
            <p>2. Digite o código de 6 números que aparece no app:</p>
            <form noValidate onSubmit={(e) => ativar.mutate(ler(e).codigo ?? '')}>
              <Campo id="codigo" rotulo="Código do app" auto="one-time-code" modo="numeric" />
              {ativar.isError && (
                <p className="erro" role="alert">
                  {mensagemDeErro(ativar.error)}
                </p>
              )}
              <button className="botao bloco" type="submit" disabled={ativar.isPending}>
                Ativar
              </button>
            </form>
          </>
        )}
        {iniciar.isError && (
          <p className="erro" role="alert">
            {mensagemDeErro(iniciar.error)}
          </p>
        )}
      </CaixaAcesso>
    );

  return (
    <CaixaAcesso titulo="Código do celular">
      <form noValidate onSubmit={(e) => verificar.mutate(ler(e).codigo ?? '')}>
        <Campo
          id="codigo"
          rotulo={recuperacao ? 'Código de recuperação' : 'Código de 6 números do app'}
          auto="one-time-code"
          modo={recuperacao ? undefined : 'numeric'}
        />
        {verificar.isError && (
          <p className="erro" role="alert">
            {mensagemDeErro(verificar.error)}
          </p>
        )}
        <button className="botao bloco" type="submit" disabled={verificar.isPending}>
          Confirmar
        </button>
      </form>
      <button type="button" className="link" onClick={() => setRecuperacao((r) => !r)}>
        {recuperacao ? 'Usar o código do app' : 'Perdi o celular: usar um código de recuperação'}
      </button>
    </CaixaAcesso>
  );
}
