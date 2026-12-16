import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { SimuladoAndamento, SimuladoResultado } from '@fuse/shared/api';
import { chamar, ErroApi, mensagemDeErro } from '../api/cliente';
import { textoCreditos } from './Loja';

type Letra = 'A' | 'B' | 'C' | 'D' | 'E';

/** 3725000 → "1:02:05" */
export function relogio(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  return `${h}:${m}:${String(s % 60).padStart(2, '0')}`;
}

const pct = (x: number) => `${x.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`;
const dataBR = (iso: string) => new Date(iso).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });

/** /simulados: créditos, começar ou continuar e o histórico. */
export function Simulados() {
  const ir = useNavigate();
  const comprou = (useLocation().state as { comprou?: boolean } | null)?.comprou;
  const [modo, setModo] = useState<'prova' | 'treino'>('treino');
  const loja = useQuery({ queryKey: ['loja'], queryFn: () => chamar('apostilaLoja') });
  const hist = useQuery({ queryKey: ['simulados'], queryFn: () => chamar('apostilaSimulados') });
  const criar = useMutation({
    mutationFn: () => chamar('apostilaSimuladoCriar', { corpo: { modo } }),
    onSuccess: (s) => ir(`/simulados/${s.id}`),
  });
  if (loja.isPending || hist.isPending) return <p role="status">Carregando…</p>;
  if (loja.isError || hist.isError) return <p role="alert">{mensagemDeErro(loja.error ?? hist.error)}</p>;
  const { creditos } = loja.data;
  const aberto = hist.data.emAndamento;
  const semCreditos = criar.error instanceof ErroApi && criar.error.codigo === 'sem_creditos';
  return (
    <section>
      <h1>Simulados</h1>
      {comprou && (
        <p className="caixa ok" role="status">
          Pagamento confirmado! Seus simulados já estão liberados.
        </p>
      )}
      {aberto ? (
        <div className="cartao">
          <h2>Você tem um simulado em andamento</h2>
          <p>Faltam {relogio(aberto.msRestantes)} de prova.</p>
          <Link to={`/simulados/${aberto.id}`} className="botao bloco">
            Continuar o simulado
          </Link>
        </div>
      ) : creditos > 0 ? (
        <div className="cartao">
          <p>{textoCreditos(creditos)}</p>
          <p>
            Uma prova completa do seu cargo, no formato da banca, com questões além das que estão
            nas matérias. Cada simulado começado usa 1 dos seus simulados.
          </p>
          <fieldset className="modos">
            <legend>Como você quer fazer?</legend>
            <label>
              <input type="radio" name="modo" checked={modo === 'treino'} onChange={() => setModo('treino')} />
              <span>
                <strong>Treino:</strong> o tempo de 4 horas só corre com a prova aberta. Você tem 7 dias para
                terminar.
              </span>
            </label>
            <label>
              <input type="radio" name="modo" checked={modo === 'prova'} onChange={() => setModo('prova')} />
              <span>
                <strong>Prova:</strong> 4 horas seguidas, como no dia.
              </span>
            </label>
          </fieldset>
          {criar.isError && (
            <p className="erro" role="alert">
              {mensagemDeErro(criar.error)} {semCreditos && <Link to="/loja">Ver os pacotes</Link>}
            </p>
          )}
          <button type="button" className="botao bloco" disabled={criar.isPending} onClick={() => criar.mutate()}>
            Começar o simulado
          </button>
        </div>
      ) : (
        <div className="cartao oferta-simulados">
          <h2>Treine com provas completas</h2>
          <p>
            {textoCreditos(0)} Com um pacote, você faz provas do seu cargo no formato da banca, com nota e
            gabarito comentado.
          </p>
          <Link to="/loja" className="botao bloco">
            Ver os pacotes de simulados
          </Link>
        </div>
      )}
      {hist.data.itens.length > 0 && (
        <section aria-labelledby="hist-titulo">
          <h2 id="hist-titulo">Seus simulados</h2>
          <ul className="historico">
            {hist.data.itens.map((s) => (
              <li key={s.id}>
                <Link to={`/simulados/${s.id}`}>
                  {dataBR(s.entregueEm)}:{' '}
                  {s.situacao === 'corrigido'
                    ? `${s.acertos} de ${s.totalQuestoes} (${pct(s.percentual)})`
                    : s.situacao === 'descartado'
                      ? 'descartado'
                      : 'não concluído'}
                </Link>
              </li>
            ))}
          </ul>
          {creditos > 0 || aberto ? null : (
            <p className="nota">
              Quer mais? <Link to="/loja">Compre outro pacote</Link>.
            </p>
          )}
        </section>
      )}
    </section>
  );
}

