/** D86: a biblioteca de autorais por profissão contra os pacotes e os arquivos. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BIBLIOTECA, CONCURSOS_COM_BIBLIOTECA } from './biblioteca.js';
import { EDITAIS, pacoteDoConcurso } from './index.js';
import { QuestaoAutoralArquivo } from './pacote.js';

const DADOS = fileURLToPath(new URL('../../../../dados/autorais/', import.meta.url));
const arquivos = new Map(
  (readdirSync(DADOS, { recursive: true }) as string[])
    .filter((f) => f.endsWith('.json'))
    .map((f) => [f.replace(/^.*[\\/]|\.json$/g, ''), join(DADOS, f)]),
);

describe('biblioteca de autorais (D86)', () => {
  it('todo concurso da lista tem pacote, e Palmital fica de fora', () => {
    for (const slug of CONCURSOS_COM_BIBLIOTECA) expect(pacoteDoConcurso(slug), slug).not.toBeNull();
    expect(CONCURSOS_COM_BIBLIOTECA.has('palmital-pr-2026')).toBe(false);
  });

  it('cada assunto vai só para os cargos da profissão', () => {
    const p = pacoteDoConcurso('birigui-sp-2026')!;
    for (const [chave, item] of Object.entries(BIBLIOTECA))
      for (const c of p.cargos) {
        const regra = p.assuntosAutorais[chave];
        const temProfissao = p.profissoesDoCargo[c.codigo]!.some((x) => item.profissoes.includes(x));
        const estuda = regra !== undefined && (regra.cargos as readonly number[]).includes(c.codigo);
        expect(estuda, `${chave} / ${c.nome}`).toBe(temProfissao);
      }
  });

  it('concurso fora da lista não ganha assunto da biblioteca', () => {
    const fora = EDITAIS.filter((p) => !CONCURSOS_COM_BIBLIOTECA.has(p.slug));
    for (const p of fora)
      expect(Object.keys(p.assuntosAutorais).filter((k) => k.startsWith('bib-'))).toEqual([]);
  });

  it('todo arquivo bib- tem regra, e os arquivos passam no schema', () => {
    for (const [chave, caminho] of arquivos) {
      if (!chave.startsWith('bib-')) continue;
      expect(BIBLIOTECA[chave], chave).toBeDefined();
      const d = JSON.parse(readFileSync(caminho, 'utf8')) as { assunto: string; questoes: unknown[] };
      expect(d.assunto).toBe(chave);
      for (const q of d.questoes) QuestaoAutoralArquivo.parse(q);
    }
  });
});
