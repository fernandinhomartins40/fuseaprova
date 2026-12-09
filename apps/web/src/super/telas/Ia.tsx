/**
 * /super/ia: chaves do MCP para a IA gerenciar o app (VS Code, Cursor, Claude Code, ZapFuse).
 * A chave inteira aparece uma vez só, com os botões de instalar. Revogar corta na hora.
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { GRUPOS_IA, NOMES_GRUPOS_IA, type ChaveIaCriarResposta, type GrupoIa } from '@fuse/shared/api';
import { api, camposDoErro } from '../../admin/api';
import { textoDoErro } from '../acoes';
import { Alerta, Botao, Cartao, CampoTexto, Consulta, Marcar, Modal, Selo, Tabela, Vazio, estilos as a } from '../../admin/componentes/ui';
import { dataHora } from '../../admin/util';
import { BotaoAtualizar, Pagina, useReconfirmacao } from '../componentes';
import { caminho } from '../util';

const NOME_MCP = 'fuseaprova';

function configuracao(endereco: string, token: string) {
  return { url: endereco, headers: { Authorization: `Bearer ${token}` } };
}

function Copiar({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [ok, setOk] = useState(false);
  return (
    <Botao onClick={() => void navigator.clipboard.writeText(texto).then(() => setOk(true), () => setOk(false))}>
      {ok ? 'Copiado' : rotulo}
    </Botao>
  );
}

/** Instalação: os mesmos atalhos do Velomail (VS Code e Cursor), o comando do Claude Code e o JSON. */
function Instalar({ r }: { r: ChaveIaCriarResposta }) {
  const cfg = configuracao(r.endereco, r.token);
  const vscode = `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: NOME_MCP, type: 'http', ...cfg }))}`;
  const cursor = `cursor://anysphere.cursor-deeplink/mcp/install?name=${NOME_MCP}&config=${btoa(JSON.stringify(cfg))}`;
  const claude = `claude mcp add --transport http ${NOME_MCP} ${r.endereco} --header "Authorization: Bearer ${r.token}"`;
  const json = JSON.stringify({ mcpServers: { [NOME_MCP]: { type: 'http', ...cfg } } }, null, 2);
  return (
    <>
      <Alerta tom="aviso">Guarde esta chave agora: ela não aparece de novo. Quem tiver a chave age como você nas permissões marcadas.</Alerta>
      <p className={a.mono} style={{ wordBreak: 'break-all' }}>{r.token}</p>
      <div className={a.acoes}>
        <a className={a.botao} href={vscode}>Abrir no VS Code</a>
        <a className={a.botao} href={cursor}>Abrir no Cursor</a>
        <Copiar texto={r.token} rotulo="Copiar chave" />
      </div>
      <p className={a.suave}>Claude Code (terminal):</p>
      <pre className={a.mono} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{claude}</pre>
      <Copiar texto={claude} rotulo="Copiar comando" />
      <p className={a.suave}>Outras ferramentas (ZapFuse, Claude Desktop, mcp.json):</p>
      <pre className={a.mono} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{json}</pre>
      <Copiar texto={json} rotulo="Copiar JSON" />
    </>
  );
}

