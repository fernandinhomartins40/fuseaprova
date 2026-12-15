import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { condicoesCliente, condicoesServidor } from '../../vitest.shared';

/** `vite --mode mock`: a API é simulada em memória (mock/servidor.ts). Nunca entra no build. */
function apiSimulada(): Plugin {
  return {
    name: 'apostila-api-simulada',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();
        const mod = (await server.ssrLoadModule('/mock/servidor.ts')) as {
          tratar: (req: unknown, res: unknown) => Promise<void>;
        };
        await mod.tratar(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const mock = mode === 'mock';
  return {
    resolve: { conditions: condicoesCliente },
    ssr: { resolve: { conditions: condicoesServidor, externalConditions: ['@fuse/source'] } },
    plugins: [react(), mock ? apiSimulada() : null],
    server: {
      port: 5174,
      proxy: mock
        ? undefined
        : { '/api': { target: process.env.API_URL ?? 'http://localhost:3000', changeOrigin: true } },
    },
    build: { outDir: 'dist', target: 'es2020', sourcemap: false },
  };
});
