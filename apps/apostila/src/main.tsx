import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { guardarOrigemAnuncio } from './app/origemAnuncio';
import { aplicarMarca } from './marca/marca';
import '@fontsource-variable/figtree';
import '@fontsource-variable/bricolage-grotesque';
import './styles/global.css';

aplicarMarca();
try {
  guardarOrigemAnuncio(window.location.search);
} catch {
  /* sem armazenamento: o cadastro só não leva a origem do anúncio */
}
createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
