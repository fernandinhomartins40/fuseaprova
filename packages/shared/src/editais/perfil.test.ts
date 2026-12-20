/** D87: o "Encontre o seu cargo" contra os editais publicados. */
import { describe, expect, it } from 'vitest';
import { EDITAIS, pacoteDoConcurso } from './index.js';
import {
  avaliarPerfil,
  horasSemanais,
  lerRequisitos,
  perguntasDoPerfil,
  salarioEmCentavos,
  sugerirPorPerfil,
  vagasImediatas,
  type CargoParaPerfil,
} from './perfil.js';

const edital = (slug: string) => pacoteDoConcurso(slug)!.edital!;
const cargo = (slug: string, nome: string) => {
  const c = edital(slug).cargos.find((x) => x.nome === nome);
  if (!c) throw new Error(`${slug}: ${nome}`);
  return c;
};
const doEdital = (slug: string): CargoParaPerfil[] =>
  edital(slug).cargos.map((c) => ({ cargo: c, requisitos: lerRequisitos(c), area: null, aberto: true }));

describe('leitura dos requisitos (D87)', () => {
  it('lê os 1.500+ cargos dos editais sem quebrar', () => {
    let n = 0;
    for (const p of EDITAIS)
      for (const c of p.edital?.cargos ?? []) {
        const r = lerRequisitos(c);
        expect(['fundamental_incompleto', 'fundamental', 'medio', 'tecnico', 'superior']).toContain(
          r.escolaridade,
        );
        n++;
      }
    expect(n).toBeGreaterThan(1500);
  });

  it('acha a CNH e as categorias', () => {
    expect(lerRequisitos({ nome: 'Motorista', nivel: 'fundamental', requisitos: ['CNH categoria D ou superior.'] }).cnh).toEqual([['D']]);
    expect(lerRequisitos({ nome: 'X', nivel: 'medio', requisitos: ['Carteira Nacional de Habilitação nas categorias “A” e “B”'] }).cnh).toEqual([['A', 'B']]);
    expect(lerRequisitos({ nome: 'X', nivel: 'fundamental', requisitos: ['carteira nacional de habilitação categoria profissional "C"'] }).cnh).toEqual([['C']]);
  });

  it('sexo só quando o edital separa, e altura por sexo', () => {
    expect(lerRequisitos(cargo('borborema-sp-2026', 'Guarda Municipal Feminino')).sexo).toBe('feminino');
    expect(lerRequisitos(cargo('birigui-sp-2026', 'Cuidador Social - Masculino')).sexo).toBe('masculino');
    const alt = lerRequisitos(cargo('costa-rica-ms-2026', 'Guarda Civil Municipal')).alturaCm;
    expect(alt).toEqual({ feminino: 155, masculino: 160 });
  });

  it('formação pedida e "qualquer curso"', () => {
    const enf = lerRequisitos({ nome: 'Enfermeiro', nivel: 'superior', requisitos: ['Graduação em Enfermagem e registro no COREN'] });
    expect(enf.formacoes).toEqual(['enfermagem']);
    expect(enf.conselho).toBe(true);
    const qualquer = lerRequisitos({ nome: 'Almoxarife', nivel: 'superior', requisitos: ['Ensino Superior Completo'] });
    expect(qualquer.qualquerFormacao).toBe(true);
  });
});

describe('avaliação do perfil (D87)', () => {
  const enf = lerRequisitos({ nome: 'Enfermeiro', nivel: 'superior', requisitos: ['Graduação em Enfermagem e registro no COREN'] });
  it('atende, falta conferir e não atende', () => {
    expect(avaliarPerfil(enf, { escolaridade: 'superior', formacoes: ['enfermagem'], conselho: true }).situacao).toBe('ok');
    expect(avaliarPerfil(enf, { escolaridade: 'superior', formacoes: ['enfermagem'], conselho: false }).situacao).toBe('falta');
    expect(avaliarPerfil(enf, { escolaridade: 'superior', formacoes: ['outro'] }).situacao).toBe('confirmar');
    expect(avaliarPerfil(enf, { escolaridade: 'superior', formacoes: ['direito'] }).situacao).toBe('nao');
    expect(avaliarPerfil(enf, { escolaridade: 'medio' }).situacao).toBe('nao');
  });

  it('CNH E dirige o que pede D; A é à parte', () => {
    const mot = lerRequisitos({ nome: 'Motorista', nivel: 'fundamental', requisitos: ['CNH categoria D'] });
    expect(avaliarPerfil(mot, { escolaridade: 'medio', cnh: ['E'] }).situacao).toBe('ok');
    expect(avaliarPerfil(mot, { escolaridade: 'medio', cnh: ['A', 'B'] }).situacao).toBe('falta');
  });

  it('vaga só de um sexo exclui o outro, e "prefiro não dizer" pede para conferir', () => {
    const r = lerRequisitos(cargo('borborema-sp-2026', 'Guarda Municipal Feminino'));
    expect(avaliarPerfil(r, { escolaridade: 'medio', sexo: 'masculino' }).situacao).toBe('nao');
    expect(avaliarPerfil(r, { escolaridade: 'medio', sexo: null }).situacao).not.toBe('nao');
  });
});

describe('perguntas e ranking (D87)', () => {
  it('pergunta sexo só no edital que separa, e não pergunta conselho a quem tem o médio', () => {
    const borborema = doEdital('borborema-sp-2026');
    expect(perguntasDoPerfil(borborema, { escolaridade: 'medio' })).toContain('sexo');
    const chapeco = doEdital('chapeco-sc-2026');
    expect(perguntasDoPerfil(chapeco, { escolaridade: 'medio' })).not.toContain('sexo');
    expect(perguntasDoPerfil(chapeco, { escolaridade: 'medio' })).not.toContain('conselho');
    expect(perguntasDoPerfil(chapeco, {})).toEqual(['escolaridade']);
  });

  it('quem atende vem antes, e a prioridade ordena', () => {
    const lista = sugerirPorPerfil(doEdital('chapeco-sc-2026'), { escolaridade: 'medio', cnh: [] });
    const ordem = { ok: 0, falta: 1, confirmar: 2, nao: 3 };
    for (let i = 1; i < lista.length; i++)
      expect(ordem[lista[i]!.avaliacao.situacao]).toBeGreaterThanOrEqual(ordem[lista[i - 1]!.avaliacao.situacao]);
  });

  it('números do edital', () => {
    expect(salarioEmCentavos('R$ 2.235,99')).toBe(223599);
    expect(vagasImediatas('02 + CR')).toBe(2);
    expect(vagasImediatas('CR')).toBe(0);
    expect(horasSemanais('40 horas semanais')).toBe(40);
    expect(horasSemanais('plantão')).toBeNull();
  });
});
