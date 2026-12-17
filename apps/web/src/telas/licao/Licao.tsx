import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { LINHA_REVISAO_AMANHA, TEXTO_SAIR_LICAO, type Letra } from '@fuse/shared';
import { ErroApi, mensagemDeErro } from '../../api/cliente';
import { CHAVES, useMe } from '../../api/consultas';
import { baixarPacote } from '../../offline/pacote';
import type { IntensivoIniciarEntrada } from '@fuse/shared/api';
import {
  iniciarSessao,
  type FimSessao,
  type RespostaExibida,
  type Sessao,
} from '../../offline/motor';
import {
  AulaTema,
  BarraProgresso,
  Botao3D,
  Capi,
  Carregando,
  Confirmacao,
  ErroTela,
  FolhaFeedback,
  GrupoAlternativas,
  IconeCheio,
  IconeTraco,
  Imagem,
  Markdown,
  Modal,
  Pagina,
  useToast,
  VideoAula,
} from '../../ui';
import { TRAVA_CONTINUAR_MS } from '../../ui/FolhaFeedback';
import { EditorAnotacao } from '../anotacoes/EditorAnotacao';
import { ICONE_DISCIPLINA, NOME_CURTO_DISCIPLINA } from '../comum';
import { FimLicao } from './FimLicao';
import { TelaOfensiva } from './Ofensiva';
import { ReportarProblema } from './Reportar';
import { somAcerto, somErro } from './sons';
import s from './Licao.module.css';

type Fase = 'carregando' | 'erro' | 'dica' | 'questao' | 'fim' | 'ofensiva';

/**
 * 05–08 Lição (`/licao/:id`), Desafio e Revisão (`/revisar/praticar`).
 * Dica da lição → questões (seleção, ENTENDA O TEMA, VERIFICAR, folha de acerto/erro) → Fim →
 * Ofensiva. D28: "Entenda o tema" é grátis (mini-aula sem a resposta) e a correção é local.
 *
 * A chave pela URL remonta a tela a cada navegação: as rotas de lição e de revisão têm a mesma
 * árvore, e sem ela o React reaproveitava a instância parada no "fim" (REVISAR ERROS não abria).
 */
export default function Licao({
  revisao = false,
  modo,
}: {
  revisao?: boolean;
  /** D29: `reforco` é o treino inteligente (`/reforco/praticar`, com `?assunto=` opcional). */
  modo?: ModoLicao;
}) {
  const { pathname, search } = useLocation();
  return <TelaLicao key={pathname + search} modo={modo ?? (revisao ? 'revisao' : 'licao')} />;
}

type ModoLicao = 'licao' | 'revisao' | 'reforco' | 'intensivo';

const VOLTAR: Record<ModoLicao, string> = {
  licao: '/aprender',
  revisao: '/revisar',
  reforco: '/desempenho',
  intensivo: '/intensivao',
};

