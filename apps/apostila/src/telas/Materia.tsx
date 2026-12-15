import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { chamar, mensagemDeErro } from '../api/cliente';
import { Faixa, Licao } from './Quiz';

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
      <p className="voltar">
        <Link to="/materias">← Todas as matérias</Link>
      </p>
      <Faixa
        titulo={q.data.materia.nome}
        disciplina={q.data.materia.disciplina.nome}
        questoes={q.data.questoes.length}
      />
      <Licao key={id} dados={q.data} />
    </>
  );
}
