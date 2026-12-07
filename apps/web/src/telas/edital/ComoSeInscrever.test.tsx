import { CARGOS_PALMITAL } from '@fuse/shared/palmital2026';
import { describe, expect, it } from 'vitest';
import { passosInscricao } from './ComoSeInscrever';

describe('passosInscricao', () => {
  it('cita o site da FAU, o cargo, o código, a taxa e o boleto sem Pix', () => {
    const cargo = CARGOS_PALMITAL[0]!;
    const texto = passosInscricao(cargo)
      .map((p) => `${p.titulo} ${p.texto}`)
      .join(' ');
    expect(texto).toContain('www.concursosfau.com.br');
    expect(texto).toContain(cargo.nome);
    expect(texto).toContain(String(cargo.codigo));
    expect(texto).toContain(cargo.taxa);
    expect(texto).toContain('28/12/2026');
    expect(texto).toContain('não aceita Pix');
  });

  it('sem cargo, não deixa buraco no texto', () => {
    expect(passosInscricao().map((p) => p.titulo)).toContain('Escolha o seu cargo');
  });
});
