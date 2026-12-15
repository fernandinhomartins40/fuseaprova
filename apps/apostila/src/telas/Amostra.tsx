import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { chamar, mensagemDeErro } from '../api/cliente';
import { Quiz, Resumo } from './Quiz';

export function Amostra() {
  const q = useQuery({ queryKey: ['amostra'], queryFn: () => chamar('apostilaAmostra') });
  if (q.isPending) return <p role="status">Carregando…</p>;
  if (q.isError) return <p role="alert">{mensagemDeErro(q.error)}</p>;
  return (
    <>
      <h1>Matéria de amostra: {q.data.materia.nome}</h1>
      <p className="nota">
        Esta matéria é grátis, sem cadastro. <Link to="/cadastro">Crie sua conta</Link> para ver as matérias
        do seu cargo.
      </p>
      <Resumo aulas={q.data.resumo} />
      <Quiz questoes={q.data.questoes} rota="apostilaAmostraResponder" />
    </>
  );
}
