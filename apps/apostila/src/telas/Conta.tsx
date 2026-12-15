import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MENSAGENS_CADASTRO } from '@fuse/shared/api';
import { ErroApi, chamar, mensagemDeErro } from '../api/cliente';
import { useMe } from '../app/sessao';
import { Campo, CamposNovaSenha } from './Campos';

const camposDe = (e: unknown) => (e instanceof ErroApi ? e.campos : {});

function TrocarSenha() {
  const [atual, setAtual] = useState('');
  const [nova, setNova] = useState('');
  const [confirma, setConfirma] = useState('');
  const [erroConfirma, setErroConfirma] = useState<string | null>(null);
  const m = useMutation({
    mutationFn: () => chamar('apostilaSenha', { corpo: { senhaAtual: atual, novaSenha: nova } }),
    onSuccess: () => {
      setAtual('');
      setNova('');
      setConfirma('');
    },
  });
  const c = camposDe(m.error);
  return (
    <section className="painel" aria-labelledby="t-senha">
      <h2 id="t-senha">Trocar a senha</h2>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const erro = !confirma ? MENSAGENS_CADASTRO.confirmarSenha : confirma !== nova ? MENSAGENS_CADASTRO.senhasDiferentes : null;
          setErroConfirma(erro);
          if (!erro) m.mutate();
        }}
      >
        <Campo rotulo="Senha atual" senha valor={atual} onValor={setAtual} autoComplete="current-password" erro={c.senhaAtual} />
        <CamposNovaSenha
          rotuloSenha="Nova senha"
          senha={nova}
          confirma={confirma}
          onSenha={setNova}
          onConfirma={(v) => {
            setConfirma(v);
            setErroConfirma(null);
          }}
          erroSenha={c.novaSenha}
          erroConfirma={erroConfirma}
        />
        {m.isError && !Object.keys(c).length && (
          <p className="erro" role="alert">
            {mensagemDeErro(m.error)}
          </p>
        )}
        {m.isSuccess && (
          <p className="feedback-ok" role="status">
            ✓ Senha trocada. As outras sessões foram encerradas.
          </p>
        )}
        <button className="botao" type="submit" disabled={m.isPending}>
          {m.isPending ? 'Salvando…' : 'Salvar a nova senha'}
        </button>
      </form>
    </section>
  );
}

function MeusDados() {
  const m = useMutation({
    mutationFn: () => chamar('apostilaExportar'),
    onSuccess: (dados) => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'meus-dados-apostila-certa.json';
      a.click();
      URL.revokeObjectURL(url);
    },
  });
  return (
    <section className="painel" aria-labelledby="t-dados">
      <h2 id="t-dados">Meus dados</h2>
      <p>Baixe uma cópia dos seus dados: cadastro, pagamentos e respostas (LGPD).</p>
      {m.isError && (
        <p className="erro" role="alert">
          {mensagemDeErro(m.error)}
        </p>
      )}
      <button className="botao secundario" type="button" onClick={() => m.mutate()} disabled={m.isPending}>
        {m.isPending ? 'Preparando…' : 'Baixar meus dados'}
      </button>
    </section>
  );
}

function ExcluirConta() {
  const ir = useNavigate();
  const qc = useQueryClient();
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const m = useMutation({
    mutationFn: () => chamar('apostilaExcluir', { corpo: { senha, confirmacao: confirmacao as 'EXCLUIR' } }),
    onSuccess: () => {
      qc.clear();
      ir('/', { replace: true });
    },
  });
  const c = camposDe(m.error);
  return (
    <section className="painel perigo" aria-labelledby="t-excluir">
      <h2 id="t-excluir">Excluir minha conta</h2>
      <p>
        Seus dados pessoais são apagados e você perde o acesso à apostila. Os registros de pagamento ficam guardados pelo prazo da
        lei. Não dá para desfazer.
      </p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          m.mutate();
        }}
      >
        <Campo rotulo="Sua senha" senha valor={senha} onValor={setSenha} autoComplete="current-password" erro={c.senha} />
        <Campo rotulo='Digite EXCLUIR para confirmar' valor={confirmacao} onValor={setConfirmacao} autoComplete="off" erro={c.confirmacao} />
        {m.isError && !Object.keys(c).length && (
          <p className="erro" role="alert">
            {mensagemDeErro(m.error)}
          </p>
        )}
        <button className="botao perigo" type="submit" disabled={m.isPending || confirmacao !== 'EXCLUIR'}>
          {m.isPending ? 'Excluindo…' : 'Excluir minha conta'}
        </button>
      </form>
    </section>
  );
}

export function Conta() {
  const me = useMe();
  return (
    <div className="pilha">
      <section className="painel">
        <h1>Minha conta</h1>
        {me.data && (
          <p>
            {me.data.nome} · {me.data.email}
          </p>
        )}
      </section>
      <TrocarSenha />
      <MeusDados />
      <ExcluirConta />
    </div>
  );
}
