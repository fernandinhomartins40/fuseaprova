/**
 * /super/radar: o radar de concursos (plano de expansão, frente 3; D60 a D62).
 * - Concursos: a semana em ordem de nota, com a decisão sobre cada um (fila de coleta,
 *   aberto no app, descartado) e o pedido de coleta agrupado por banca.
 * - Fontes: as fontes do `fontes.json` do acervo, a última coleta de cada uma e o liga/desliga.
 * - IA: a chave (cifrada no servidor), o modelo, o teto do mês e o gasto estimado.
 * Nada aqui coleta questão nem publica: só decide o que entra na fila.
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { formatarReais, reaisParaCentavos, type StatusRadar } from '@fuse/shared';
import type { RadarIaResposta, RadarItem } from '@fuse/shared/api';
import { api, camposDoErro } from '../../admin/api';
import { Alerta, Botao, CampoArea, CampoSelecao, CampoTexto, Cartao, Consulta, Modal, Selo, Tabela, Vazio, estilos as a } from '../../admin/componentes/ui';
import { dataHora, dia, numero } from '../../admin/util';
import { textoDoErro } from '../acoes';
import { useConcursosResumo } from '../concursos';
import { BotaoAtualizar, Pagina, estilosSuper as s, useReconfirmacao } from '../componentes';
import { caminho } from '../util';

const CHAVE = ['super', 'radar'] as const;

export const NOMES_STATUS_RADAR: Record<StatusRadar, string> = {
  novo: 'Novo',
  na_fila: 'Na fila de coleta',
  aberto_no_app: 'Aberto no app',
  descartado: 'Descartado',
};

const TOM_STATUS: Record<StatusRadar, 'neutro' | 'info' | 'sucesso' | 'aviso'> = {
  novo: 'info',
  na_fila: 'aviso',
  aberto_no_app: 'sucesso',
  descartado: 'neutro',
};

const NOMES_RESULTADO = { ok: 'OK', erro: 'Erro', bloqueada: 'Bloqueada' } as const;
const TOM_RESULTADO = { ok: 'sucesso', erro: 'aviso', bloqueada: 'erro' } as const;
const NOMES_TIPO = { agregador: 'Agregador', banca: 'Banca', pncp: 'PNCP', diario_oficial: 'Diário oficial' } as const;

/* ------------------------------------------------------------------------- concursos */

function local(i: RadarItem): string {
  return [i.orgao, [i.municipio, i.uf].filter(Boolean).join('/')].filter(Boolean).join(' · ');
}

function Nota({ i }: { i: RadarItem }) {
  if (i.nota === null) return <span className={a.suave}>Sem nota</span>;
  const p = i.notaPartes;
  const detalhe = p ? `vagas ${p.vagas}, prazo ${p.prazo}, acervo ${p.acervo}, cobertura ${p.cobertura}` : undefined;
  return (
    <span title={detalhe} aria-label={`Nota ${i.nota}${detalhe ? `: ${detalhe}` : ''}`}>
      <strong>{i.nota}</strong>
    </span>
  );
}

function AbrirNoApp({ item, aoFechar }: { item: RadarItem; aoFechar: () => void }) {
  const qc = useQueryClient();
  const concursos = useConcursosResumo();
  const [concursoId, setConcursoId] = useState('');
  const salvar = useMutation({
    mutationFn: () => api('superRadarStatus', { params: { id: item.id }, corpo: { status: 'aberto_no_app', concursoId } }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: CHAVE });
      aoFechar();
    },
  });
  return (
    <Modal
      titulo="Ligar ao concurso do app"
      aberto
      aoFechar={aoFechar}
      rodape={
        <>
          <Botao onClick={aoFechar}>Cancelar</Botao>
          <Botao variante="primario" disabled={!concursoId} carregando={salvar.isPending} onClick={() => salvar.mutate()}>
            Salvar
          </Botao>
        </>
      }
    >
      <p>{item.titulo}</p>
      <p className={a.suave}>Crie o concurso pelo roteiro do docs/NOVO-CONCURSO.md e escolha ele aqui. O radar só guarda a ligação.</p>
      <CampoSelecao
        rotulo="Concurso do app"
        value={concursoId}
        vazio="Escolha"
        opcoes={(concursos.data?.itens ?? []).map((c) => ({ valor: c.id, rotulo: c.nome }))}
        onChange={(e) => setConcursoId(e.target.value)}
        erro={concursos.isError ? 'Não foi possível carregar os concursos.' : undefined}
      />
      {salvar.isError ? <Alerta tom="erro">{textoDoErro(salvar.error)}</Alerta> : null}
    </Modal>
  );
}

