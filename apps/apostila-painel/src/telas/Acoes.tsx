/**
 * Ações do painel (onda 1): um diálogo só para confirmar, com motivo e senha quando a ação pede,
 * e os botões de cada pagamento (usados na lista de pagamentos e na ficha do aluno).
 */
import { useState, type FormEvent, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { api, mensagemDeErro } from '../api';

/** Baixa um texto como arquivo (CSV, JSON). */
export function baixar(nome: string, conteudo: string, tipo = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nome;
  a.click();
  URL.revokeObjectURL(url);
}

export interface DadosDialogo {
  motivo: string;
  senha: string;
  marcado: boolean;
}

export function Dialogo({
  titulo,
  children,
  pedeMotivo,
  pedeSenha,
  marcar,
  rotulo,
  perigo,
  aoConfirmar,
  aoFechar,
}: {
  titulo: string;
  children?: ReactNode;
  pedeMotivo?: boolean;
  pedeSenha?: boolean;
  /** Uma caixa de marcar opcional (ex.: "fora do prazo"). */
  marcar?: string;
  rotulo: string;
  perigo?: boolean;
  /** Devolve a frase de sucesso; um erro aparece dentro do diálogo. */
  aoConfirmar: (d: DadosDialogo) => Promise<ReactNode>;
  aoFechar: () => void;
}) {
  const [d, setD] = useState<DadosDialogo>({ motivo: '', senha: '', marcado: false });
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [feito, setFeito] = useState<ReactNode>(null);
  async function enviar(e: FormEvent) {
    e.preventDefault();
    setEnviando(true);
    setErro('');
    try {
      setFeito(await aoConfirmar(d));
    } catch (x) {
      setErro(mensagemDeErro(x));
    } finally {
      setEnviando(false);
    }
  }
  return (
    <div className="fundo-dialogo" onClick={aoFechar}>
      <div role="dialog" aria-modal="true" aria-labelledby="titulo-dialogo" className="dialogo" onClick={(e) => e.stopPropagation()}>
        <h2 id="titulo-dialogo">{titulo}</h2>
        {feito ? (
          <>
            <div role="status" className="sucesso">
              {feito}
            </div>
            <button type="button" className="botao bloco" onClick={aoFechar} autoFocus>
              Fechar
            </button>
          </>
        ) : (
          <form onSubmit={enviar}>
            {children}
            {pedeMotivo && (
              <div className="campo">
                <label htmlFor="motivo">Motivo (fica no histórico)</label>
                <textarea id="motivo" required minLength={3} maxLength={300} value={d.motivo} onChange={(e) => setD({ ...d, motivo: e.target.value })} />
              </div>
            )}
            {marcar && (
              <label className="marcar">
                <input type="checkbox" checked={d.marcado} onChange={(e) => setD({ ...d, marcado: e.target.checked })} /> {marcar}
              </label>
            )}
            {pedeSenha && (
              <div className="campo">
                <label htmlFor="senha-confirma">Sua senha do painel, para confirmar</label>
                <input id="senha-confirma" type="password" autoComplete="current-password" required value={d.senha} onChange={(e) => setD({ ...d, senha: e.target.value })} />
              </div>
            )}
            {erro && (
              <p role="alert" className="erro">
                {erro}
              </p>
            )}
            <div className="dialogo-botoes">
              <button type="button" className="link" onClick={aoFechar}>
                Cancelar
              </button>
              <button type="submit" className={`botao${perigo ? ' perigo' : ''}`} disabled={enviando}>
                {enviando ? 'Enviando…' : rotulo}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

type PedidoAcoes = { id: string; status: string; metodo: string; valorCentavos: number; reembolsoSolicitadoEm?: string | null };
type Acao = 'estornar' | 'conciliar' | 'cancelar' | 'email';

/** Os botões de um pagamento, conforme a situação dele. */
export function AcoesPedido({ p }: { p: PedidoAcoes }) {
  const qc = useQueryClient();
  const [aberta, setAberta] = useState<Acao | null>(null);
  const fechar = () => {
    setAberta(null);
    void qc.invalidateQueries();
  };
  const pix = p.metodo === 'asaas';
  const botoes: [Acao, string][] = [];
  if (p.status === 'pago' && !p.reembolsoSolicitadoEm) botoes.push(['estornar', pix ? 'Reembolsar' : 'Desfazer cortesia']);
  if (p.status === 'pago') botoes.push(['email', 'Reenviar e-mail']);
  if (p.status === 'pendente' && pix) botoes.push(['cancelar', 'Cancelar Pix']);
  if (pix) botoes.push(['conciliar', 'Conferir no Asaas']);
  const params = { id: p.id };
  return (
    <>
      <span className="acoes-linha">
        {p.reembolsoSolicitadoEm && p.status === 'pago' && <span className="nota">Reembolso pedido ao Asaas</span>}
        {botoes.map(([a, r]) => (
          <button key={a} type="button" className="link" onClick={() => setAberta(a)}>
            {r}
          </button>
        ))}
      </span>
      {aberta === 'estornar' && (
        <Dialogo
          titulo={pix ? 'Reembolsar este pagamento' : 'Desfazer esta cortesia'}
          rotulo={pix ? 'Reembolsar' : 'Desfazer'}
          perigo
          pedeSenha
          marcar={pix ? 'Passou de 7 dias do pagamento e quero reembolsar mesmo assim' : undefined}
          aoFechar={fechar}
          aoConfirmar={async (d) =>
            (await api('apostilaPainelEstornar', { params, corpo: { foraDoPrazo: d.marcado, reconfirmacao: { senha: d.senha } } })).mensagem
          }
        >
          <p>{pix ? 'O Asaas devolve o Pix ao aluno, e o acesso sai da conta quando o Asaas confirmar.' : 'O acesso liberado por esta cortesia sai da conta do aluno agora.'}</p>
        </Dialogo>
      )}
      {aberta === 'email' && (
        <Dialogo titulo="Reenviar o e-mail de confirmação" rotulo="Reenviar" aoFechar={fechar} aoConfirmar={async () => (await api('apostilaPainelReenviarEmail', { params })).mensagem} />
      )}
      {aberta === 'cancelar' && (
        <Dialogo titulo="Cancelar este Pix" rotulo="Cancelar o Pix" perigo aoFechar={fechar} aoConfirmar={async () => (await api('apostilaPainelCancelarPix', { params })).mensagem}>
          <p>O QR Code deixa de valer. O aluno pode gerar outro na apostila.</p>
        </Dialogo>
      )}
      {aberta === 'conciliar' && (
        <Dialogo titulo="Conferir no Asaas" rotulo="Conferir" aoFechar={fechar} aoConfirmar={async () => (await api('apostilaPainelConciliar', { params })).mensagem}>
          <p>Consulta a cobrança no Asaas e corrige a situação aqui se estiver diferente.</p>
        </Dialogo>
      )}
    </>
  );
}