function TelaLicao({ modo }: { modo: ModoLicao }) {
  const voltar = VOLTAR[modo];
  const { id = '' } = useParams();
  const [busca] = useSearchParams();
  const navegar = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const me = useMe();

  const [fase, setFase] = useState<Fase>('carregando');
  const [erro, setErro] = useState<string | null>(null);
  /** O erro veio do "concluir": tentar de novo conclui a mesma sessão (não sorteia outra). */
  const [falhouAoConcluir, setFalhouAoConcluir] = useState(false);
  const [sessao, setSessao] = useState<Sessao | null>(null);
  const [indice, setIndice] = useState(0);
  const [selecionada, setSelecionada] = useState<Letra | null>(null);
  const [resposta, setResposta] = useState<RespostaExibida | null>(null);
  const [verificando, setVerificando] = useState(false);
  const [aulaAberta, setAulaAberta] = useState(false);
  const [videoAberto, setVideoAberto] = useState(false);
  const [sairAberto, setSairAberto] = useState(false);
  const [reportAberto, setReportAberto] = useState(false);
  const [fim, setFim] = useState<FimSessao | null>(null);
  const inicioQuestao = useRef(Date.now());
  const respondidaEm = useRef(0);
  const iniciado = useRef(false);

  const disciplina = busca.get('disciplina') ?? undefined;
  const origem = busca.get('origem') ?? undefined;
  const antecipar = busca.get('antecipar') === '1';
  const assunto = busca.get('assunto') ?? undefined;
  const maisCobradas = busca.get('mais-cobradas') === '1';
  const bloco = busca.get('bloco') ?? '';

  const comecar = useCallback(async () => {
    if (!me.data) return;
    setFase('carregando');
    setErro(null);
    try {
      const sx = await iniciarSessao(
        modo === 'revisao'
          ? { tipo: 'revisao', disciplina, sessaoOrigemId: origem, antecipar }
          : modo === 'reforco'
            ? maisCobradas
              ? { tipo: 'reforco', maisCobradas: true }
              : { tipo: 'reforco', assuntoId: assunto }
            : modo === 'intensivo'
              ? { tipo: 'intensivo', bloco: bloco as IntensivoIniciarEntrada['bloco'] }
              : { tipo: 'licao', licaoId: id },
        { usuarioId: me.data.id, nome: me.data.nome, vidas: me.data.vidas, gemas: me.data.gemas },
      );
      setSessao(sx);
      setIndice(0);
      setSelecionada(null);
      setResposta(null);
      setFase(sx.dica ? 'dica' : 'questao');
      inicioQuestao.current = Date.now();
    } catch (e) {
      // D51: a amostra grátis acabou; segue para garantir o preparatório.
      if (e instanceof ErroApi && e.codigo === 'amostra_esgotada') {
        navegar('/pagamento?amostra=1', { replace: true });
        return;
      }
      setErro(mensagemDeErro(e));
      setFase('erro');
    }
  }, [navegar, me.data, modo, disciplina, origem, antecipar, assunto, maisCobradas, bloco, id]);

  useEffect(() => {
    if (iniciado.current || !me.data) return;
    iniciado.current = true;
    void comecar();
  }, [me.data, comecar]);

  // Esc abre a confirmação de saída.
  useEffect(() => {
    function aoTeclar(e: KeyboardEvent) {
      if (
        e.key === 'Escape' &&
        (fase === 'questao' || fase === 'dica') &&
        !document.querySelector('[role="dialog"]')
      ) {
        e.preventDefault();
        setSairAberto(true);
      }
    }
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [fase]);

  const questao = sessao?.questoes[indice] ?? null;
  const total = sessao?.questoes.length ?? 0;
  const sons = me.data?.sons ?? true;

  async function verificar() {
    if (!sessao || !questao || !selecionada || resposta || verificando) return;
    setVerificando(true);
    try {
      const r = await sessao.responder(
        questao.id,
        selecionada,
        Math.min(3_600_000, Date.now() - inicioQuestao.current),
      );
      respondidaEm.current = Date.now();
      setResposta(r);
      if (r.acertou) somAcerto(sons);
      else somErro(sons);
      // Correção local: a API confirma em seguida e, se discordar, vale o resultado dela.
      r.confirmacao
        ?.then((srv) => {
          setResposta((atual) =>
            atual !== r
              ? atual
              : srv.acertou !== r.acertou || srv.gabarito !== r.gabarito
                ? srv
                : { ...r, xpGanho: srv.xpGanho, chance: srv.chance },
          );
        })
        .catch((e) => toast(mensagemDeErro(e), 'erro'));
    } catch (e) {
      if (e instanceof ErroApi && e.codigo === 'amostra_esgotada') {
        navegar('/pagamento?amostra=1', { replace: true });
        return;
      }
      toast(mensagemDeErro(e), 'erro');
    } finally {
      setVerificando(false);
    }
  }

  function atualizarDepoisDeConcluir() {
    return Promise.all([
      qc.invalidateQueries({ queryKey: CHAVES.me }),
      qc.invalidateQueries({ queryKey: CHAVES.trilha }),
      qc.invalidateQueries({ queryKey: CHAVES.revisao }),
      qc.invalidateQueries({ queryKey: CHAVES.estatisticas }),
      qc.invalidateQueries({ queryKey: CHAVES.desempenho }),
      qc.invalidateQueries({ queryKey: CHAVES.liga }),
    ]);
  }

  async function concluir() {
    if (!sessao) return;
    setFase('carregando');
    setFalhouAoConcluir(false);
    try {
      const f = await sessao.concluir();
      setFim(f);
      setFase('fim');
      void atualizarDepoisDeConcluir();
      if (!f.offline && me.data) void baixarPacote(me.data.id).catch(() => undefined);
    } catch (e) {
      // A resposta se perdeu, mas o servidor já tinha concluído: o progresso está salvo.
      if (e instanceof ErroApi && e.codigo === 'sessao_encerrada') {
        void atualizarDepoisDeConcluir();
        toast('Lição concluída. Seu progresso foi salvo.', 'sucesso');
        navegar(voltar, { replace: true });
        return;
      }
      setErro(mensagemDeErro(e));
      setFalhouAoConcluir(true);
      setFase('erro');
    }
  }

  function continuar() {
    // Toque duplo no VERIFICAR (mesmo lugar do botão da folha) não pula a correção.
    if (Date.now() - respondidaEm.current < TRAVA_CONTINUAR_MS) return;
    if (indice + 1 >= total) {
      void concluir();
      return;
    }
    setIndice((i) => i + 1);
    setSelecionada(null);
    setResposta(null);
    inicioQuestao.current = Date.now();
    window.scrollTo(0, 0);
  }

  function sairDaLicao() {
    setSairAberto(false);
    navegar(voltar, { replace: true });
  }

  /* ------------------------------------------------------------ fases */

  if (fase === 'carregando' || (!sessao && fase !== 'erro')) {
    return (
      <Pagina>
        <Carregando texto="Preparando suas questões…" />
      </Pagina>
    );
  }
  if (fase === 'erro') {
    return (
      <Pagina>
        <ErroTela
          mensagem={erro ?? 'Algo deu errado.'}
          onTentar={() => void (falhouAoConcluir ? concluir() : comecar())}
        />
        <Botao3D variante="secundario" onClick={() => navegar(voltar)}>
          Voltar
        </Botao3D>
      </Pagina>
    );
  }
  if (fase === 'fim' && fim) {
    return (
      <FimLicao
        fim={fim}
        tipo={sessao!.tipo}
        onContinuar={() => {
          if (!fim.offline && fim.ofensiva.mostrarTela) setFase('ofensiva');
          else navegar(voltar, { replace: true });
        }}
        onRevisarErros={
          !fim.offline && fim.erros.length > 0 && sessao!.modo === 'online'
            ? () => navegar(`/revisar/praticar?origem=${sessao!.id}`, { replace: true })
            : undefined
        }
      />
    );
  }
  if (fase === 'ofensiva' && fim && !fim.offline) {
    return (
      <TelaOfensiva
        ofensiva={fim.ofensiva}
        nome={me.data?.nome ?? ''}
        onContinuar={() =>
          navegar(modo === 'reforco' || modo === 'intensivo' ? voltar : '/aprender', {
            replace: true,
          })
        }
      />
    );
  }

  const sx = sessao!;
  const topo = (
    <header className={s.topo}>
      <button
        type="button"
        className={s.fechar}
        aria-label="Sair da lição"
        onClick={() => setSairAberto(true)}
      >
        <IconeTraco nome="fechar" tamanho={26} espessura={2.6} />
      </button>
      <div className={s.progresso}>
        <span className={s.progressoTexto}>
          {fase === 'dica' ? 'Dica da lição' : `Questão ${indice + 1} de ${total}`}
        </span>
        <BarraProgresso
          valor={fase === 'dica' ? 0 : (indice + (resposta ? 1 : 0)) / Math.max(1, total)}
          rotulo="Progresso da lição"
          fina
        />
      </div>
      <span className={s.espacoDireita} />
    </header>
  );

  const confirmacaoSair = (
    <Confirmacao
      aberto={sairAberto}
      titulo="Quer mesmo sair?"
      texto={TEXTO_SAIR_LICAO.replace('Quer mesmo sair? ', '')}
      textoCancelar="CONTINUAR ESTUDANDO"
      textoConfirmar="SAIR"
      onCancelar={() => setSairAberto(false)}
      onConfirmar={sairDaLicao}
      topo={<Capi pose="incentivando" tamanho={110} />}
    />
  );

  if (fase === 'dica' && sx.dica) {
    return (
      <Pagina comRodapeFixo className={s.pagina}>
        {topo}
        <section className={s.dicaLicao} aria-labelledby="dica-titulo">
          <Capi pose="explicando" tamanho={150} carregamento="eager" className={s.dicaCapi} />
          <p className={s.dicaRotulo}>
            <Imagem nome="icone-dica" tamanho={22} /> Dica da lição
          </p>
          <h1 id="dica-titulo" className={s.dicaTitulo}>
            {sx.dica.titulo}
          </h1>
          <p className={s.dicaTexto}>{sx.dica.texto}</p>
          {sx.dica.exemplo ? (
            <p className={s.dicaExemplo}>
              <strong>Exemplo: </strong>
              {sx.dica.exemplo}
            </p>
          ) : null}
        </section>
        <div className={s.rodape}>
          <Botao3D
            autoFocus
            onClick={() => {
              setFase('questao');
              inicioQuestao.current = Date.now();
            }}
          >
            ENTENDI, VAMOS LÁ
          </Botao3D>
        </div>
        {confirmacaoSair}
      </Pagina>
    );
  }

  if (!questao) return <Carregando />;
  const aula = questao.aula;
  // D41: o vídeo vem do servidor; o pacote offline antigo não traz o campo.
  const videoaula = sx.modo === 'online' ? (questao.videoaula ?? null) : null;

  return (
    <Pagina comRodapeFixo className={s.pagina}>
      {topo}
      {sx.modo === 'offline' ? (
        <p className={s.offline} role="status">
          <IconeTraco nome="wifiOff" tamanho={16} /> Modo offline: suas respostas serão enviadas
          quando a conexão voltar.
        </p>
      ) : null}

      <div className={s.cabQuestao}>
        <span className={s.discIcone}>
          <Imagem nome={ICONE_DISCIPLINA[questao.disciplina.slug]} tamanho={30} />
        </span>
        <div>
          <p className={s.discNome}>
            {NOME_CURTO_DISCIPLINA[questao.disciplina.slug].split(' ')[0]} · {questao.assunto.nome}
          </p>
          <p className={s.origem}>{questao.chipOrigem}</p>
        </div>
        {questao.revisao ? <span className={s.seloRevisao}>REVISÃO</span> : null}
      </div>

      <h1 className={s.tituloQuestao}>Selecione a alternativa correta</h1>

      {questao.textoApoio ? (
        <div className={s.apoio} tabIndex={0} role="region" aria-label="Texto de apoio">
          <Markdown texto={questao.textoApoio} />
        </div>
      ) : null}

      <div className={s.enunciado}>
        <Imagem
          nome="mascote-explicando"
          tamanho={84}
          className={s.enunciadoCapi}
          carregamento="eager"
        />
        <div className={s.balao} id="enunciado">
          <Markdown texto={questao.enunciado} />
        </div>
      </div>

      {videoaula ? (
        <button
          type="button"
          className={[s.entendaTema, s.videoaula].join(' ')}
          onClick={() => setVideoAberto(true)}
        >
          <span className={s.videoaulaPlay} aria-hidden="true">
            <IconeCheio nome="play" tamanho={18} />
          </span>
          <span className={s.entendaTextos}>
            <span className={s.videoaulaTitulo}>Assista à videoaula do tema</span>
            <span className={s.entendaSub}>Menos de 1 minuto, sem dar a resposta</span>
          </span>
          <IconeTraco nome="chevron" tamanho={20} />
        </button>
      ) : null}

      {aula && !resposta ? (
        <button type="button" className={s.entendaTema} onClick={() => setAulaAberta(true)}>
          <Imagem nome="icone-dica" tamanho={30} />
          <span className={s.entendaTextos}>
            <span className={s.entendaTitulo}>Não lembra do assunto? Entenda o tema</span>
            <span className={s.entendaSub}>Explicação rápida com exemplos, sem dar a resposta</span>
          </span>
          <IconeTraco nome="chevron" tamanho={20} />
        </button>
      ) : null}

      <GrupoAlternativas
        alternativas={questao.alternativas}
        selecionada={selecionada}
        correcao={resposta ? { gabarito: resposta.gabarito, marcada: selecionada! } : null}
        onSelecionar={(l) => !resposta && setSelecionada(l)}
        onConfirmar={resposta ? continuar : verificar}
        atalhosGlobais={!sairAberto && !reportAberto && !aulaAberta && !videoAberto}
        rotulo="Alternativas da questão"
      />

      {!resposta ? (
        <div className={s.rodape}>
          <Botao3D
            disabled={!selecionada}
            carregando={verificando}
            onClick={() => void verificar()}
            iconeDireita={<IconeTraco nome="seta" tamanho={20} />}
          >
            VERIFICAR
          </Botao3D>
        </div>
      ) : (
        <FolhaFeedback
          tipo={resposta.acertou ? 'acerto' : 'erro'}
          titulo={resposta.titulo}
          xp={resposta.acertou ? resposta.xpGanho : null}
          combo={resposta.acertou && resposta.comboVisivel ? resposta.combo : null}
          explicacao={resposta.explicacao}
          dicaBolso={resposta.acertou ? null : resposta.dicaBolso}
          chance={resposta.chance}
          aula={aula}
          anotacao={
            <EditorAnotacao
              key={questao.id}
              questaoId={questao.id}
              offline={sx.modo === 'offline'}
              antesDeSalvar={() => sx.confirmar(questao.id)}
              onMudou={() => void qc.invalidateQueries({ queryKey: CHAVES.anotacoes })}
            />
          }
          linhaRevisao={!resposta.acertou && resposta.voltaNaRevisao ? LINHA_REVISAO_AMANHA : null}
          textoBotao={resposta.acertou ? 'CONTINUAR' : 'ENTENDI'}
          onContinuar={continuar}
          aviso={
            sx.modo === 'offline' ? (
              <p className={s.avisoOffline}>O XP desta resposta entra quando a conexão voltar.</p>
            ) : null
          }
          rodape={
            sx.modo === 'online' ? (
              <button type="button" className={s.reportar} onClick={() => setReportAberto(true)}>
                <IconeTraco nome="bandeira" tamanho={16} /> Reportar problema
              </button>
            ) : null
          }
        />
      )}

      {aula ? (
        <Modal
          aberto={aulaAberta}
          titulo="Entenda o tema"
          onFechar={() => setAulaAberta(false)}
          formato="folha"
          rodape={
            <Botao3D data-autofoco onClick={() => setAulaAberta(false)}>
              VOLTAR PARA A QUESTÃO
            </Botao3D>
          }
        >
          <div className={s.aulaModal}>
            <AulaTema aula={aula} />
            <p className={s.aulaNota}>
              A dica ensina o assunto e não entrega a resposta. Depois de responder, ela fica na aba
              "Entenda o tema" da correção.
            </p>
          </div>
        </Modal>
      ) : null}
      {videoaula ? (
        <Modal
          aberto={videoAberto}
          titulo="Videoaula"
          onFechar={() => setVideoAberto(false)}
          formato="tela"
        >
          <VideoAula slug={videoaula} />
        </Modal>
      ) : null}
      <ReportarProblema
        aberto={reportAberto}
        questaoId={questao.id}
        onFechar={() => setReportAberto(false)}
      />
      {confirmacaoSair}
    </Pagina>
  );
}
