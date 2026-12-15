import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { chamar, mensagemDeErro } from '../api/cliente';
import { Quiz, Resumo } from './Quiz';

export function Materia() {
  const { id = '' } = useParams();
  const q = useQuery({
    queryKey: ['materia', id],
    queryFn: () => chamar('apostilaMateria', { params: { id } }),
  });
  if (q.isPending) return <p role="status">Carregando…</p>;
  if (q.isError) return <p role="alert">{mensagemDeErro(q.error)}</p>;
  return (
    <>
      <p>
        <Link to="/materias">← Todas as matérias</Link>
      </p>
      <h1>{q.data.materia.nome}</h1>
      <p className="nota">{q.data.materia.disciplina.nome}</p>
      <Resumo aulas={q.data.resumo} />
      <Quiz questoes={q.data.questoes} rota="apostilaResponder" />
    </>
  );
}
