import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  formatarCronometro,
  fraseChance,
  minimoRespondidas,
  NOTA_CHANCE,
  type Letra,
} from '@fuse/shared';
import type {
  CorpoDe,
  CorrecaoSimulado,
  RespostaSimulado,
  SimuladoAndamento,
  SimuladoResultado,
} from '@fuse/shared/api';
import { chamar, ErroApi, mensagemDeErro } from '../../api/cliente';
import { CHAVES, useSimulado } from '../../api/consultas';
import {
  BarraChance,
  BarraProgresso,
  Botao3D,
  CabecalhoVoltar,
  Capi,
  Carregando,
  Chip,
  Confirmacao,
  ErroTela,
  GrupoAlternativas,
  IconeTraco,
  Imagem,
  Markdown,
  Pagina,
  useToast,
} from '../../ui';
import { EditorAnotacao } from '../anotacoes/EditorAnotacao';
import { NOME_CURTO_DISCIPLINA } from '../comum';
import s from './SimuladoProva.module.css';

/** ✏️ Simulado em andamento e ✏️ Resultado do simulado (`/simulado/:id`). */
export default function SimuladoProva() {
  const { id = '' } = useParams();
  const q = useSimulado(id);
  if (q.isPending) return <Carregando texto="Abrindo o simulado…" />;
  if (q.isError)
    return (
      <Pagina>
        <CabecalhoVoltar para="/simulado" titulo="Simulado" />
        <ErroTela mensagem={mensagemDeErro(q.error)} onTentar={() => q.refetch()} />
      </Pagina>
    );
  return q.data.estado === 'andamento' ? <Prova sim={q.data} /> : <Resultado r={q.data} />;
}

/* ===================================================================== prova */

