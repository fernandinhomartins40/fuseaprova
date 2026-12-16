import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { chamar, mensagemDeErro } from '../api/cliente';

function EscolherCargo({ atual }: { atual: string | null }) {
  const qc = useQueryClient();
  const cargos = useQuery({ queryKey: ['cargos'], queryFn: () => chamar('apostilaCargos') });
  const trocar = useMutation({
    mutationFn: (cargoId: string) => chamar('apostilaMeAtualizar', { corpo: { cargoId } }),
    onSuccess: () => qc.invalidateQueries(),
  });
  return (
    <div className="campo">
      <label htmlFor="cargo">Seu cargo</label>
      <select
        id="cargo"
        value={atual ?? ''}
        onChange={(e) => e.target.value && trocar.mutate(e.target.value)}
      >
        <option value="">Escolha o cargo…</option>
        {cargos.data?.cargos.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}
      </select>
      {atual && <p className="nota">Você pode trocar de cargo até 3 vezes por mês.</p>}
      {trocar.isError && (
        <p className="erro" role="alert">
          {mensagemDeErro(trocar.error)}
        </p>
      )}
    </div>
  );
}

export function Materias() {
  const q = useQuery({ queryKey: ['materias'], queryFn: () => chamar('apostilaMaterias') });
  if (q.isPending) return <p role="status">Carregando…</p>;
  if (q.isError) return <p role="alert">{mensagemDeErro(q.error)}</p>;
  // Agrupa por disciplina, na ordem em que chegam.
  const grupos = new Map<string, typeof q.data.materias>();
  for (const m of q.data.materias) {
    grupos.set(m.disciplina.nome, [...(grupos.get(m.disciplina.nome) ?? []), m]);
  }
  return (
    <section>
      <div className="boas-vindas">
        <div>
          <p className="boas-vindas-selo">{q.data.cargo ? q.data.cargo.nome : 'Matérias comuns'}</p>
          <h1>Suas matérias</h1>
          <p>
            {q.data.materias.length} matérias em {grupos.size}{' '}
            {grupos.size === 1 ? 'disciplina' : 'disciplinas'}. Escolha uma e bora estudar!
          </p>
          <EscolherCargo atual={q.data.cargo?.id ?? null} />
          {!q.data.cargo && (
            <p className="nota">Sem cargo escolhido, mostramos só as matérias comuns.</p>
          )}
        </div>
        <img
          src="/mascote-oi.webp"
          alt=""
          width={150}
          height={197}
          className="boas-vindas-mascote"
        />
      </div>
      <aside className="cartao chamada-simulados" aria-labelledby="chamada-simulados">
        <div>
          <h2 id="chamada-simulados">Simulados do seu cargo</h2>
          <p>
            Provas completas no formato da banca, com tempo, nota e gabarito comentado, e com
            questões além das que estão nas matérias.
          </p>
        </div>
        <Link to="/simulados" className="botao">
          Ver simulados
        </Link>
      </aside>
      {[...grupos].map(([disciplina, materias], g) => (
        <section key={disciplina} className={`disciplina cor-${g % 4}`} aria-label={disciplina}>
          <h2>
            <span className="disciplina-icone" aria-hidden="true">
              {disciplina.charAt(0)}
            </span>
            {disciplina}
            <span className="disciplina-conta">{materias.length}</span>
          </h2>
          <ul className="grade-materias">
            {materias.map((m, i) => (
              <li key={m.id} className="tile-materia">
                <span className="tile-num" aria-hidden="true">
                  {i + 1}
                </span>
                <Link to={`/materias/${m.id}`}>{m.nome}</Link>
                <span className="tile-seta" aria-hidden="true">
                  →
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
