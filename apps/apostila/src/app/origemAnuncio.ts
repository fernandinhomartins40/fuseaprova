// D84: de qual anúncio a pessoa veio. O link do anúncio traz fbclid (Meta) e utm_campaign (id da campanha); o cadastro
// leva os dois para o servidor, que avisa a central de vendas do painel. Nada é enviado à Meta pelo navegador.
const CHAVE = 'apostila-origem';
const VALIDADE_MS = 28 * 86400000; // janela de atribuição da Meta

export interface OrigemAnuncio {
  fbc?: string;
  campanha?: string;
}

export function guardarOrigemAnuncio(busca: string, agora = Date.now()): void {
  const q = new URLSearchParams(busca);
  const fbclid = q.get('fbclid');
  const campanha = q.get('utm_campaign');
  if (!fbclid && !campanha) return;
  const atual = lerOrigemAnuncio(agora);
  const nova = {
    fbc: fbclid ? `fb.1.${agora}.${fbclid}`.slice(0, 300) : atual.fbc,
    campanha: campanha ? campanha.slice(0, 60) : atual.campanha,
    em: agora,
  };
  localStorage.setItem(CHAVE, JSON.stringify(nova));
}

export function lerOrigemAnuncio(agora = Date.now()): OrigemAnuncio {
  try {
    const o = JSON.parse(localStorage.getItem(CHAVE) ?? 'null') as
      | (OrigemAnuncio & { em?: number })
      | null;
    if (!o || !o.em || agora - o.em > VALIDADE_MS) return {};
    return { fbc: o.fbc || undefined, campanha: o.campanha || undefined };
  } catch {
    return {};
  }
}
