import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ApostilaCadastroEntrada,
  erroDeValidacao,
  MENSAGENS_APOSTILA_CONTA,
  MENSAGENS_CADASTRO,
  PRECO_APOSTILA_ONLINE_CENTAVOS,
  VERSAO_TERMOS_APOSTILA,
} from '@fuse/shared/api';
import { ErroApi, chamar, mensagemDeErro } from '../api/cliente';
import { lerOrigemAnuncio } from '../app/origemAnuncio';
import { formatarPreco } from '../app/sessao';
import { Campo, CamposNovaSenha } from './Campos';

/** Depois de entrar (login, cadastro ou senha nova): matérias se já pagou, senão o Pix. */
function useEntrou() {
  const ir = useNavigate();
  const qc = useQueryClient();
  return async (r: { comprado: boolean }) => {
    await qc.invalidateQueries({ queryKey: ['me'] });
    ir(r.comprado ? '/materias' : '/pagamento', { replace: true });
  };
}

const camposDe = (e: unknown) => (e instanceof ErroApi ? e.campos : {});

function ErroGeral({ erro }: { erro: unknown }) {
  if (!erro || Object.keys(camposDe(erro)).length) return null;
  return (
    <p className="erro" role="alert">
      {mensagemDeErro(erro)}
    </p>
  );
}

/** D91: conta provisória. Só o necessário para entrar; o CPF fica para a hora de pagar. */
export function Cadastro() {
  const entrou = useEntrou();
  const [f, setF] = useState({ nome: '', email: '', celular: '', senha: '' });
  const muda = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  const [locais, setLocais] = useState<Record<string, string>>({});
  const corpo = {
    ...f,
    // O aceite é o próprio botão: o texto logo acima dele diz isso.
    aceiteTermos: true as const,
    versaoTermos: VERSAO_TERMOS_APOSTILA,
    origem: lerOrigemAnuncio(),
  };
  const m = useMutation({
    mutationFn: () => chamar('apostilaCadastro', { corpo, semRedirecionar: true }),
    onSuccess: entrou,
  });
  const c = { ...locais, ...camposDe(m.error) };
  const existente = m.error instanceof ErroApi && m.error.codigo === 'conta_existente';
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    // Mostra todos os erros de uma vez.
    const r = ApostilaCadastroEntrada.safeParse(corpo);
    const campos = r.success ? {} : (erroDeValidacao(r.error).campos ?? {});
    setLocais(campos);
    m.reset();
    if (!Object.keys(campos).length) m.mutate();
  };
  return (
    <section className="painel">
      <h1>Crie sua conta grátis</h1>
      <p>
        Leva menos de um minuto e você ainda não paga nada. A apostila completa do seu cargo custa{' '}
        <strong>{formatarPreco(PRECO_APOSTILA_ONLINE_CENTAVOS)}</strong>, uma vez só, no Pix ou em até
        3x sem juros, com 7 dias para desistir.
      </p>
      {existente && (
        <div className="aviso-conta" role="alert">
          <p>{MENSAGENS_APOSTILA_CONTA.emailExistente}</p>
          <p>
            <Link to="/entrar">Entrar</Link> · <Link to="/recuperar">Esqueci minha senha</Link>
          </p>
        </div>
      )}
      <form noValidate onSubmit={enviar}>
        <Campo rotulo="Seu nome" valor={f.nome} onValor={muda('nome')} autoComplete="name" erro={c.nome} />
        <Campo rotulo="E-mail" type="email" valor={f.email} onValor={muda('email')} autoComplete="email" erro={existente ? undefined : c.email} />
        <Campo rotulo="WhatsApp com DDD" type="tel" mascara="celular" valor={f.celular} onValor={muda('celular')} autoComplete="tel" erro={c.celular} />
        <Campo rotulo="Crie uma senha" senha valor={f.senha} onValor={muda('senha')} autoComplete="new-password" erro={c.senha} />
        <p className="nota">Pelo menos 8 caracteres. Toque no olho para conferir o que digitou.</p>
        <p className="nota">
          Ao criar a conta, você aceita os <Link to="/termos">Termos de uso</Link> e a{' '}
          <Link to="/privacidade">Política de privacidade</Link>.
        </p>
        {!existente && <ErroGeral erro={m.error} />}
        <button className="botao" type="submit" disabled={m.isPending}>
          {m.isPending ? 'Criando…' : 'Criar minha conta'}
        </button>
      </form>
      <p>
        Já tem conta? <Link to="/entrar">Entrar</Link>
      </p>
    </section>
  );
}