function NovaChave({ aoFechar }: { aoFechar: () => void }) {
  const qc = useQueryClient();
  const [nome, setNome] = useState('');
  const [grupos, setGrupos] = useState<GrupoIa[]>([...GRUPOS_IA]);
  const recon = useReconfirmacao();
  const criar = useMutation({
    mutationFn: () => api('superIaChaveCriar', { corpo: { nome: nome.trim(), permissoes: grupos, confirmacao: recon.confirmacao ?? {} } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['super', 'ia'] }),
  });
  const erros = camposDoErro(criar.error);
  return (
    <Modal
      titulo="Nova chave da IA"
      aberto
      aoFechar={aoFechar}
      rodape={
        criar.isSuccess ? (
          <Botao variante="primario" onClick={aoFechar}>
            Já guardei, fechar
          </Botao>
        ) : (
          <>
            <Botao onClick={aoFechar}>Cancelar</Botao>
            <Botao variante="primario" disabled={nome.trim().length < 2 || !recon.confirmacao} carregando={criar.isPending} onClick={() => criar.mutate()}>
              Criar chave
            </Botao>
          </>
        )
      }
    >
      {criar.isSuccess ? (
        <Instalar r={criar.data} />
      ) : (
        <form
          className={a.formulario}
          onSubmit={(e) => {
            e.preventDefault();
            criar.mutate();
          }}
        >
          <CampoTexto rotulo="Nome da chave" value={nome} maxLength={60} onChange={(e) => setNome(e.target.value)} erro={erros.nome} ajuda="Onde ela vai ser usada, por exemplo: ZapFuse, VS Code do escritório." />
          <fieldset className={a.formulario}>
            <legend>O que a IA pode fazer</legend>
            <Marcar rotulo={NOMES_GRUPOS_IA.leitura} checked disabled onChange={() => undefined} />
            {GRUPOS_IA.map((g) => (
              <Marcar
                key={g}
                rotulo={NOMES_GRUPOS_IA[g]}
                checked={grupos.includes(g)}
                onChange={(e) => setGrupos((x) => (e.target.checked ? [...x, g] : x.filter((v) => v !== g)))}
              />
            ))}
          </fieldset>
          <p className={a.suave}>Nunca pela IA: estorno e reembolso, apagar ou exportar dados de aluno, papéis, equipe, 2FA e as próprias chaves.</p>
          {recon.campo}
          {criar.isError && !Object.keys(erros).length ? <Alerta tom="erro">{textoDoErro(criar.error)}</Alerta> : null}
        </form>
      )}
    </Modal>
  );
}

export default function Ia() {
  const qc = useQueryClient();
  const consulta = useQuery({ queryKey: ['super', 'ia'], queryFn: () => api('superIaChaves') });
  const [nova, setNova] = useState(false);
  const revogar = useMutation({
    mutationFn: (id: string) => api('superIaChaveRevogar', { params: { id } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['super', 'ia'] }),
  });
  return (
    <Pagina
      titulo="IA (MCP)"
      subtitulo="Chaves para a IA gerenciar o Fuse Aprova pelo VS Code, Cursor, Claude Code ou ZapFuse, com as mesmas regras e a mesma auditoria do painel."
      trilha={[{ rotulo: 'Superadmin', para: caminho() }, { rotulo: 'IA (MCP)' }]}
      acoes={<BotaoAtualizar aoClicar={() => void qc.invalidateQueries({ queryKey: ['super', 'ia'] })} />}
    >
      <Cartao>
        <div className={a.acoes}>
          <h2 className={a.secaoTitulo}>Chaves</h2>
          <Botao variante="primario" onClick={() => setNova(true)}>
            Nova chave
          </Botao>
        </div>
        <Consulta consulta={consulta}>
          {(d) => (
            <>
              <p className={a.suave}>
                Endereço do MCP: <span className={a.mono}>{d.endereco}</span>. Tudo o que a IA faz aparece na Auditoria com o nome da chave.
              </p>
              {!d.itens.length ? (
                <Vazio>Nenhuma chave ainda.</Vazio>
              ) : (
                <Tabela rotulo="Chaves da IA">
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>Chave</th>
                      <th>Permissões</th>
                      <th>Criada</th>
                      <th>Último uso</th>
                      <th>Situação</th>
                      <th aria-label="Ações" />
                    </tr>
                  </thead>
                  <tbody>
                    {d.itens.map((c) => (
                      <tr key={c.id}>
                        <td>{c.nome}</td>
                        <td className={a.mono}>{c.prefixo}…</td>
                        <td>{['leitura', ...c.permissoes].join(', ')}</td>
                        <td>
                          {dataHora(c.criadoEm)} · {c.criadoPor}
                        </td>
                        <td>{c.ultimoUsoEm ? dataHora(c.ultimoUsoEm) : 'Nunca'}</td>
                        <td>{c.revogadaEm ? <Selo tom="neutro">Revogada</Selo> : <Selo tom="sucesso">Ativa</Selo>}</td>
                        <td>
                          {c.revogadaEm ? null : (
                            <Botao
                              carregando={revogar.isPending && revogar.variables === c.id}
                              onClick={() => window.confirm(`Revogar a chave "${c.nome}"? A IA perde o acesso na hora.`) && revogar.mutate(c.id)}
                            >
                              Revogar
                            </Botao>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Tabela>
              )}
            </>
          )}
        </Consulta>
      </Cartao>
      {nova ? <NovaChave aoFechar={() => setNova(false)} /> : null}
    </Pagina>
  );
}
