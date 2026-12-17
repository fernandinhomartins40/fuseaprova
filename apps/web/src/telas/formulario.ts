import type { ZodError } from 'zod';
import type { ProximoPasso } from '@fuse/shared/api';
import { EH_APP } from '../nativo/plataforma';

/** Primeiro erro de cada campo de um ZodError (mesmo schema usado pela API). */
export function errosPorCampo(e: ZodError): Record<string, string> {
  const campos: Record<string, string> = {};
  for (const i of e.issues) {
    const k = String(i.path[0] ?? '_');
    if (!(k in campos)) campos[k] = i.message;
  }
  return campos;
}

/** Rota da PWA para o `proximo` devolvido por cadastro/login/redefinição. */
export function rotaDoProximo(p: ProximoPasso): string {
  // App nativo: equipe também vai para a trilha (a guarda decide); sem acesso, /acesso (D20).
  if (EH_APP)
    return p === 'pagamento' ? '/acesso' : p === 'onboarding' ? '/onboarding' : '/aprender';
  switch (p) {
    case 'pagamento': // D51: a amostra grátis abre a trilha (a guarda leva ao onboarding antes)
      return '/aprender';
    case 'onboarding':
      return '/onboarding';
    case 'conteudo':
      return '/super/conteudo';
    case 'dois_fatores':
      return '/super/2fa';
    default:
      return '/aprender';
  }
}

/** D77: `?voltar=` da vitrine (ex.: /pagamento?concurso=…), só caminho interno do site. */
export function voltarSeguro(params: URLSearchParams): string | null {
  const v = params.get('voltar');
  return v && v.startsWith('/') && !v.startsWith('//') && !v.includes('\\') ? v : null;
}
