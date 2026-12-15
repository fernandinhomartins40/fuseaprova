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
  return (
    <section>
      <h1>Suas matérias</h1>
      <EscolherCargo atual={q.data.cargo?.id ?? null} />
      {!q.data.cargo && (
        <p className="nota">Sem cargo escolhido, mostramos só as matérias comuns.</p>
      )}
      <ul className="lista-limpa">
        {q.data.materias.map((m) => (
          <li key={m.id} className="cartao">
            <Link to={`/materias/${m.id}`}>{m.nome}</Link>
            <span className="nota"> · {m.disciplina.nome}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
