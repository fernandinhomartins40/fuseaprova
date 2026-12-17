import { describe, expect, it } from 'vitest';
import { hashTexto, normalizarTextoQuestao } from './hashTexto.js';

const alts = (...t: string[]) => t.map((texto, i) => ({ letra: 'ABCDE'[i]!, texto }));

// Os mesmos 3 exemplos estão em docs/PROMPT-MULTICONCURSOS.md ("Impressão digital: exemplos"),
// conferidos com a referência em Python de lá. Mudar um hash aqui quebra a Frente B.
const EXEMPLOS = [
  {
    enunciado: '<p>Qual é a capital do Paraná?</p>',
    alternativas: alts('Curitiba', 'Londrina', 'Maringá', 'Cascavel', 'Ponta Grossa'),
    normalizado: 'qual e a capital do parana',
    hash: '7205a5cc06ace5aed85115c2b9e391e08ade1c6d39a2cbaa33473bf85b1195ad',
  },
  {
    enunciado:
      'Assinale a alternativa <b>CORRETA</b> sobre a crase:<br/>&quot;Vou &agrave; escola&quot;.',
    // fora de ordem de propósito: o hash ordena pela letra
    alternativas: [
      { letra: 'B', texto: 'A crase &eacute; facultativa.' },
      { letra: 'A', texto: 'A crase &eacute; obrigat&oacute;ria.' },
      { letra: 'C', texto: 'N&atilde;o h&aacute; crase.' },
      { letra: 'D', texto: 'Há&nbsp;erro.' },
      { letra: 'E', texto: 'Nenhuma&#46;' },
    ],
    normalizado: 'assinale a alternativa correta sobre a crase vou a escola',
    hash: '8b345f47f68a45a2424bd8f6189f32b67b506f7a510d22fbc7b5e4c0ccd3db4a',
  },
  {
    enunciado: 'Calcule 2&#x2B;2 &times; 3 = ?',
    alternativas: alts('8', '12', '10', '6'),
    normalizado: 'calcule 2 2 3',
    hash: 'b5c3aed173ed0b93cdb5b8f5c4bee051548f3b309f73746dda976fb7dda4da19',
  },
];

describe('hashTexto (D77)', () => {
  it.each(EXEMPLOS)('exemplo fixo: $normalizado', async (e) => {
    expect(normalizarTextoQuestao(e.enunciado)).toBe(e.normalizado);
    expect(await hashTexto(e.enunciado, e.alternativas)).toBe(e.hash);
  });

  it('ignora HTML, acento, caixa e pontuação', async () => {
    const a = await hashTexto('<p>Ação  e CRASE!</p>', alts('Sim.', 'Não'));
    const b = await hashTexto('acao e crase', alts('<b>sim</b>', 'n&atilde;o'));
    expect(a).toBe(b);
  });

  it('quebras de linha e de bloco separam palavras', () => {
    expect(normalizarTextoQuestao('um<br>dois</p>tres</DIV>quatro</li >cinco<br />seis')).toBe(
      'um dois tres quatro cinco seis',
    );
    expect(normalizarTextoQuestao('pala<b>vra</b>')).toBe('palavra');
  });

  it('entidade nomeada desconhecida vira espaço, nunca letras', () => {
    expect(normalizarTextoQuestao('a&alpha;b &ordm;c')).toBe('a b c');
  });

  it('muda quando o texto ou as alternativas mudam', async () => {
    const base = await hashTexto('Pergunta', alts('a', 'b'));
    expect(await hashTexto('Pergunta 2', alts('a', 'b'))).not.toBe(base);
    expect(await hashTexto('Pergunta', alts('a', 'c'))).not.toBe(base);
    expect(await hashTexto('Pergunta', alts('b', 'a'))).not.toBe(base);
  });
});
