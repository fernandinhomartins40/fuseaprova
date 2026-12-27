/** D82: confere os arquivos `dados/autorais/<slug do concurso>/*.json` contra o pacote do edital. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BIBLIOTECA } from './biblioteca.js';
import { EDITAIS } from './index.js';
import { arquivoAutoralDo, QuestaoAutoralArquivo } from './pacote.js';

const DADOS = fileURLToPath(new URL('../../../../dados/autorais/', import.meta.url));
const comPasta = EDITAIS.filter((p) => existsSync(join(DADOS, p.slug)));

describe.each(comPasta.map((p) => [p.slug, p] as const))('autorais de %s (D82)', (_slug, p) => {
  const arquivos = readdirSync(join(DADOS, p.slug)).filter((f) => f.endsWith('.json'));
  const codigos = new Set(p.cargos.map((c) => c.codigo));

  it('regras com cargos do edital, slug novo igual à chave e um arquivo por regra', () => {
    for (const [chave, a] of Object.entries(p.assuntosAutorais)) {
      if (a.cargos !== 'todos') for (const c of a.cargos) expect(codigos, chave).toContain(c);
      if (chave.startsWith('aut-')) expect(a.slug).toBe(chave);
    }
    // As regras da biblioteca (D86) têm o arquivo em outra pasta: aqui só as do próprio concurso.
    const nomes = arquivos.map((f) => f.replace(/\.json$/, ''));
    const regras = Object.keys(p.assuntosAutorais);
    expect(regras).toEqual(expect.arrayContaining(nomes));
    expect(nomes).toEqual(
      expect.arrayContaining(regras.filter((k) => k.startsWith('aut-') && !(k in BIBLIOTECA))),
    );
  });

  it.each(arquivos)('%s passa no schema, sem enunciado nem alternativa repetidos', (f) => {
    const a = arquivoAutoralDo(p).parse(JSON.parse(readFileSync(join(DADOS, p.slug, f), 'utf8')));
    expect(f).toBe(`${a.assunto}.json`);
    if (a.cargos !== 'todos') for (const c of a.cargos) expect(codigos, f).toContain(c);
    expect(new Set(a.questoes.map((q) => q.enunciado)).size).toBe(a.questoes.length);
    // Uma prova só tem um número de alternativas: 4 ou 5 no arquivo inteiro.
    expect(new Set(a.questoes.map((q) => q.alternativas.length)).size).toBe(1);
    for (const q of a.questoes)
      expect(new Set(q.alternativas.map((x) => x.texto)).size, q.enunciado).toBe(
        q.alternativas.length,
      );
  });
});

describe('alternativas da questão autoral', () => {
  const questao = (n: number, gabarito: string) => ({
    enunciado: 'Enunciado',
    alternativas: ['um', 'dois', 'três', 'quatro', 'cinco', 'seis'].slice(0, n),
    gabarito,
    explicacao: 'Explicação',
    fonte: 'Lei',
  });

  it('aceita 4 ou 5, com o gabarito entre elas', () => {
    expect(QuestaoAutoralArquivo.safeParse(questao(4, 'D')).success).toBe(true);
    expect(QuestaoAutoralArquivo.safeParse(questao(5, 'E')).success).toBe(true);
    expect(QuestaoAutoralArquivo.safeParse(questao(4, 'E')).success).toBe(false);
    expect(QuestaoAutoralArquivo.safeParse(questao(3, 'A')).success).toBe(false);
    expect(QuestaoAutoralArquivo.safeParse(questao(6, 'A')).success).toBe(false);
  });
});
