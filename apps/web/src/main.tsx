import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles/global.css';
import { guardarOrigemAnuncio } from './app/origemAnuncio';

// Link com cupom (?cupom=) aberto sem login: guarda para o pagamento aplicar depois do cadastro.
try {
  const cupom = new URLSearchParams(window.location.search).get('cupom');
  if (cupom) localStorage.setItem('fuse-cupom', cupom);
  guardarOrigemAnuncio(window.location.search);
} catch {
  /* sem armazenamento: o cupom só vale no próprio link */
}

// O service worker é registrado por /registerSW.js (vite-plugin-pwa, injectRegister: 'script'),
// sem script inline, para respeitar a CSP 'self'.
createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
