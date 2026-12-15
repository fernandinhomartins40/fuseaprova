import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { condicoesCliente } from '../../vitest.shared';

export default defineConfig({
  plugins: [react()],
  resolve: { conditions: condicoesCliente, dedupe: ['react', 'react-dom'] },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/setup-teste.ts'],
    testTimeout: 30000,
  },
});