function Concursos() {
  const qc = useQueryClient();
  const [semana, setSemana] = useState('');
  const [status, setStatus] = useState<StatusRadar | ''>('');
  const [abrir, setAbrir] = useState<RadarItem | null>(null);
  const consulta = useQuery({
    queryKey: [...CHAVE, 'lista', semana, status],
    queryFn: () => api('superRadar', { query: { semana: semana || undefined, status: status || undefined } }),
  });
  const mudar = useMutation({
    mutationFn: (v: { id: string; status: 'novo' | 'na_fila' | 'descartado' }) => api('superRadarStatus', { params: { id: v.id }, corpo: { status: v.status } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: CHAVE }),
  });
  const ocupado = (id: string) => mudar.isPending && mudar.variables?.id === id;
  return (
    <Cartao>
      <Consulta consulta={consulta}>
        {(d) => (
          <>
            <div className={a.acoes}>
              <CampoSelecao
                rotulo="Semana"
                value={semana || d.semana || ''}
                opcoes={d.semanas.map((w) => ({ valor: w, rotulo: `Semana de ${dia(w)}` }))}
                vazio={d.semanas.length ? undefined : 'Nenhuma ainda'}
                onChange={(e) => setSemana(e.target.value)}
              />
              <CampoSelecao
                rotulo="Situação"
                value={status}
                vazio="Todas"
                opcoes={Object.entries(NOMES_STATUS_RADAR).map(([valor, rotulo]) => ({ valor, rotulo }))}
                onChange={(e) => setStatus(e.target.value as StatusRadar | '')}
              />
            </div>
            {mudar.isError ? <Alerta tom="erro">{textoDoErro(mudar.error)}</Alerta> : null}
            {!d.itens.length ? (
              <Vazio>{d.semana ? 'Nenhum concurso com esse filtro.' : 'O radar ainda não achou concursos. Ele roda toda segunda às 4h.'}</Vazio>
            ) : (
              <Tabela rotulo="Concursos do radar">
                <thead>
                  <tr>
                    <th>Nota</th>
                    <th>Concurso</th>
                    <th>Banca</th>
                    <th>Vagas</th>
                    <th>Inscrições até</th>
                    <th>Prova</th>
                    <th>Cobertura</th>
                    <th>Situação</th>
                    <th aria-label="Ações" />
                  </tr>
                </thead>
                <tbody>
                  {d.itens.map((i) => (
                    <tr key={i.id}>
                      <td>
                        <Nota i={i} />
                      </td>
                      <td>
                        <a href={i.url} target="_blank" rel="noreferrer noopener">
                          {i.titulo}
                        </a>
                        {local(i) ? <div className={a.suave}>{local(i)}</div> : null}
                        {i.editalUrl ? (
                          <div>
                            <a href={i.editalUrl} target="_blank" rel="noreferrer noopener">
                              Edital
                            </a>
                          </div>
                        ) : null}
                      </td>
                      <td>{i.banca ?? <span className={a.suave}>A IA não disse</span>}</td>
                      <td>{i.vagas === null ? '—' : numero(i.vagas)}</td>
                      <td>{i.inscricoesAte ? dia(i.inscricoesAte) : '—'}</td>
                      <td>{i.dataProva ? dia(i.dataProva) : '—'}</td>
                      <td title={i.disciplinas.join(', ') || undefined}>{i.cobertura === null ? '—' : `${i.cobertura}%`}</td>
                      <td>
                        <Selo tom={TOM_STATUS[i.status]}>{NOMES_STATUS_RADAR[i.status]}</Selo>
                      </td>
                      <td>
                        <div className={a.acoes}>
                          {i.status !== 'na_fila' ? (
                            <Botao carregando={ocupado(i.id) && mudar.variables?.status === 'na_fila'} onClick={() => mudar.mutate({ id: i.id, status: 'na_fila' })}>
                              Mandar para a fila
                            </Botao>
                          ) : null}
                          {i.status !== 'aberto_no_app' ? <Botao onClick={() => setAbrir(i)}>Abrir no app</Botao> : null}
                          {i.status !== 'descartado' ? (
                            <Botao carregando={ocupado(i.id) && mudar.variables?.status === 'descartado'} onClick={() => mudar.mutate({ id: i.id, status: 'descartado' })}>
                              Descartar
                            </Botao>
                          ) : null}
                          {i.status !== 'novo' ? (
                            <Botao carregando={ocupado(i.id) && mudar.variables?.status === 'novo'} onClick={() => mudar.mutate({ id: i.id, status: 'novo' })}>
                              Voltar para novo
                            </Botao>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Tabela>
            )}
          </>
        )}
      </Consulta>
      <PedidoDeColeta />
      {abrir ? <AbrirNoApp item={abrir} aoFechar={() => setAbrir(null)} /> : null}
    </Cartao>
  );
}

/** As bancas dos concursos na fila, para priorizar no `bancas.json` do acervo. */
function PedidoDeColeta() {
  const consulta = useQuery({ queryKey: [...CHAVE, 'fila'], queryFn: () => api('superRadarFila') });
  return (
    <section aria-label="Pedido de coleta">
      <h2 className={a.secaoTitulo}>Pedido de coleta</h2>
      <p className={a.suave}>As bancas dos concursos na fila. Quem cuida do acervo prioriza essas bancas no bancas.json.</p>
      <Consulta consulta={consulta}>
        {(d) =>
          !d.bancas.length ? (
            <Vazio>Nenhum concurso na fila.</Vazio>
          ) : (
            <ul>
              {d.bancas.map((b) => (
                <li key={b.chave ?? 'sem-banca'}>
                  <strong>{b.nome}</strong>: {b.concursos.map((c) => c.titulo).join('; ')}
                </li>
              ))}
            </ul>
          )
        }
      </Consulta>
    </section>
  );
}

/* ---------------------------------------------------------------------------- fontes */

function ImportarFontes({ aoFechar }: { aoFechar: () => void }) {
  const qc = useQueryClient();
  const [texto, setTexto] = useState('');
  const [erroLocal, setErroLocal] = useState<string | null>(null);
  const importar = useMutation({
    mutationFn: (fontes: unknown[]) => api('superRadarFontesImportar', { corpo: { fontes } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: [...CHAVE, 'fontes'] }),
  });
  const enviar = () => {
    setErroLocal(null);
    let dados: unknown;
    try {
      dados = JSON.parse(texto);
    } catch {
      setErroLocal('O texto não é um JSON válido.');
      return;
    }
    const lista = Array.isArray(dados) ? dados : (dados as { fontes?: unknown })?.fontes;
    if (!Array.isArray(lista) || !lista.length) {
      setErroLocal('Esperava uma lista de fontes (o conteúdo do fontes.json).');
      return;
    }
    importar.mutate(lista);
  };
  return (
    <Modal
      titulo="Carregar o fontes.json"
      aberto
      aoFechar={aoFechar}
      rodape={
        importar.isSuccess ? (
          <Botao variante="primario" onClick={aoFechar}>
            Fechar
          </Botao>
        ) : (
          <>
            <Botao onClick={aoFechar}>Cancelar</Botao>
            <Botao variante="primario" disabled={!texto.trim()} carregando={importar.isPending} onClick={enviar}>
              Carregar
            </Botao>
          </>
        )
      }
    >
      {importar.isSuccess ? (
        <Alerta tom="sucesso">
          {`${importar.data.total} fontes carregadas: ${importar.data.ativas} ligadas e ${importar.data.desligadas} desligadas.`}
        </Alerta>
      ) : (
        <>
          <p className={a.suave}>Cole o conteúdo do fontes.json do acervo. Fontes que saíram do arquivo ficam desligadas; as que você desligou aqui continuam desligadas.</p>
          <label className={a.botao}>
            Escolher arquivo
            <input
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const arquivo = e.target.files?.[0];
                if (arquivo) void arquivo.text().then(setTexto);
              }}
            />
          </label>
          <CampoArea rotulo="Conteúdo do fontes.json" rows={10} value={texto} onChange={(e) => setTexto(e.target.value)} />
          {erroLocal ? <Alerta tom="erro">{erroLocal}</Alerta> : null}
          {importar.isError ? <Alerta tom="erro">{textoDoErro(importar.error)}</Alerta> : null}
        </>
      )}
    </Modal>
  );
}

function Fontes() {
  const qc = useQueryClient();
  const [importar, setImportar] = useState(false);
  const consulta = useQuery({ queryKey: [...CHAVE, 'fontes'], queryFn: () => api('superRadarFontes') });
  const ativa = useMutation({
    mutationFn: (v: { id: string; ativa: boolean }) => api('superRadarFonteAtiva', { params: { id: v.id }, corpo: { ativa: v.ativa } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: [...CHAVE, 'fontes'] }),
  });
  return (
    <Cartao>
      <div className={a.acoes}>
        <h2 className={a.secaoTitulo}>Fontes</h2>
        <Botao variante="primario" onClick={() => setImportar(true)}>
          Carregar fontes.json
        </Botao>
      </div>
      <p className={a.suave}>
        Só fontes públicas, sem captcha nem login, respeitando o robots.txt. Bloqueada quer dizer que a fonte pediu captcha, login ou o robots.txt proíbe; erro de rede
        conta como erro.
      </p>
      {ativa.isError ? <Alerta tom="erro">{textoDoErro(ativa.error)}</Alerta> : null}
      <Consulta consulta={consulta}>
        {(d) =>
          !d.itens.length ? (
            <Vazio>Nenhuma fonte ainda. Carregue o fontes.json do acervo.</Vazio>
          ) : (
            <Tabela rotulo="Fontes do radar">
              <thead>
                <tr>
                  <th>Fonte</th>
                  <th>Tipo</th>
                  <th>Última coleta</th>
                  <th>Resultado</th>
                  <th>Itens</th>
                  <th>Situação</th>
                  <th aria-label="Ações" />
                </tr>
              </thead>
              <tbody>
                {d.itens.map((f) => (
                  <tr key={f.id}>
                    <td>
                      <a href={f.url} target="_blank" rel="noreferrer noopener">
                        {f.nome}
                      </a>
                      <div className={`${a.suave} ${a.mono}`}>{f.slug}</div>
                    </td>
                    <td>{NOMES_TIPO[f.tipo]}</td>
                    <td>{f.ultimaColetaEm ? dataHora(f.ultimaColetaEm) : 'Nunca'}</td>
                    <td>
                      {f.ultimoResultado ? <Selo tom={TOM_RESULTADO[f.ultimoResultado]}>{NOMES_RESULTADO[f.ultimoResultado]}</Selo> : '—'}
                      {f.ultimoErro ? <div className={a.suave}>{f.ultimoErro}</div> : null}
                    </td>
                    <td>{numero(f.itensUltimaColeta)}</td>
                    <td>{f.ativa ? <Selo tom="sucesso">Ligada</Selo> : <Selo tom="neutro">Desligada</Selo>}</td>
                    <td>
                      <Botao carregando={ativa.isPending && ativa.variables?.id === f.id} onClick={() => ativa.mutate({ id: f.id, ativa: !f.ativa })}>
                        {f.ativa ? 'Desligar' : 'Ligar'}
                      </Botao>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tabela>
          )
        }
      </Consulta>
      {importar ? <ImportarFontes aoFechar={() => setImportar(false)} /> : null}
    </Cartao>
  );
}

/* ---------------------------------------------------------------------- IA do radar */

const NOMES_ORIGEM = { painel: 'Chave salva aqui', ambiente: 'Chave do servidor (.env)', nenhuma: 'Sem chave: o radar só lista os títulos' } as const;

function reais(centavos: number): string {
  return (centavos / 100).toFixed(2).replace('.', ',');
}

function EditarIa({ d, aoFechar }: { d: RadarIaResposta; aoFechar: () => void }) {
  const qc = useQueryClient();
  const recon = useReconfirmacao();
  const [apiKey, setApiKey] = useState('');
  const [remover, setRemover] = useState(false);
  const [baseUrl, setBaseUrl] = useState(d.baseUrl);
  const [modelo, setModelo] = useState(d.modelo);
  const [teto, setTeto] = useState(reais(d.tetoMensalCentavos));
  const [entrada, setEntrada] = useState(reais(d.entradaPorMilhaoCentavos));
  const [saida, setSaida] = useState(reais(d.saidaPorMilhaoCentavos));
  const salvar = useMutation({
    mutationFn: () =>
      api('superIaRadarSalvar', {
        corpo: {
          apiKey: apiKey.trim() || undefined,
          removerChave: remover,
          baseUrl: baseUrl.trim(),
          modelo: modelo.trim(),
          tetoMensalCentavos: reaisParaCentavos(teto) ?? Number.NaN,
          entradaPorMilhaoCentavos: reaisParaCentavos(entrada) ?? Number.NaN,
          saidaPorMilhaoCentavos: reaisParaCentavos(saida) ?? Number.NaN,
          confirmacao: recon.confirmacao ?? {},
        },
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: [...CHAVE, 'ia'] });
      aoFechar();
    },
  });
  const erros = camposDoErro(salvar.error);
  return (
    <Modal
      titulo="IA do radar"
      aberto
      aoFechar={aoFechar}
      rodape={
        <>
          <Botao onClick={aoFechar}>Cancelar</Botao>
          <Botao variante="primario" disabled={!recon.confirmacao} carregando={salvar.isPending} onClick={() => salvar.mutate()}>
            Salvar
          </Botao>
        </>
      }
    >
      <form
        className={a.formulario}
        onSubmit={(e) => {
          e.preventDefault();
          salvar.mutate();
        }}
      >
        <CampoTexto
          rotulo="Chave nova da API"
          type="password"
          autoComplete="off"
          value={apiKey}
          disabled={remover}
          onChange={(e) => setApiKey(e.target.value)}
          erro={erros.apiKey}
          ajuda={d.chaveFinal ? `A chave salva termina em ${d.chaveFinal}. Deixe em branco para manter.` : 'Fica cifrada no servidor e nunca volta para a tela.'}
        />
        {d.chaveFinal ? (
          <label className={a.marcar}>
            <input type="checkbox" checked={remover} onChange={(e) => setRemover(e.target.checked)} />
            <span>Remover a chave salva (volta a usar a do servidor, se houver)</span>
          </label>
        ) : null}
        <CampoTexto rotulo="Endereço da API" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} erro={erros.baseUrl} />
        <CampoTexto rotulo="Modelo" value={modelo} onChange={(e) => setModelo(e.target.value)} erro={erros.modelo} />
        <CampoTexto rotulo="Teto do mês (R$)" inputMode="decimal" value={teto} onChange={(e) => setTeto(e.target.value)} erro={erros.tetoMensalCentavos} ajuda="Ao chegar no teto, o radar para de chamar a IA até o mês virar." />
        <CampoTexto rotulo="Preço de entrada por milhão de tokens (R$)" inputMode="decimal" value={entrada} onChange={(e) => setEntrada(e.target.value)} erro={erros.entradaPorMilhaoCentavos} />
        <CampoTexto rotulo="Preço de saída por milhão de tokens (R$)" inputMode="decimal" value={saida} onChange={(e) => setSaida(e.target.value)} erro={erros.saidaPorMilhaoCentavos} />
        {recon.campo}
        {salvar.isError && !Object.keys(erros).length ? <Alerta tom="erro">{textoDoErro(salvar.error)}</Alerta> : null}
      </form>
    </Modal>
  );
}

function Ia() {
  const [editar, setEditar] = useState(false);
  const consulta = useQuery({ queryKey: [...CHAVE, 'ia'], queryFn: () => api('superIaRadar') });
  return (
    <Cartao>
      <Consulta consulta={consulta}>
        {(d) => (
          <>
            <div className={a.acoes}>
              <h2 className={a.secaoTitulo}>IA do radar</h2>
              <Botao variante="primario" onClick={() => setEditar(true)}>
                Mudar
              </Botao>
            </div>
            <p className={a.suave}>A IA só lê a página do edital e devolve banca, cargos, vagas e datas. Ela não escreve questão.</p>
            <dl>
              <dt>Chave</dt>
              <dd>
                {NOMES_ORIGEM[d.origem]}
                {d.chaveFinal ? ` (termina em ${d.chaveFinal})` : ''}
              </dd>
              <dt>Modelo</dt>
              <dd>
                <span className={a.mono}>{d.modelo}</span> em <span className={a.mono}>{d.baseUrl}</span>
              </dd>
              <dt>Gasto de {d.mes}</dt>
              <dd>
                {formatarReais(d.gastoMesCentavos)} de {formatarReais(d.tetoMensalCentavos)} ({numero(d.chamadasMes)} chamadas, {numero(d.tokensEntradaMes)} tokens de entrada e{' '}
                {numero(d.tokensSaidaMes)} de saída)
              </dd>
            </dl>
            {d.gastoMesCentavos >= d.tetoMensalCentavos ? <Alerta tom="aviso">O teto do mês foi atingido. O radar segue listando, sem a IA, até o mês virar.</Alerta> : null}
            {editar ? <EditarIa d={d} aoFechar={() => setEditar(false)} /> : null}
          </>
        )}
      </Consulta>
    </Cartao>
  );
}

/* -------------------------------------------------------------------------------- tela */

type Aba = 'concursos' | 'fontes' | 'ia';
const ABAS: [Aba, string][] = [
  ['concursos', 'Concursos'],
  ['fontes', 'Fontes'],
  ['ia', 'IA'],
];

export default function Radar() {
  const qc = useQueryClient();
  const [aba, setAba] = useState<Aba>('concursos');
  return (
    <Pagina
      titulo="Radar"
      subtitulo="Concursos abertos achados toda segunda, em ordem de nota (vagas, prazo, acervo da banca e cobertura das disciplinas)."
      trilha={[{ rotulo: 'Superadmin', para: caminho() }, { rotulo: 'Radar' }]}
      acoes={<BotaoAtualizar aoClicar={() => void qc.invalidateQueries({ queryKey: CHAVE })} />}
    >
      <div className={s.abas} role="tablist" aria-label="Seções do radar">
        {ABAS.map(([v, rotulo]) => (
          <button key={v} type="button" role="tab" aria-selected={aba === v} className={aba === v ? `${s.aba} ${s.abaAtiva}` : s.aba} onClick={() => setAba(v)}>
            {rotulo}
          </button>
        ))}
      </div>
      {aba === 'concursos' ? <Concursos /> : aba === 'fontes' ? <Fontes /> : <Ia />}
    </Pagina>
  );
}
