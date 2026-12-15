import { useQuery } from '@tanstack/react-query';
import { chamar } from '../api/cliente';

/** A conta da sessão (ou erro 401 = visitante). Nunca redireciona. */
export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: () => chamar('apostilaMe', { semRedirecionar: true }),
  });
}

export const formatarPreco = (centavos: number) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
