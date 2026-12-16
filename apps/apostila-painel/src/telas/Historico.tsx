import { useQuery } from '@tanstack/react-query';
import { api, dataHora } from '../api';
import { Estado, Pagina } from './comum';

/** Nome de cada ação da auditoria, como o dono entende. */
const ACOES: Record<string, string> = {
  'pedido.reembolso': 'Reembolso pelo Asaas',
  'pedido.desfazer_manual': 'Cortesia desfeita',
  'pedido.conciliar': 'Conferiu no Asaas',
  'pedido.cancelar_pix': 'Cancelou um Pix',
  'pedido.reenviar_email': 'Reenviou e-mail de pagamento',
  'apostila.cortesia': 'Deu cortesia',
  'apostila.liberar_cargo': 'Liberou troca de cargo',
  'usuario.bloquear': 'Bloqueou conta',
  'usuario.desbloquear': 'Desbloqueou conta',
  'usuario.forcar_senha': 'Gerou link de senha',
  'usuario.revogar_sessoes': 'Encerrou sessões',
  'usuario.exportar': 'Exportou dados (LGPD)',
  'usuario.anonimizar': 'Excluiu conta (LGPD)',
  'exportar.csv': 'Baixou CSV',
  'precos.salvar': 'Mudou preços',
  '2fa.ativar': 'Ativou o 2FA',
  '2fa.falha': 'Errou o código do 2FA',
  '2fa.recuperacao_usada': 'Usou código de recuperação',
  'reconfirmacao.falha': 'Errou a senha ao confirmar',
};

export function Historico() {
  const q = useQuery({ queryKey: ['auditoria'], queryFn: () => api('apostilaPainelAuditoria') });
  return (
    <Pagina titulo="Histórico" sub="Tudo o que foi feito no painel, da ação mais nova para a mais antiga.">
      {!q.data ? (
        <Estado q={q} />
      ) : q.data.itens.length === 0 ? (
        <p className="nota">Nenhuma ação ainda.</p>
      ) : (
        <table className="tabela">
          <thead>
            <tr>
              <th scope="col">Quando</th>
              <th scope="col">Quem</th>
              <th scope="col">O quê</th>
              <th scope="col">Motivo</th>
            </tr>
          </thead>
          <tbody>
            {q.data.itens.map((i) => (
              <tr key={i.id}>
                <td data-rotulo="Quando">{dataHora(i.em)}</td>
                <td data-rotulo="Quem">{i.quem ?? '—'}</td>
                <td data-rotulo="O quê">{ACOES[i.acao] ?? i.acao}</td>
                <td data-rotulo="Motivo">{i.motivo ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Pagina>
  );
}
