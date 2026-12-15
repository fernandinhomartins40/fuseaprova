import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { condicoesCliente } from '../../vitest.shared';

/** D68: o código compartilhado traz textos com o nome da outra empresa; nada disso sai no painel. */
function semMarcaFuse(): Plugin {
  return {
    name: 'painel-sem-marca-fuse',
    apply: 'build',
    renderChunk(codigo) {
      return { code: codigo.replace(/Fuse Aprova/g, 'Apostila Certa').replace(/@fuseaprova/g, '@apostilacerta'), map: null };
    },
  };
}

/** D70: o painel do dono da Apostila Certa, servido em apostilacerta.com/painel/. */
export default defineConfig({
  base: '/painel/',
  resolve: { conditions: condicoesCliente, dedupe: ['react', 'react-dom'] },
  plugins: [react(), semMarcaFuse()],
  server: {
    port: 5175,
    proxy: { '/api': { target: process.env.API_URL ?? 'http://localhost:3000', changeOrigin: true } },
  },
  build: { outDir: 'dist', target: 'es2020', sourcemap: false },
});
