import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import type { ApostilaMateriaResposta, ApostilaResponderResposta } from '@fuse/shared/api';
import { chamar, mensagemDeErro } from '../api/cliente';

type Questao = ApostilaMateriaResposta['questoes'][number];
type Aula = NonNullable<ApostilaMateriaResposta['introducao']>;
type Passo = { tipo: 'aula'; aula: Aula; questao: number } | { tipo: 'questao'; questao: number };

/** `**negrito**` simples, sem HTML solto. */
function Texto({ t }: { t: string }) {
  return (
    <>
      {t
        .split('**')
        .map((parte, i) =>
          i % 2 ? <strong key={i}>{parte}</strong> : <Fragment key={i}>{parte}</Fragment>,
        )}
    </>
  );
}

/** O topo colorido da matéria. */
export function Faixa(p: { titulo: string; disciplina: string; questoes: number }) {
  return (
    <header className="faixa-materia">
      <p className="faixa-chip">{p.disciplina}</p>
      <h1>{p.titulo}</h1>
      <p className="faixa-sub">
        {p.questoes} {p.questoes === 1 ? 'questão' : 'questões'}. Primeiro a explicação do tema,
        depois a questão.
      </p>
    </header>
  );
}

function CartaoAula({
  aula,
  botao,
  aoSeguir,
}: {
  aula: Aula;
  botao: string;
  aoSeguir: () => void;
}) {
  return (
    <article className="cartao aula">
      <p className="rotulo-passo">
        <span aria-hidden="true">📖</span> Aprenda
      </p>
      <h2>{aula.titulo}</h2>
      <p>
        <Texto t={aula.texto} />
      </p>
      {aula.exemplos.length > 0 && (
        <ul className="exemplos">
          {aula.exemplos.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}
      {aula.macete && (
        <p className="caixa macete">
          <strong>Macete:</strong> {aula.macete}
        </p>
      )}
      {aula.atencao && (
        <p className="caixa atencao">
          <strong>Atenção:</strong> {aula.atencao}
        </p>
      )}
      <button type="button" className="botao bloco" onClick={aoSeguir}>
        {botao}
      </button>
    </article>
  );
}

function CartaoQuestao({
  q,
  numero,
  ultima,
  aoResponder,
  aoSeguir,
}: {
  q: Questao;
  numero: number;
  ultima: boolean;
  aoResponder: (acertou: boolean) => void;
  aoSeguir: () => void;
}) {
  const [escolhida, setEscolhida] = useState<string | null>(null);
  const m = useMutation<ApostilaResponderResposta, Error, 'A' | 'B' | 'C' | 'D' | 'E'>({
    mutationFn: (letra) => chamar('apostilaResponder', { corpo: { questaoId: q.id, letra } }),
    onSuccess: (r) => aoResponder(r.acertou),
  });
  const r = m.data;
  const nome = `questao-${q.id}`;
  return (
    <div className="cartao questao">
      <fieldset aria-describedby={`${nome}-resultado`}>
        <legend>
          <span className="rotulo-passo laranja">
            <span aria-hidden="true">✍️</span> Questão {numero}
          </span>
          {q.ano ? <span className="chip-ano">Prova de {q.ano}</span> : null}
        </legend>
        {q.textoApoio && <blockquote>{q.textoApoio}</blockquote>}
        <p className="enunciado">{q.enunciado}</p>
        {!r && q.marcacao && (
          <p className={`marcacao ${q.marcacao}`}>
            Na última vez você {q.marcacao === 'acertou' ? 'acertou' : 'errou'} esta questão.
          </p>
        )}
        <div className="alternativas">
          {q.alternativas.map((a) => {
            const certa = r?.gabarito === a.letra;
            const errada = r && !r.acertou && escolhida === a.letra;
            return (
              <button
                key={a.letra}
                type="button"
                className={`alt${certa ? ' certa' : ''}${errada ? ' errada' : ''}`}
                disabled={m.isPending || !!r}
                aria-pressed={escolhida === a.letra}
                onClick={() => {
                  setEscolhida(a.letra);
                  m.mutate(a.letra);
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
            );
          })}
        </div>
        <div id={`${nome}-resultado`} role="status" aria-live="polite">
          {m.isError && (
            <p className="erro" role="alert">
              {mensagemDeErro(m.error)}
            </p>
          )}
          {r && (
            <div className={`feedback ${r.acertou ? 'ok' : 'ruim'}`}>
              {r.acertou && (
                <img
                  src="/mascote-oi.webp"
                  alt=""
                  width={84}
                  height={110}
                  className="feedback-mascote"
                />
              )}
              <div>
                <p className="feedback-titulo">
                  <strong>{r.acertou ? 'Você acertou!' : 'Você errou.'}</strong> Gabarito:
                  alternativa {r.gabarito}.
                </p>
                <p>{r.explicacao}</p>
              </div>
            </div>
          )}
        </div>
      </fieldset>
      {r && !ultima && (
        <button type="button" className="botao bloco" onClick={aoSeguir}>
          Continuar →
        </button>
      )}
    </div>
  );
}

/**
 * Ensina e pergunta, como uma lição: a dica do tema, depois a aula e a questão, uma por vez.
 * Os passos ficam montados e escondidos, para guardar as respostas. Volta para a 1ª questão não respondida.
 */
export function Licao({ dados }: { dados: ApostilaMateriaResposta }) {
  const { introducao, questoes } = dados;
  const passos: Passo[] = [];
  if (introducao) passos.push({ tipo: 'aula', aula: introducao, questao: 0 });
  questoes.forEach((q, i) => {
    if (q.aula) passos.push({ tipo: 'aula', aula: q.aula, questao: i });
    passos.push({ tipo: 'questao', questao: i });
  });
  const inicioDa = (i: number) =>
    passos.findIndex((p) => p.questao === i && (p.tipo === 'questao' || p.aula !== introducao));
  const pendente = questoes.findIndex((q) => !q.marcacao);
  const [passo, setPasso] = useState(() => (pendente > 0 ? inicioDa(pendente) : 0));
  const [resultados, setResultados] = useState<Record<string, boolean>>({});
  // A situação de cada questão: a resposta de agora ou, se não respondeu agora, a última marcação.
  const situacao = questoes.map((q) =>
    q.id in resultados ? resultados[q.id] : q.marcacao ? q.marcacao === 'acertou' : undefined,
  );
  const acertos = situacao.filter((r) => r === true).length;
  const terminou = Object.keys(resultados).length > 0 && situacao.every((r) => r !== undefined);
  const ir = (i: number) => {
    setPasso(i);
    document.getElementById('licao')?.scrollIntoView?.({ block: 'start' });
  };
  const atual = passos[passo]?.questao ?? 0;
  if (!questoes.length) return <p className="nota">Esta matéria ainda não tem questões.</p>;
  return (
    <section aria-label="Lição" id="licao" className="licao">
      <div className="progresso-quiz">
        <p className="progresso-texto">
          <span>
            Questão {atual + 1} de {questoes.length}
          </span>
          <span>
            {acertos} {acertos === 1 ? 'acerto' : 'acertos'}
          </span>
        </p>
        <progress
          max={passos.length}
          value={passo + 1}
          aria-label={`Passo ${passo + 1} de ${passos.length}`}
        />
        <nav aria-label="Ir para a questão" className="bolinhas">
          {questoes.map((q, i) => {
            const r = situacao[i];
            const estado = r === undefined ? '' : r ? ' ok' : ' ruim';
            const rotulo = r === undefined ? '' : r ? ', acertou' : ', errou';
            return (
              <button
                key={q.id}
                type="button"
                className={`bolinha${estado}${i === atual ? ' atual' : ''}`}
                aria-current={i === atual ? 'step' : undefined}
                aria-label={`Questão ${i + 1}${rotulo}`}
                onClick={() => ir(inicioDa(i))}
              >
                {i + 1}
              </button>
            );
          })}
        </nav>
      </div>
      {passos.map((p, i) => (
        <div key={i} hidden={i !== passo}>
          {p.tipo === 'aula' ? (
            <CartaoAula
              aula={p.aula}
              botao={p.aula === introducao ? 'Começar →' : 'Entendi, ver a questão →'}
              aoSeguir={() => ir(i + 1)}
            />
          ) : (
            <CartaoQuestao
              q={questoes[p.questao]!}
              numero={p.questao + 1}
              ultima={i === passos.length - 1}
              aoResponder={(ok) => setResultados((v) => ({ ...v, [questoes[p.questao]!.id]: ok }))}
              aoSeguir={() => ir(i + 1)}
            />
          )}
        </div>
      ))}
      {terminou && (
        <div className="placar" role="status">
          <img src="/mascote-tablet.webp" alt="" width={120} height={175} />
          <div>
            <p className="placar-numero">
              {acertos} de {questoes.length}
            </p>
            <p>
              {acertos === questoes.length
                ? 'Gabaritou! Siga para a próxima matéria.'
                : 'Matéria concluída. Volte nas questões que você errou e releia a explicação.'}
            </p>
            <Link to="/materias" className="botao">
              Escolher outra matéria
            </Link>
            <p className="nota">
              Quer treinar como no dia da prova?{' '}
              <Link to="/simulados">Faça um simulado completo do seu cargo</Link>.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
