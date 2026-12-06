/**
 * D51: botão de favoritos "Copiar comentários". Roda dentro do instagram.com, no navegador de quem
 * já está logado, e lê os comentários do post aberto pela mesma API que o site do Instagram usa.
 * Mostra tudo numa caixa no formato "usuario: texto", pronto para colar em /super/sorteio.
 * Sem chave, sem servidor: o Instagram não entrega comentários para fora da sessão do próprio usuário.
 */
export const SCRIPT_FAVORITO = `(async () => {
  const caixa = (t, final) => {
    let el = document.getElementById('fuse-sorteio');
    if (!el) {
      el = document.createElement('div');
      el.id = 'fuse-sorteio';
      el.style.cssText = 'position:fixed;inset:20px;z-index:2147483647;background:#fff;color:#2D2F36;padding:16px;border-radius:12px;box-shadow:0 8px 40px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:8px;font:15px sans-serif';
      document.body.appendChild(el);
    }
    el.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = t;
    el.appendChild(p);
    if (final !== undefined) {
      const area = document.createElement('textarea');
      area.value = final;
      area.style.cssText = 'flex:1;font:13px monospace';
      const b = document.createElement('button');
      b.textContent = 'Copiar e fechar';
      b.style.cssText = 'padding:12px;background:#D9480F;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer';
      b.onclick = async () => {
        area.select();
        try { await navigator.clipboard.writeText(final); } catch { document.execCommand('copy'); }
        el.remove();
      };
      el.append(area, b);
    }
  };
  const m = location.pathname.match(/\\/(?:p|reel|tv)\\/([\\w-]+)/);
  if (!location.hostname.endsWith('instagram.com') || !m) {
    alert('Abra o post do sorteio no instagram.com (logado) e clique no favorito de novo.');
    return;
  }
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let id = 0n;
  for (const c of m[1].slice(0, 11)) id = id * 64n + BigInt(A.indexOf(c));
  const linhas = [];
  let cursor = '';
  for (let pagina = 0; pagina < 200; pagina++) {
    caixa('Lendo os comentários do post... ' + linhas.length + ' até agora.');
    const r = await fetch('/api/v1/media/' + id + '/comments/?can_support_threading=true&permalink_enabled=false' + (cursor ? '&min_id=' + encodeURIComponent(cursor) : ''), {
      headers: { 'x-ig-app-id': '936619743392459' },
      credentials: 'include',
    });
    if (!r.ok) {
      caixa('O Instagram respondeu ' + r.status + '. Confira se você está logado e tente de novo daqui a alguns minutos.', linhas.join('\\n'));
      return;
    }
    const d = await r.json();
    for (const c of d.comments || []) {
      if (c.user && c.user.username && c.text) linhas.push(c.user.username + ': ' + c.text.replace(/\\s+/g, ' ').trim());
    }
    cursor = d.next_min_id || '';
    if (!cursor) break;
    await new Promise((ok) => setTimeout(ok, 800));
  }
  caixa(linhas.length + ' comentários lidos. Toque em "Copiar e fechar" e cole no painel do sorteio.', linhas.join('\\n'));
})();`;

export const LINK_FAVORITO = `javascript:${encodeURIComponent(SCRIPT_FAVORITO)}`;