function Prova({ sim }: { sim: SimuladoAndamento }) {
  const navegar = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const [atual, setAtual] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, RespostaSimulado>>(sim.respostas);
  /** D106: correção das questões já verificadas (a resposta delas não muda mais). */
  const [correcoes, setCorrecoes] = useState<Record<string, CorrecaoSimulado>>(
    sim.correcoes ?? {},
  );
  const [verificando, setVerificando] = useState(false);
  const [anotando, setAnotando] = useState<string | null>(null);
  /** Um envio por vez, na ordem dos toques: a letra antiga nunca chega depois da nova. */
  const fila = useRef<Promise<unknown>>(Promise.resolve());
  const [gradeAberta, setGradeAberta] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [entregando, setEntregando] = useState(false);
  const [confirmarDescarte, setConfirmarDescarte] = useState(false);
  const [descartando, setDescartando] = useState(false);
  const treino = sim.modo === 'treino';
  // O servidor manda o tempo que falta; o aparelho só desconta. No treino, a aba escondida não conta.
  const restanteRef = useRef(sim.msRestantes);
  const ultimoTic = useRef(Date.now());
  const [restante, setRestante] = useState(sim.msRestantes);
  useEffect(() => {
    restanteRef.current = sim.msRestantes;
    ultimoTic.current = Date.now();
  }, [sim.msRestantes, sim.agora]);
  /** Fim do tempo: pede o simulado de novo e o servidor fecha. Sem rede, tenta a cada 10 s. */
  const proximaTentativa = useRef(0);
  const avisouFalha = useRef(false);

  // Quem sai e volta encontra as respostas já no cache, sem esperar a rede.
  useEffect(() => {
    qc.setQueryData<SimuladoAndamento | SimuladoResultado>(CHAVES.simulado(sim.id), (v) =>
      v?.estado === 'andamento' ? { ...v, respostas, correcoes } : v,
    );
  }, [qc, sim.id, respostas, correcoes]);

  const atualizarListas = useCallback(() => {
    void qc.invalidateQueries({ queryKey: CHAVES.simulados });
    void qc.invalidateQueries({ queryKey: CHAVES.me });
    void qc.invalidateQueries({ queryKey: CHAVES.revisao });
  }, [qc]);

  const tempoAcabou = useCallback(async () => {
    if (Date.now() < proximaTentativa.current) return;
    proximaTentativa.current = Date.now() + 10_000;
    try {
      const r = await chamar('simuladoObter', { params: { id: sim.id } });
      qc.setQueryData(CHAVES.simulado(sim.id), r);
      if (r.estado === 'entregue') {
        atualizarListas();
        toast('O tempo acabou.', 'info');
      }
    } catch (e) {
      if (!avisouFalha.current) {
        avisouFalha.current = true;
        toast(
          e instanceof ErroApi && e.semConexao
            ? 'O tempo acabou. Sem conexão agora: tentamos de novo assim que a internet voltar.'
            : `O tempo acabou. ${mensagemDeErro(e)}`,
          'erro',
        );
      }
    }
  }, [atualizarListas, qc, sim.id, toast]);

  useEffect(() => {
    const tic = () => {
      const agora = Date.now();
      const passou = agora - ultimoTic.current;
      ultimoTic.current = agora;
      if (!treino || document.visibilityState !== 'hidden') restanteRef.current -= passou;
      setRestante(restanteRef.current);
      if (restanteRef.current <= 0) void tempoAcabou();
    };
    const t = window.setInterval(tic, 1000);
    return () => window.clearInterval(t);
  }, [treino, tempoAcabou]);

  // Treino: avisa o servidor a cada 30 s que a prova está na tela (é o que conta o tempo).
  useEffect(() => {
    if (!treino) return;
    const enviar = () => {
      if (document.visibilityState === 'hidden') return;
      chamar('simuladoSinal', { params: { id: sim.id } })
        .then((r) => {
          restanteRef.current = r.msRestantes;
        })
        .catch((e: unknown) => {
          if (e instanceof ErroApi && e.codigo === 'simulado_encerrado') void tempoAcabou();
        });
    };
    enviar();
    const t = window.setInterval(enviar, 30_000);
    document.addEventListener('visibilitychange', enviar);
    return () => {
      window.clearInterval(t);
      document.removeEventListener('visibilitychange', enviar);
    };
  }, [treino, sim.id, tempoAcabou]);

  async function fechar(rota: 'simuladoEntregar' | 'simuladoDescartar') {
    const marcar = rota === 'simuladoEntregar' ? setEntregando : setDescartando;
    marcar(true);
    try {
      const r = await chamar(rota, { params: { id: sim.id } });
      qc.setQueryData(CHAVES.simulado(sim.id), r);
    } catch (e) {
      if (e instanceof ErroApi && e.codigo === 'simulado_encerrado') {
        await qc.invalidateQueries({ queryKey: CHAVES.simulado(sim.id) });
      } else toast(mensagemDeErro(e), 'erro');
    } finally {
      marcar(false);
      setConfirmar(false);
      setConfirmarDescarte(false);
      atualizarListas();
    }
  }

  const item = sim.questoes[atual]!;
  const resp = respostas[item.questao.id] ?? { letra: null, revisarDepois: false };
  const correcao = correcoes[item.questao.id] ?? null;
  const emBranco = sim.questoes.filter((x) => !respostas[x.questao.id]?.letra).length;

  function enviar(corpo: CorpoDe<'simuladoResposta'>) {
    const envio = fila.current.then(() =>
      chamar('simuladoResposta', { params: { id: sim.id }, corpo }),
    );
    fila.current = envio.catch(() => undefined);
    return envio;
  }

  async function tratarFalha(e: unknown) {
    if (e instanceof ErroApi && e.codigo === 'simulado_encerrado') return void tempoAcabou();
    toast(mensagemDeErro(e), 'erro');
    // Já verificada (outro aparelho ou resposta perdida na rede): vale o que está no servidor.
    if (e instanceof ErroApi && e.codigo === 'conflito') {
      const r = await chamar('simuladoObter', { params: { id: sim.id } }).catch(() => null);
      if (r?.estado !== 'andamento') return;
      setRespostas(r.respostas);
      setCorrecoes(r.correcoes ?? {});
    }
  }

  async function verificar() {
    if (!resp.letra || correcao || verificando) return;
    const questaoId = item.questao.id;
    const { letra, revisarDepois } = resp;
    setVerificando(true);
    try {
      const r = await enviar({ questaoId, letra, revisarDepois, verificar: true });
      if (!r.correcao) return;
      const c = r.correcao;
      setRespostas((x) => ({ ...x, [questaoId]: { letra, revisarDepois, verificada: true } }));
      setCorrecoes((x) => ({ ...x, [questaoId]: c }));
      void qc.invalidateQueries({ queryKey: CHAVES.revisao });
    } catch (e) {
      await tratarFalha(e);
    } finally {
      setVerificando(false);
    }
  }

  async function salvar(novo: RespostaSimulado) {
    if (verificando) return;
    const anterior = respostas[item.questao.id];
    setRespostas((r) => ({ ...r, [item.questao.id]: novo }));
    try {
      await enviar({
        questaoId: item.questao.id,
        letra: novo.letra,
        revisarDepois: novo.revisarDepois,
      });
    } catch (e) {
      setRespostas((r) => {
        const c = { ...r };
        if (anterior) c[item.questao.id] = anterior;
        else delete c[item.questao.id];
        return c;
      });
      await tratarFalha(e);
    }
  }

  const certas = Object.values(correcoes).filter((c) => c.acertou).length;
  const erradas = Object.keys(correcoes).length - certas;
  const poucoTempo = restante < 10 * 60_000;
  const minimo = minimoRespondidas(sim.questoes.length);
  const respondidas = sim.questoes.length - emBranco;

  return (
    <Pagina comRodapeFixo className={s.pagina}>
      <header className={s.topo}>
        <button
          type="button"
          className={s.voltar}
          aria-label={
            treino ? 'Sair do treino (o tempo pausa)' : 'Sair do simulado (o tempo continua)'
          }
          onClick={() => navegar('/simulado')}
        >
          <IconeTraco nome="voltar" tamanho={26} espessura={2.6} />
        </button>
        <p
          className={[s.relogio, poucoTempo ? s.relogioAlerta : ''].join(' ')}
          role="timer"
          aria-label="Tempo restante"
        >
          <IconeTraco nome="relogio" tamanho={20} />
          {formatarCronometro(restante)}
        </p>
        <button
          type="button"
          className={s.gradeBotao}
          aria-expanded={gradeAberta}
          onClick={() => setGradeAberta((v) => !v)}
        >
          {atual + 1}/{sim.questoes.length}
        </button>
      </header>

      {gradeAberta ? (
        <nav className={s.grade} aria-label="Ir para a questão">
          <ol>
            {sim.questoes.map((x, i) => {
              const r = respostas[x.questao.id];
              const c = correcoes[x.questao.id];
              return (
                <li key={x.questao.id}>
                  <button
                    type="button"
                    className={[
                      s.num,
                      c ? (c.acertou ? s.numCerta : s.numErrada) : r?.letra ? s.numRespondida : '',
                      r?.revisarDepois ? s.numRevisar : '',
                      i === atual ? s.numAtual : '',
                    ].join(' ')}
                    aria-label={`Questão ${x.numero}${c ? (c.acertou ? ', certa' : ', errada') : r?.letra ? ', respondida' : ', em branco'}${r?.revisarDepois ? ', para revisar depois' : ''}`}
                    aria-current={i === atual ? 'true' : undefined}
                    onClick={() => {
                      setAtual(i);
                      setGradeAberta(false);
                    }}
                  >
                    {x.numero}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className={s.legenda}>
            <span>
              <span className={[s.mini, s.numCerta].join(' ')} /> certa ({certas})
            </span>
            <span>
              <span className={[s.mini, s.numErrada].join(' ')} /> errada ({erradas})
            </span>
            <span>
              <span className={[s.mini, s.numRespondida].join(' ')} /> sem verificar
            </span>
            <span>
              <span className={[s.mini, s.numRevisar].join(' ')} /> revisar depois
            </span>
            <span>
              <span className={s.mini} /> em branco
            </span>
          </p>
        </nav>
      ) : null}

      <div className={s.cab}>
        <Chip variante="roxo">
          {item.numero}. {NOME_CURTO_DISCIPLINA[item.bloco]}
        </Chip>
        <span className={s.origem}>{item.questao.chipOrigem}</span>
      </div>
      {item.questao.chance ? <BarraChance chance={item.questao.chance} /> : null}
      {item.questao.textoApoio ? (
        <div className={s.apoio} tabIndex={0} role="region" aria-label="Texto de apoio">
          <Markdown texto={item.questao.textoApoio} />
        </div>
      ) : null}
      <Markdown className={s.enunciado} texto={item.questao.enunciado} />

      <GrupoAlternativas
        alternativas={item.questao.alternativas}
        selecionada={resp.letra}
        correcao={
          correcao && resp.letra
            ? { gabarito: correcao.anulada ? resp.letra : correcao.gabarito, marcada: resp.letra }
            : null
        }
        onConfirmar={() => void verificar()}
        onSelecionar={(l: Letra) => void salvar({ ...resp, letra: l })}
        atalhosGlobais={!confirmar}
        rotulo={`Alternativas da questão ${item.numero}`}
      />

      {correcao ? (
        <p className={[s.veredito, correcao.acertou ? s.certa : s.errada].join(' ')} role="status">
          <IconeTraco nome={correcao.acertou ? 'check' : 'x'} tamanho={18} espessura={3.2} />
          {correcao.anulada
            ? 'Questão anulada: conta como acerto.'
            : correcao.acertou
              ? 'Você acertou!'
              : `Você errou. A correta é a ${correcao.gabarito}.`}
        </p>
      ) : (
        <div className={s.verificar}>
          <Botao3D
            compacto
            disabled={!resp.letra}
            carregando={verificando}
            onClick={() => void verificar()}
          >
            VERIFICAR RESPOSTA
          </Botao3D>
          <p className={s.verificarNota}>Depois de verificar, a resposta não muda mais.</p>
        </div>
      )}

      {correcao ? (
        anotando === item.questao.id ? (
          <div className={s.anotacao}>
            <EditorAnotacao
              key={item.questao.id}
              questaoId={item.questao.id}
              onMudou={() => void qc.invalidateQueries({ queryKey: CHAVES.anotacoes })}
            />
          </div>
        ) : (
          <button
            type="button"
            className={[s.marcar, s.anotar].join(' ')}
            onClick={() => setAnotando(item.questao.id)}
          >
            <IconeTraco nome="lapis" tamanho={18} /> Anotar
          </button>
        )
      ) : null}

      <button
        type="button"
        className={[s.marcar, resp.revisarDepois ? s.marcado : ''].join(' ')}
        aria-pressed={resp.revisarDepois}
        onClick={() => void salvar({ ...resp, revisarDepois: !resp.revisarDepois })}
      >
        <IconeTraco nome="marcador" tamanho={18} />{' '}
        {resp.revisarDepois ? 'Marcada para revisar' : 'Marcar para revisar depois'}
      </button>
      <button type="button" className={s.descartar} onClick={() => setConfirmarDescarte(true)}>
        Descartar simulado
      </button>

      <div className={s.rodape}>
        <div className={s.navegacao}>
          <Botao3D
            variante="secundario"
            compacto
            disabled={atual === 0}
            onClick={() => setAtual((a) => a - 1)}
          >
            ANTERIOR
          </Botao3D>
          <Botao3D
            variante="secundario"
            compacto
            disabled={atual === sim.questoes.length - 1}
            onClick={() => setAtual((a) => a + 1)}
          >
            PRÓXIMA
          </Botao3D>
        </div>
        <Botao3D variante="roxo" onClick={() => setConfirmar(true)}>
          ENTREGAR PROVA
        </Botao3D>
      </div>

      <Confirmacao
        aberto={confirmar}
        titulo="Entregar a prova?"
        texto={
          (emBranco > 0
            ? `Você deixou ${emBranco} ${emBranco === 1 ? 'questão' : 'questões'} em branco. Depois de entregar não dá para mudar.`
            : 'Todas as questões estão respondidas. Depois de entregar não dá para mudar.') +
          (respondidas < minimo
            ? ` Com menos de ${minimo} respondidas, o simulado não vale XP nem ofensiva.`
            : '')
        }
        textoConfirmar="ENTREGAR"
        textoCancelar="VOLTAR PARA A PROVA"
        varianteConfirmar="roxo"
        confirmarPrincipal
        carregando={entregando}
        onConfirmar={() => void fechar('simuladoEntregar')}
        onCancelar={() => setConfirmar(false)}
      />
      <Confirmacao
        aberto={confirmarDescarte}
        titulo="Descartar o simulado?"
        texto="Ele fecha sem nota e sem XP, e as respostas marcadas são perdidas. Os erros que você verificou continuam na sua revisão."
        textoConfirmar="DESCARTAR"
        textoCancelar="VOLTAR PARA A PROVA"
        carregando={descartando}
        onConfirmar={() => void fechar('simuladoDescartar')}
        onCancelar={() => setConfirmarDescarte(false)}
      />
    </Pagina>
  );
}

/* ================================================================= resultado */

function formatarPontos(p: number): string {
  return p.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

/** D65: refaz com as mesmas questões e o tempo zerado; a nota conta, mas não dá XP nem gemas. */
function BotaoRefazer({ r }: { r: SimuladoResultado }) {
  const navegar = useNavigate();
  const qc = useQueryClient();
  const refazer = useMutation({
    mutationFn: () => chamar('simuladoRefazer', { params: { id: r.id }, corpo: { modo: r.modo } }),
    onSuccess: (sim) => {
      qc.setQueryData(CHAVES.simulado(sim.id), sim);
      void qc.invalidateQueries({ queryKey: CHAVES.simulados });
      navegar(`/simulado/${sim.id}`);
    },
  });
  return (
    <>
      {refazer.isError ? (
        <p className={s.resInfo} role="alert">
          {mensagemDeErro(refazer.error)}
        </p>
      ) : null}
      <Botao3D variante="roxo" carregando={refazer.isPending} onClick={() => refazer.mutate()}>
        REFAZER ESTE SIMULADO
      </Botao3D>
      <p className={s.resInfo}>Mesmas questões, tempo zerado. A nota conta, mas não dá XP nem gemas.</p>
    </>
  );
}

function Encerrado({ r }: { r: SimuladoResultado }) {
  const navegar = useNavigate();
  const texto =
    r.situacao === 'descartado'
      ? `Você descartou este simulado com ${r.respondidas} de ${r.totalQuestoes} questões respondidas.`
      : `O tempo acabou com ${r.respondidas} de ${r.totalQuestoes} questões respondidas. Para ter nota, é preciso responder pelo menos ${minimoRespondidas(r.totalQuestoes)}.`;
  return (
    <Pagina>
      <CabecalhoVoltar para="/simulado" titulo="Simulado" />
      <section className={s.res}>
        <Capi pose="incentivando" tamanho={150} carregamento="eager" />
        <Chip grande>{r.selo}</Chip>
        <p className={s.resInfo}>{texto}</p>
        <p className={s.resInfo}>
          Ele fica sem nota e sem XP. O gabarito das questões que você não verificou não foi
          mostrado: elas podem cair num próximo simulado.
        </p>
      </section>
      <BotaoRefazer r={r} />
      <Botao3D variante="secundario" onClick={() => navegar('/simulado')}>
        FAZER OUTRO SIMULADO
      </Botao3D>
    </Pagina>
  );
}

function Resultado({ r }: { r: SimuladoResultado }) {
  if (r.situacao !== 'corrigido') return <Encerrado r={r} />;
  return <Corrigido r={r} />;
}

function Corrigido({ r }: { r: SimuladoResultado }) {
  const navegar = useNavigate();
  const [soErradas, setSoErradas] = useState(false);
  const lista = soErradas ? r.questoes.filter((q) => !q.acertou) : r.questoes;
  return (
    <Pagina>
      <CabecalhoVoltar para="/simulado" titulo="Resultado do simulado" />
      <section className={s.res}>
        <Capi
          pose={r.aprovado ? 'celebrando' : 'incentivando'}
          tamanho={170}
          pular={r.aprovado}
          carregamento="eager"
        />
        <p className={s.resPontos}>
          {formatarPontos(r.pontos)} <span>de {formatarPontos(r.pontosMaximos)} pontos</span>
        </p>
        <p className={s.resPct}>{Math.round(r.percentual)}%</p>
        <Chip variante={r.aprovado ? 'acerto' : 'erro'} grande>
          {r.selo}
        </Chip>
        <p className={s.resInfo}>
          {r.acertos} de {r.totalQuestoes} acertos · tempo {formatarCronometro(r.tempoGastoMs)}
          {r.xpGanho > 0 ? ` · +${r.xpGanho} XP` : ''}
        </p>
        {r.entregaAutomatica ? (
          <p className={s.resInfo}>Entregue automaticamente quando o tempo acabou.</p>
        ) : null}
        {r.refeito ? (
          <p className={s.resInfo}>Simulado refeito: a nota conta, mas não vale XP nem gemas.</p>
        ) : !r.recompensa ? (
          <p className={s.resInfo}>
            Menos da metade respondida: este simulado não valeu XP nem ofensiva.
          </p>
        ) : null}
      </section>

      <h2 className={s.subtitulo}>Desempenho por bloco</h2>
      <ul className={s.blocos}>
        {r.porBloco.map((b) => (
          <li key={b.bloco} className={s.bloco}>
            <div className={s.blocoLinha}>
              <span className={s.blocoNome}>{b.nome}</span>
              <span className={s.blocoValor}>
                {b.acertos}/{b.questoes} · {formatarPontos(b.pontos)} pts
              </span>
            </div>
            <BarraProgresso
              valor={b.questoes ? b.acertos / b.questoes : 0}
              rotulo={`Acertos em ${b.nome}`}
              cor="roxo"
              fina
            />
          </li>
        ))}
      </ul>

      <div className={s.filtro}>
        <h2 className={s.subtitulo}>Questões</h2>
        <div role="group" aria-label="Filtro" className={s.filtroBotoes}>
          <button type="button" aria-pressed={!soErradas} onClick={() => setSoErradas(false)}>
            Todas
          </button>
          <button type="button" aria-pressed={soErradas} onClick={() => setSoErradas(true)}>
            Erradas ({r.questoes.filter((q) => !q.acertou).length})
          </button>
        </div>
      </div>
      {r.acertos < r.totalQuestoes && (
        <p className={s.nota}>
          <Imagem nome="icone-revisao" tamanho={22} /> Os erros entraram na sua fila de revisão.
        </p>
      )}
      <ol className={s.questoes}>
        {lista.map((q) => (
          <li key={q.questao.id}>
            <details className={[s.questao, q.acertou ? s.qOk : s.qErro].join(' ')}>
              <summary>
                <span className={s.qNum}>{q.numero}</span>
                <span className={s.qResumo}>
                  {q.anulada
                    ? 'Anulada (conta como acerto)'
                    : q.acertou
                      ? 'Acertou'
                      : q.resposta
                        ? `Marcou ${q.resposta} · correta ${q.gabarito}`
                        : `Em branco · correta ${q.gabarito}`}
                </span>
                <IconeTraco nome="chevronBaixo" tamanho={20} />
              </summary>
              <div className={s.qCorpo}>
                <p className={s.qOrigem}>{q.questao.chipOrigem}</p>
                <p className={s.qEnunciado}>{q.questao.enunciado}</p>
                <ul className={s.qAlts}>
                  {q.questao.alternativas.map((a) => (
                    <li
                      key={a.letra}
                      className={
                        a.letra === q.gabarito
                          ? s.altCerta
                          : a.letra === q.resposta
                            ? s.altErrada
                            : ''
                      }
                    >
                      <strong>{a.letra})</strong> {a.texto}
                      {a.letra === q.gabarito ? ' ✓' : a.letra === q.resposta ? ' ✕' : ''}
                    </li>
                  ))}
                </ul>
                <p className={s.qExplicacao}>{q.explicacao}</p>
                {q.dicaBolso ? <p className={s.qDica}>Dica de bolso: {q.dicaBolso}</p> : null}
                {q.questao.chance ? (
                  <div className={s.qChance}>
                    <BarraChance chance={q.questao.chance} />
                    <p>
                      {fraseChance(q.questao.chance)} {NOTA_CHANCE}
                    </p>
                  </div>
                ) : null}
              </div>
            </details>
          </li>
        ))}
      </ol>
      <BotaoRefazer r={r} />
      <Botao3D variante="secundario" onClick={() => navegar('/simulado')}>
        VOLTAR AOS SIMULADOS
      </Botao3D>
    </Pagina>
  );
}
