import { Fragment, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import type { ApostilaMateriaResposta, ApostilaResponderResposta } from '@fuse/shared/api';
import { chamar, mensagemDeErro } from '../api/cliente';

type Questao = ApostilaMateriaResposta['questoes'][number];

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

export function Resumo({ aulas }: { aulas: ApostilaMateriaResposta['resumo'] }) {
  return (
    <section aria-labelledby="resumo-titulo">
      <h2 id="resumo-titulo">Resumo</h2>
      {aulas.map((a, i) => (
        <article key={i} className="cartao">
          <h3>{a.titulo}</h3>
          <p>
            <Texto t={a.texto} />
          </p>
          {a.exemplos.length > 0 && (
            <ul>
              {a.exemplos.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}
          {a.macete && (
            <p>
              <strong>Macete:</strong> {a.macete}
            </p>
          )}
          {a.atencao && (
            <p>
              <strong>Atenção:</strong> {a.atencao}
            </p>
          )}
        </article>
      ))}
    </section>
  );
}

function ItemQuiz({
  q,
  numero,
  rota,
}: {
  q: Questao;
  numero: number;
  rota: 'apostilaResponder' | 'apostilaAmostraResponder';
}) {
  const [escolhida, setEscolhida] = useState<string | null>(null);
  const m = useMutation<ApostilaResponderResposta, Error, 'A' | 'B' | 'C' | 'D' | 'E'>({
    mutationFn: (letra) => chamar(rota, { corpo: { questaoId: q.id, letra } }),
  });
  const r = m.data;
  const nome = `questao-${q.id}`;
  return (
    <li className="cartao">
      <fieldset aria-describedby={`${nome}-resultado`}>
        <legend>
          <span className="numero">Questão {numero}</span>
          {q.ano ? ` (${q.ano})` : ''}
        </legend>
        {q.textoApoio && <blockquote>{q.textoApoio}</blockquote>}
        <p>{q.enunciado}</p>
        {!r && q.marcacao && (
          <p className="nota">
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
              <p>
                <strong>{r.acertou ? 'Você acertou!' : 'Você errou.'}</strong> Gabarito: alternativa{' '}
                {r.gabarito}.
              </p>
              <p>{r.explicacao}</p>
            </div>
          )}
        </div>
      </fieldset>
    </li>
  );
}

export function Quiz({
  questoes,
  rota,
}: {
  questoes: Questao[];
  rota: 'apostilaResponder' | 'apostilaAmostraResponder';
}) {
  return (
    <section aria-labelledby="quiz-titulo">
      <h2 id="quiz-titulo">Questões</h2>
      <ol className="lista-limpa">
        {questoes.map((q, i) => (
          <ItemQuiz key={q.id} q={q} numero={i + 1} rota={rota} />
        ))}
      </ol>
    </section>
  );
}
