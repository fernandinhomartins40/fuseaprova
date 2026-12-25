import { useState, type FormEvent, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ApostilaDadosEntrada, erroDeValidacao, type ApostilaMeResposta } from '@fuse/shared/api';
import { ErroApi, chamar, mensagemDeErro } from '../api/cliente';
import { useMe } from '../app/sessao';
import { Campo } from './Campos';

/** Nome completo e CPF, pedidos uma vez só, na hora de pagar (D91). */
function Formulario({ me }: { me: ApostilaMeResposta }) {
  const qc = useQueryClient();
  const [nome, setNome] = useState(me.nome);
  const [cpf, setCpf] = useState('');
  const [locais, setLocais] = useState<Record<string, string>>({});
  const m = useMutation({
    mutationFn: () => chamar('apostilaDados', { corpo: { nome, cpf } }),
    onSuccess: (r) => qc.setQueryData(['me'], r),
  });
  const doServidor = m.error instanceof ErroApi ? m.error.campos : {};
  const c: Record<string, string | undefined> = { ...locais, ...doServidor };
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const r = ApostilaDadosEntrada.safeParse({ nome, cpf });
    const campos = r.success ? {} : (erroDeValidacao(r.error).campos ?? {});
    setLocais(campos);
    m.reset();
    if (!Object.keys(campos).length) m.mutate();
  };
  return (
    <form noValidate onSubmit={enviar}>
      <h2>Falta só isto para pagar</h2>
      <p>O nome completo e o CPF de quem paga são exigidos para gerar a cobrança.</p>
      <Campo rotulo="Nome completo" valor={nome} onValor={setNome} autoComplete="name" erro={c.nome} />
      <Campo rotulo="CPF" mascara="cpf" valor={cpf} onValor={setCpf} autoComplete="off" erro={c.cpf} />
      {m.isError && !Object.keys(doServidor).length && (
        <p className="erro" role="alert">
          {mensagemDeErro(m.error)}
        </p>
      )}
      <button className="botao" type="submit" disabled={m.isPending}>
        {m.isPending ? 'Salvando…' : 'Continuar para o pagamento'}
      </button>
    </form>
  );
}

/** Mostra o pagamento só com a conta completa; na conta provisória, pede antes o que falta. */
export function ComDadosDePagamento({ children }: { children: ReactNode }) {
  const me = useMe();
  if (me.isPending) return <p role="status">Carregando…</p>;
  if (me.data) return me.data.dadosCompletos ? <>{children}</> : <Formulario me={me.data} />;
  if (me.error instanceof ErroApi && me.error.status === 401) return <Navigate to="/entrar" replace />;
  return (
    <p role="alert" className="erro">
      {mensagemDeErro(me.error)}
    </p>
  );
}
