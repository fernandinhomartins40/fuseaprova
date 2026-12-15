import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { versaoMenor } from './AtualizeApp';

const m = vi.hoisted(() => ({ instalada: '1.3.0', minima: '1.4.0', abrirLoja: vi.fn() }));
vi.mock('./nativo', () => ({ versaoDoApp: async () => m.instalada, abrirLoja: m.abrirLoja }));
vi.mock('../api/cliente', () => ({ chamar: async () => ({ minima: m.minima, atual: '1.5.0' }) }));

import AtualizeApp from './AtualizeApp';

describe('versaoMenor', () => {
  it('compara x.y.z', () => {
    expect(versaoMenor('1.3.9', '1.4.0')).toBe(true);
    expect(versaoMenor('1.10.0', '1.9.0')).toBe(false);
    expect(versaoMenor('1.4.0', '1.4.0')).toBe(false);
  });
});

describe('AtualizeApp', () => {
  beforeEach(() => m.abrirLoja.mockClear());
  it('versão menor que a mínima cobre a tela e abre a loja', async () => {
    render(<AtualizeApp />);
    const b = await screen.findByRole('button', { name: /atualizar agora/i });
    b.click();
    expect(m.abrirLoja).toHaveBeenCalled();
  });
  it('versão suficiente não mostra nada', async () => {
    m.instalada = '1.4.0';
    render(<AtualizeApp />);
    await new Promise((r) => setTimeout(r, 20));
    await waitFor(() => expect(screen.queryByText('Atualize o app')).toBeNull());
  });
});
