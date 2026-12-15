import { useQuery } from '@tanstack/react-query';
import type { IntensivoHojeResposta } from '@fuse/shared/api';
import { chamar, ErroApi } from '../../api/cliente';
import { useConcurso, useMe } from '../../api/consultas';

export const CHAVE_INTENSIVO = ['intensivo', 'hoje'] as const;

/**
 * Intensivão do aluno. Quem tem acesso e está na janela do concurso lê GET /intensivo/hoje (404 = sem intensivão).
 * A amostra não chama a rota (402): só sabe se existe pelo campo `intensivo` do concurso.
 */
export function useIntensivo() {
  const me = useMe();
  const concurso = useConcurso();
  const acesso = me.data?.acesso === true;
  const hoje = useQuery({
    queryKey: CHAVE_INTENSIVO,
    queryFn: async ({ signal }): Promise<IntensivoHojeResposta | null> => {
      try {
        return await chamar('intensivoHoje', { signal, semRedirecionar: true });
      } catch (e) {
        if (e instanceof ErroApi && e.status === 404) return null;
        throw e;
      }
    },
    // Fora da janela (o concurso diz) nem chama a rota: quem paga não vê nada mudar até o intensivão abrir.
    enabled: acesso && concurso.data?.intensivo?.ativo === true,
    retry: false,
    staleTime: 0,
  });
  const doConcurso = concurso.data?.intensivo;
  const diasParaProva = concurso.data?.diasParaProva ?? doConcurso?.diasParaProva ?? null;
  const fase = acesso ? (hoje.data?.fase ?? 'fora') : doConcurso?.ativo ? doConcurso.fase : 'fora';
  return {
    amostra: !acesso && me.data != null,
    existe: fase !== 'fora',
    fase,
    diasParaProva,
    hoje,
    carregando: me.isPending || concurso.isPending || hoje.isLoading,
  };
}