/** /simulados/:id: a prova em andamento ou o resultado. */
export function Simulado() {
  const id = useParams().id!;
  const q = useQuery({ queryKey: ['simulado', id], queryFn: () => chamar('apostilaSimulado', { params: { id } }) });
  if (q.isPending) return <p role="status">Carregando…</p>;
  if (q.isError) return <p role="alert">{mensagemDeErro(q.error)}</p>;
  return q.data.estado === 'andamento' ? <Prova s={q.data} /> : <Resultado r={q.data} />;
}

function Prova({ s }: { s: SimuladoAndamento }) {
  const qc = useQueryClient();
  const [atual, setAtual] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, Letra | null>>(() =>
    Object.fromEntries(Object.entries(s.respostas).map(([k, v]) => [k, v.letra])),
  );
  const [fim, setFim] = useState(() => Date.now() + s.msRestantes);
  const [agora, setAgora] = useState(() => Date.now());
  const [confirmar, setConfirmar] = useState(false);
  const recarregar = () => qc.invalidateQueries({ queryKey: ['simulado', s.id] });

  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  // Treino: o tempo só corre com a prova aberta; o sinal a cada 30 s acerta o relógio.
  useEffect(() => {
    if (s.modo !== 'treino') return;
    const t = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      chamar('apostilaSimuladoSinal', { params: { id: s.id } }).then(
        (r) => setFim(Date.now() + r.msRestantes),
        () => void recarregar(),
      );
    }, 30_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.id, s.modo]);
  const restante = fim - agora;
  useEffect(() => {
    if (restante <= 0) void recarregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restante <= 0]);

  const salvar = useMutation({
    mutationFn: (v: { questaoId: string; letra: Letra }) =>
      chamar('apostilaSimuladoResposta', { params: { id: s.id }, corpo: v }),
    onError: () => void recarregar(),
  });
  const entregar = useMutation({
    mutationFn: () => chamar('apostilaSimuladoEntregar', { params: { id: s.id } }),
    onSuccess: (r) => {
      qc.setQueryData(['simulado', s.id], r);
      void qc.invalidateQueries({ queryKey: ['simulados'] });
      document.getElementById('conteudo')?.scrollIntoView?.({ block: 'start' });
    },
  });
  const item = s.questoes[atual]!;
  const questao = item.questao;
  const emBranco = s.questoes.filter((x) => !respostas[x.questao.id]).length;
  return (
    <section className="prova">
      <div className="prova-topo">
        <p>
          Questão {atual + 1} de {s.questoes.length}
        </p>
        <p className="prova-tempo" aria-label={`Tempo restante: ${relogio(restante)}`}>
          {relogio(restante)}
        </p>
      </div>
      <nav aria-label="Ir para a questão" className="bolinhas">
        {s.questoes.map((x, i) => (
          <button
            key={x.questao.id}
            type="button"
            className={`bolinha${respostas[x.questao.id] ? ' feita' : ''}${i === atual ? ' atual' : ''}`}
            aria-current={i === atual ? 'step' : undefined}
            aria-label={`Questão ${i + 1}${respostas[x.questao.id] ? ', respondida' : ''}`}
            onClick={() => setAtual(i)}
          >
            {i + 1}
          </button>
        ))}
      </nav>
      <div className="cartao questao">
        <fieldset>
          <legend>
            <span className="rotulo-passo laranja">Questão {atual + 1}</span>
            <span className="chip-ano">{questao.disciplina.nome}</span>
          </legend>
          {questao.textoApoio && <blockquote>{questao.textoApoio}</blockquote>}
          <p className="enunciado">{questao.enunciado}</p>
          <div className="alternativas">
            {questao.alternativas.map((a) => (
              <button
                key={a.letra}
                type="button"
                className={`alt${respostas[questao.id] === a.letra ? ' marcada' : ''}`}
                aria-pressed={respostas[questao.id] === a.letra}
                onClick={() => {
                  setRespostas((r) => ({ ...r, [questao.id]: a.letra }));
                  salvar.mutate({ questaoId: questao.id, letra: a.letra });
                }}
              >
                <span className="letra" aria-hidden="true">
                  {a.letra}
                </span>
                <span>
                  <span className="so-leitor">Alternativa {a.letra}: </span>
                  {a.texto}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        {salvar.isError && (
          <p className="erro" role="alert">
            {mensagemDeErro(salvar.error)}
          </p>
        )}
        <div className="prova-navegar">
          <button type="button" className="botao secundario" disabled={atual === 0} onClick={() => setAtual(atual - 1)}>
            Anterior
          </button>
          {atual < s.questoes.length - 1 && (
            <button type="button" className="botao" onClick={() => setAtual(atual + 1)}>
              Próxima
            </button>
          )}
        </div>
      </div>
      {confirmar ? (
        <div className="cartao" role="alertdialog" aria-labelledby="conf-titulo">
          <h2 id="conf-titulo">Entregar o simulado?</h2>
          <p>
            {emBranco === 0
              ? 'Você respondeu todas as questões.'
              : `Ainda ${emBranco === 1 ? 'falta 1 questão' : `faltam ${emBranco} questões`} em branco.`}{' '}
            Depois de entregar, não dá para mudar as respostas.
          </p>
          {entregar.isError && (
            <p className="erro" role="alert">
              {mensagemDeErro(entregar.error)}
            </p>
          )}
          <button type="button" className="botao bloco" disabled={entregar.isPending} onClick={() => entregar.mutate()}>
            Entregar e ver a nota
          </button>
          <button type="button" className="link" onClick={() => setConfirmar(false)}>
            Voltar para a prova
          </button>
        </div>
      ) : (
        <button type="button" className="botao bloco secundario" onClick={() => setConfirmar(true)}>
          Entregar o simulado
        </button>
      )}
    </section>
  );
}

function Resultado({ r }: { r: SimuladoResultado }) {
  if (r.situacao !== 'corrigido') {
    return (
      <section className="painel">
        <h1>Simulado {r.situacao === 'descartado' ? 'descartado' : 'não concluído'}</h1>
        <p>
          {r.situacao === 'descartado'
            ? 'Este simulado foi descartado, sem nota.'
            : 'O tempo acabou com menos da metade das questões respondidas, por isso não há nota.'}
        </p>
        <Link to="/simulados" className="botao">
          Voltar aos simulados
        </Link>
      </section>
    );
  }
  return (
    <section>
      <div className="placar">
        <img src="/mascote-tablet.webp" alt="" width={120} height={175} />
        <div>
          <p className={`selo ${r.aprovado ? 'ok' : 'ruim'}`}>{r.aprovado ? 'Aprovado' : 'Abaixo do mínimo'}</p>
          <p className="placar-numero">
            {r.acertos} de {r.totalQuestoes}
          </p>
          <p>
            {pct(r.percentual)} da prova. Tempo: {relogio(r.tempoGastoMs)}.
          </p>
          <Link to="/simulados" className="botao">
            Fazer outro simulado
          </Link>
        </div>
      </div>
      <table className="tabela-blocos">
        <caption>Acertos por parte da prova</caption>
        <thead>
          <tr>
            <th scope="col">Parte</th>
            <th scope="col">Acertos</th>
          </tr>
        </thead>
        <tbody>
          {r.porBloco.map((b) => (
            <tr key={b.bloco}>
              <th scope="row">{b.nome}</th>
              <td>
                {b.acertos} de {b.questoes}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Gabarito comentado</h2>
      <ol className="gabarito">
        {r.questoes.map((x) => (
          <li key={x.questao.id} className={x.acertou ? 'ok' : 'ruim'}>
            <details>
              <summary>
                Questão {x.numero}: {x.acertou ? 'acertou' : x.resposta ? 'errou' : 'em branco'}
                {x.anulada ? ' (anulada)' : ''}
              </summary>
              {x.questao.textoApoio && <blockquote>{x.questao.textoApoio}</blockquote>}
              <p className="enunciado">{x.questao.enunciado}</p>
              <ul className="alternativas-lidas">
                {x.questao.alternativas.map((a) => (
                  <li key={a.letra} className={a.letra === x.gabarito ? 'certa' : a.letra === x.resposta ? 'errada' : ''}>
                    <strong>{a.letra})</strong> {a.texto}
                  </li>
                ))}
              </ul>
              <p>
                <strong>Gabarito: {x.gabarito}.</strong>
                {x.resposta ? ` Você marcou ${x.resposta}.` : ' Você deixou em branco.'}
              </p>
              <p>{x.explicacao}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