export function Entrar() {
  const entrou = useEntrou();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const m = useMutation({
    mutationFn: () => chamar('apostilaLogin', { corpo: { email, senha }, semRedirecionar: true }),
    onSuccess: entrou,
  });
  const c = camposDe(m.error);
  return (
    <section className="painel">
      <h1>Entrar</h1>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          m.mutate();
        }}
      >
        <Campo rotulo="E-mail" type="email" valor={email} onValor={setEmail} autoComplete="email" erro={c.email} />
        <Campo rotulo="Senha" senha valor={senha} onValor={setSenha} autoComplete="current-password" erro={c.senha} />
        <p className="link-esqueci">
          <Link to="/recuperar">Esqueci minha senha</Link>
        </p>
        <ErroGeral erro={m.error} />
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

export function Recuperar() {
  const [email, setEmail] = useState('');
  const m = useMutation({
    mutationFn: () => chamar('apostilaRecuperar', { corpo: { email }, semRedirecionar: true }),
  });
  const c = camposDe(m.error);
  return (
    <section className="painel">
      <h1>Esqueci minha senha</h1>
      {m.isSuccess ? (
        <div className="aviso-ok" role="status">
          <p>{m.data.mensagem}</p>
          <p>Não chegou? Olhe a caixa de spam ou promoções. O link vale por 1 hora.</p>
        </div>
      ) : (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            m.mutate();
          }}
        >
          <p>Digite o e-mail da sua conta. Vamos mandar um link para você criar uma senha nova.</p>
          <Campo rotulo="E-mail" type="email" valor={email} onValor={setEmail} autoComplete="email" erro={c.email} />
          <ErroGeral erro={m.error} />
          <button className="botao" type="submit" disabled={m.isPending}>
            {m.isPending ? 'Enviando…' : 'Enviar o link'}
          </button>
        </form>
      )}
      <p>
        <Link to="/entrar">Voltar para entrar</Link>
      </p>
    </section>
  );
}

export function Redefinir() {
  const { token = '' } = useParams();
  const entrou = useEntrou();
  const [senha, setSenha] = useState('');
  const [confirma, setConfirma] = useState('');
  const [erroConfirma, setErroConfirma] = useState<string | null>(null);
  const m = useMutation({
    mutationFn: () => chamar('apostilaRedefinir', { corpo: { token, senha }, semRedirecionar: true }),
    onSuccess: entrou,
  });
  const c = camposDe(m.error);
  const invalido = m.error instanceof ErroApi && m.error.codigo === 'token_invalido';
  return (
    <section className="painel">
      <h1>Criar uma nova senha</h1>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const erro = !confirma ? MENSAGENS_CADASTRO.confirmarSenha : confirma !== senha ? MENSAGENS_CADASTRO.senhasDiferentes : null;
          setErroConfirma(erro);
          if (!erro) m.mutate();
        }}
      >
        <CamposNovaSenha
          rotuloSenha="Nova senha"
          senha={senha}
          confirma={confirma}
          onSenha={setSenha}
          onConfirma={(v) => {
            setConfirma(v);
            setErroConfirma(null);
          }}
          erroSenha={c.senha}
          erroConfirma={erroConfirma}
        />
        <ErroGeral erro={m.error} />
        {invalido && (
          <p>
            <Link to="/recuperar">Pedir um link novo</Link>
          </p>
        )}
        <button className="botao" type="submit" disabled={m.isPending}>
          {m.isPending ? 'Salvando…' : 'Salvar e entrar'}
        </button>
      </form>
    </section>
  );
}
