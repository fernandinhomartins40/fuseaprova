/**
 * D61: job semanal do radar. As páginas são falsas (a função `buscar` é injetada) e a IA também:
 * o teste confere a coleta, o resultado de cada fonte, a leitura pela IA, a nota e o registro.
 */
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { cifrarChaveIaRadar, gravarConfigIaRadar, CONFIG_IA_RADAR_PADRAO, lerUsoIaRadar, schema, sincronizarFontesRadar } from '@fuse/db';
import { criarBancoTeste, type BancoTeste } from '@fuse/db/teste';
import { ErroBloqueio, ErroHttp, ErroRobots } from '@fuse/crawler';
import { JOBS_WORKER } from '@fuse/shared/api';
import { definirJobs } from '../src/agenda.js';
import {
  criarExtratorFusai,
  executarRadar,
  hashChaveRadar,
  type BuscarPaginaRadar,
  type ExtratorRadar,
} from '../src/jobs/index.js';
import { logMudo } from '../src/util.js';

const { radarFontes, radarConcursos, provasOrigem, questoes, assuntos } = schema;

let b: BancoTeste;
let nomeAssunto: string;

const PCI_URL = 'https://www.pciconcursos.com.br/concursos/sul/';
const PCI = `<html><body>
<div class="ca"><a href="https://www.pciconcursos.com.br/noticias/prefeitura-de-palmeira-pr" title="Prefeitura de Palmeira - PR">x</a></div>
<div class="cc">PR</div><div class="cd">35 vagas</div><div class="ce"><span>20/01/2027</span></div>
<div class="ca"><a href="https://www.pciconcursos.com.br/noticias/camara-de-ivai-pr">Câmara de Ivaí</a></div>
<div class="cc">PR</div><div class="cd">2 vagas</div><div class="ce"></div>
</body></html>`;
const PAGINA_PALMEIRA = `<html><body><main><h1>Prefeitura de Palmeira abre concurso</h1>
<p>A banca FAU organiza. Prova em 15/03/2027.</p>
<a href="/arquivos/edital-palmeira.pdf">Edital de abertura</a></main></body></html>`;

const FONTES = [
  { id: 'pci-abertos-sul', tipo: 'agregador', nome: 'PCI Sul', url: PCI_URL, formato: 'html', o_que_tem: 'ignorado' },
  { id: 'fau-abertos', tipo: 'banca', nome: 'FAU', url: 'https://banca-fau.exemplo/abertos', banca: 'fau', formato: 'html' },
  { id: 'banca-proxy', tipo: 'banca', nome: 'Banca X', url: 'https://banca-x.exemplo/', banca: 'x', formato: 'html' },
  { id: 'banca-robots', tipo: 'banca', nome: 'Banca Y', url: 'https://banca-y.exemplo/', banca: 'y', formato: 'html' },
  { id: 'pncp', tipo: 'pncp', nome: 'PNCP', url: 'https://pncp.exemplo/api', formato: 'json' },
];

function buscarFalso(): BuscarPaginaRadar & { chamadas: string[] } {
  const chamadas: string[] = [];
  const f = (async (url: string) => {
    chamadas.push(url);
    if (url === PCI_URL) return { url, corpo: PCI };
    if (url.startsWith('https://banca-fau.exemplo')) throw new ErroBloqueio(url, { tipo: 'captcha', detalhe: 'reCAPTCHA' });
    if (url.startsWith('https://banca-x.exemplo')) throw new ErroHttp(url, 403);
    if (url.startsWith('https://banca-y.exemplo')) throw new ErroRobots(url, 'Disallow');
    if (url.includes('prefeitura-de-palmeira-pr')) return { url, corpo: PAGINA_PALMEIRA };
    if (url.includes('camara-de-ivai-pr')) return { url, corpo: '<html><body><p>Câmara de Ivaí</p></body></html>' };
    throw new Error(`página inesperada ${url}`);
  }) as BuscarPaginaRadar & { chamadas: string[] };
  f.chamadas = chamadas;
  return f;
}

const AGORA = new Date('2026-12-14T07:00:00Z'); // segunda, 04:00 em São Paulo

beforeAll(async () => {
  b = await criarBancoTeste({ seed: { semCatalogo: true } });
  const [a] = await b.db.select().from(assuntos).limit(1);
  nomeAssunto = a!.nome;
  // Acervo da FAU no banco: 20 questões publicadas (1% de ACERVO_CHEIO_RADAR) e 1 em rascunho (não conta).
  const [prova] = await b.db.insert(provasOrigem).values({ banca: 'FAU-Unicentro', orgao: 'Prefeitura Teste Radar' }).returning();
  for (let i = 1; i <= 21; i++) {
    await b.db.insert(questoes).values({
      provaOrigemId: prova!.id,
      numeroOrigem: i,
      origem: 'fau_real',
      disciplinaId: a!.disciplinaId,
      assuntoId: a!.id,
      enunciado: `Questão de teste do radar ${i}`,
      alternativas: [
        { letra: 'A', texto: 'um' },
        { letra: 'B', texto: 'dois' },
      ],
      gabarito: 'A',
      status: i <= 20 ? 'publicada' : 'rascunho',
    });
  }
}, 60_000);
afterAll(() => b.fechar());

describe('sincronizarFontesRadar', () => {
  it('carrega o fontes.json: HTML ativa, PNCP desligada, quem sai do arquivo é desligada', async () => {
    const r = await sincronizarFontesRadar(b.db, FONTES, AGORA);
    expect(r).toEqual({ total: 5, ativas: 4, desligadas: 0 });
    const pncp = (await b.db.select().from(radarFontes).where(eq(radarFontes.slug, 'pncp')))[0]!;
    expect(pncp.ativa).toBe(false);

    const extra = [...FONTES, { id: 'saira', tipo: 'agregador', nome: 'Sai', url: 'https://sai.exemplo/' }];
    await sincronizarFontesRadar(b.db, extra, AGORA);
    const r2 = await sincronizarFontesRadar(b.db, FONTES, AGORA);
    expect(r2.desligadas).toBe(1);
    const saiu = (await b.db.select().from(radarFontes).where(eq(radarFontes.slug, 'saira')))[0]!;
    expect(saiu.ativa).toBe(false);
  });

  it('uma fonte desligada no painel continua desligada na carga seguinte', async () => {
    await b.db.update(radarFontes).set({ ativa: false }).where(eq(radarFontes.slug, 'banca-robots'));
    const r = await sincronizarFontesRadar(b.db, FONTES, AGORA);
    expect(r.ativas).toBe(3);
    await b.db.update(radarFontes).set({ ativa: true }).where(eq(radarFontes.slug, 'banca-robots'));
  });

  it('recusa id repetido e fonte sem URL', async () => {
    await expect(sincronizarFontesRadar(b.db, [FONTES[0], FONTES[0]], AGORA)).rejects.toThrow(/repetidos/);
    await expect(sincronizarFontesRadar(b.db, [{ ...FONTES[0], url: 'ftp://x' }], AGORA)).rejects.toThrow();
  });
});

describe('executarRadar', () => {
  it('coleta as fontes, marca bloqueada só captcha e robots, e guarda os concursos uma vez', async () => {
    const buscar = buscarFalso();
    const r = await executarRadar(b.db, { buscar, extrair: null }, AGORA);
    expect(r.ia).toBe('sem chave');
    expect(r.novos).toBe(2);
    expect(r.extraidos).toBe(0);
    const porSlug = Object.fromEntries(r.fontes.map((f) => [f.slug, f.resultado]));
    expect(porSlug).toEqual({
      'banca-proxy': 'erro', // 403 sem desafio (ex.: proxy) nunca é "bloqueada"
      'banca-robots': 'bloqueada',
      'fau-abertos': 'bloqueada',
      'pci-abertos-sul': 'ok',
    });
    expect(buscar.chamadas).not.toContain('https://pncp.exemplo/api');

    const fonte = (await b.db.select().from(radarFontes).where(eq(radarFontes.slug, 'pci-abertos-sul')))[0]!;
    expect(fonte).toMatchObject({ ultimoResultado: 'ok', itensUltimaColeta: 2, ultimoErro: null });
    expect(fonte.ultimaColetaEm?.toISOString()).toBe(AGORA.toISOString());
    const proxy = (await b.db.select().from(radarFontes).where(eq(radarFontes.slug, 'banca-proxy')))[0]!;
    expect(proxy.ultimoErro).toMatch(/403/);

    const linhas = await b.db.select().from(radarConcursos);
    expect(linhas).toHaveLength(2);
    const palmeira = linhas.find((l) => l.titulo === 'Prefeitura de Palmeira - PR')!;
    expect(palmeira).toMatchObject({
      chave: hashChaveRadar('https://pciconcursos.com.br/noticias/prefeitura-de-palmeira-pr/'),
      uf: 'PR',
      vagas: 35,
      inscricoesAte: '2027-01-20',
      semana: '2026-12-14',
      status: 'novo',
      extraidoEm: null,
    });
    expect(palmeira.nota).not.toBeNull();

    // Segunda rodada: nada novo, e o que o super admin decidiu fica como está.
    await b.db.update(radarConcursos).set({ status: 'descartado', nota: null }).where(eq(radarConcursos.id, palmeira.id));
    const r2 = await executarRadar(b.db, { buscar: buscarFalso(), extrair: null }, AGORA);
    expect(r2.novos).toBe(0);
    const depois = (await b.db.select().from(radarConcursos).where(eq(radarConcursos.id, palmeira.id)))[0]!;
    expect(depois).toMatchObject({ status: 'descartado', nota: null });
    await b.db.update(radarConcursos).set({ status: 'novo' }).where(eq(radarConcursos.id, palmeira.id));
  });

  it('a IA lê os concursos novos até o limite; a nota usa o acervo da banca e a cobertura', async () => {
    const vistos: string[] = [];
    const extrair: ExtratorRadar = async (e) => {
      vistos.push(e.url);
      if (e.url.includes('camara-de-ivai')) return { dados: null, tokensEntrada: 100, tokensSaida: 0 }; // a IA não conseguiu ler
      expect(e.linksEdital).toEqual(['https://www.pciconcursos.com.br/arquivos/edital-palmeira.pdf']);
      expect(e.texto).toContain('Prova em 15/03/2027');
      return { tokensEntrada: 3000, tokensSaida: 500, dados: {
        banca: 'FAU - Fundação de Apoio da Unicentro',
        orgao: 'Prefeitura de Palmeira',
        municipio: 'Palmeira',
        uf: 'PR',
        cargos: [
          { nome: 'Agente Administrativo', vagas: 10, salarioCentavos: 250_000, escolaridade: 'Médio' },
          { nome: 'Motorista', vagas: 5, salarioCentavos: 200_000, escolaridade: null },
          { nome: 'Cadastro reserva', vagas: null, salarioCentavos: null, escolaridade: null },
        ],
        inscricoesAte: null,
        dataProva: '2027-03-15',
        disciplinas: ['Língua Portuguesa', nomeAssunto, 'Física Quântica Aplicada', 'Língua Portuguesa'],
        editalUrl: 'https://www.pciconcursos.com.br/arquivos/edital-palmeira.pdf',
      } };
    };
    // Limite 1: só o mais antigo (ordem de descoberta) é lido nesta rodada.
    const r1 = await executarRadar(b.db, { buscar: buscarFalso(), extrair, maxExtracoes: 1, log: logMudo }, AGORA);
    expect(r1).toMatchObject({ extraidos: 1, falhasExtracao: 0, ia: 'ligada' });
    const r2 = await executarRadar(b.db, { buscar: buscarFalso(), extrair }, AGORA);
    expect(r2).toMatchObject({ extraidos: 0, falhasExtracao: 1 });
    expect(vistos).toHaveLength(2);
    // Os tokens informados pela IA somam no uso do mês (para o teto, D62).
    expect(await lerUsoIaRadar(b.db, '2026-12')).toEqual({ chamadas: 2, tokensEntrada: 3100, tokensSaida: 500 });

    const palmeira = (await b.db.select().from(radarConcursos).where(eq(radarConcursos.titulo, 'Prefeitura de Palmeira - PR')))[0]!;
    expect(palmeira).toMatchObject({
      banca: 'FAU - Fundação de Apoio da Unicentro',
      orgao: 'Prefeitura de Palmeira',
      vagas: 15,
      salarioMaxCentavos: 250_000,
      inscricoesAte: '2027-01-20', // a IA não disse: fica o que a lista mostrou
      dataProva: '2027-03-15',
      editalUrl: 'https://www.pciconcursos.com.br/arquivos/edital-palmeira.pdf',
    });
    expect(palmeira.disciplinas).toHaveLength(3);
    expect(palmeira.extraidoEm?.toISOString()).toBe(AGORA.toISOString());
    // 2 das 3 disciplinas cobertas (Português do vocabulário base e o assunto do banco).
    expect(palmeira.cobertura).toBe(67);
    // 20 questões publicadas da FAU (a banca da IA vira a chave "fau", D58): acervo 1 de 100;
    // a prova em 91 dias dá o prazo cheio.
    expect(palmeira.notaPartes).toMatchObject({ acervo: 1, prazo: 100, cobertura: 67 });
    expect(palmeira.nota).toBeGreaterThan(0);

    const ivai = (await b.db.select().from(radarConcursos).where(eq(radarConcursos.titulo, 'Câmara de Ivaí')))[0]!;
    expect(ivai.extraidoEm).toBeNull();
    expect(ivai.notaPartes).toMatchObject({ acervo: 0, cobertura: 0 });
  });
});

describe('criarExtratorFusai', () => {
  const entrada = {
    url: 'https://p.exemplo/c',
    titulo: 'Concurso',
    texto: 'texto',
    linksEdital: ['https://p.exemplo/edital.pdf'],
  };
  const resposta = (conteudo: string, status = 200) =>
    (async () => new Response(JSON.stringify({ choices: [{ message: { content: conteudo } }] }), { status })) as unknown as typeof fetch;

  it('lê o JSON da IA e descarta link de edital que não veio da página', async () => {
    let corpoEnviado = '';
    const fetchFn = (async (_url: string, init: RequestInit) => {
      corpoEnviado = String(init.body);
      return new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content:
                  '```json\n{"banca":"Vunesp","orgao":null,"municipio":null,"uf":"sp","cargos":[],"inscricoesAte":"2027-02-30","dataProva":null,"disciplinas":["Matemática"],"editalUrl":"https://inventado.exemplo/e.pdf"}\n```',
              },
            },
          ],
        }),
      );
    }) as unknown as typeof fetch;
    const ia = criarExtratorFusai({ apiKey: 'k', baseUrl: 'https://ia.exemplo/v1/', modelo: 'm' }, fetchFn);
    const r = (await ia(entrada)).dados;
    expect(r).toEqual({
      banca: 'Vunesp',
      orgao: null,
      municipio: null,
      uf: 'SP',
      cargos: [],
      inscricoesAte: null,
      dataProva: null,
      disciplinas: ['Matemática'],
      editalUrl: null,
    });
    expect(JSON.parse(corpoEnviado)).toMatchObject({ model: 'm', temperature: 0, response_format: { type: 'json_object' } });

    const certo = await criarExtratorFusai(
      { apiKey: 'k', baseUrl: 'https://ia.exemplo/v1', modelo: 'm' },
      resposta(
        '{"banca":null,"orgao":null,"municipio":null,"uf":null,"cargos":[],"inscricoesAte":null,"dataProva":null,"disciplinas":[],"editalUrl":"https://p.exemplo/edital.pdf"}',
      ),
    )(entrada);
    expect(certo.dados?.editalUrl).toBe('https://p.exemplo/edital.pdf');
  });

  it('erro da IA, resposta vazia ou JSON fora do formato devolvem null', async () => {
    const cfg = { apiKey: 'k', baseUrl: 'https://ia.exemplo/v1', modelo: 'm' };
    expect((await criarExtratorFusai(cfg, resposta('{}', 500))(entrada)).dados).toBeNull();
    expect((await criarExtratorFusai(cfg, resposta(''))(entrada)).dados).toBeNull();
    expect((await criarExtratorFusai(cfg, resposta('{"banca": 3}'))(entrada)).dados).toBeNull();
    // Os tokens contam mesmo quando a resposta não serve.
    const comUso = (async () =>
      new Response(JSON.stringify({ choices: [{ message: { content: 'não é json' } }], usage: { prompt_tokens: 900, completion_tokens: 40 } }))) as unknown as typeof fetch;
    expect(await criarExtratorFusai(cfg, comUso)(entrada)).toEqual({ dados: null, tokensEntrada: 900, tokensSaida: 40 });
  });
});

describe('registro do job', () => {
  it('o radar roda toda segunda às 04:00 e, sem configuração, registra que está desligado', async () => {
    expect(JOBS_WORKER.find((j) => j.nome === 'radar')?.cron).toBe('0 4 * * 1');
    const jobs = definirJobs({ db: b.db, push: null, log: logMudo, agora: () => AGORA });
    const radar = jobs.find((j) => j.nome === 'radar')!;
    expect(await radar.executar()).toEqual({ desligado: 'radar não configurado' });
  });

  it('com configuração, roda a coleta pelo agendador', async () => {
    const jobs = definirJobs({
      db: b.db,
      push: null,
      log: logMudo,
      agora: () => AGORA,
      radar: { buscar: buscarFalso(), segredoSessao: 'segredo-de-teste' },
    });
    const r = (await jobs.find((j) => j.nome === 'radar')!.executar()) as { fontes: unknown[]; arquivoFontes: null; ia: string; origemIa: string };
    expect(r.fontes).toHaveLength(4);
    expect(r.arquivoFontes).toBeNull();
    expect(r).toMatchObject({ ia: 'sem chave', origemIa: 'nenhuma' });
  });

  it('usa a chave do painel (decifrada) antes da do .env, e para no teto do mês', async () => {
    const segredo = 'segredo-de-teste';
    await gravarConfigIaRadar(
      b.db,
      { ...CONFIG_IA_RADAR_PADRAO, apiKeyCifrada: cifrarChaveIaRadar(segredo, 'chave-do-painel'), chaveFinal: 'inel', modelo: 'modelo-painel', tetoMensalCentavos: 1 },
      null,
      AGORA,
    );
    // Um concurso novo ainda não lido.
    await b.db.insert(radarConcursos).values({ chave: hashChaveRadar('https://outra.exemplo/c/1'), url: 'https://outra.exemplo/c/1', titulo: 'Concurso Teto', semana: '2026-12-14' });
    const usadas: string[] = [];
    const jobs = definirJobs({
      db: b.db,
      push: null,
      log: logMudo,
      agora: () => AGORA,
      radar: {
        buscar: buscarFalso(),
        segredoSessao: segredo,
        ambienteIa: { fusaiApiKey: 'chave-do-env' },
        criarExtrator: (cfg) => {
          usadas.push(`${cfg.apiKey}/${cfg.modelo}`);
          return async () => ({ dados: null, tokensEntrada: 0, tokensSaida: 0 });
        },
      },
    });
    const r = (await jobs.find((j) => j.nome === 'radar')!.executar()) as { ia: string; origemIa: string; extraidos: number };
    expect(usadas).toEqual(['chave-do-painel/modelo-painel']);
    // O uso do mês (3.100 tokens de entrada e 500 de saída) já passa de R$ 0,01: nada é lido.
    expect(r).toMatchObject({ origemIa: 'painel', ia: 'teto do mês atingido', extraidos: 0 });

    // Com outro SESSION_SECRET a chave do painel não abre: vale a do .env.
    usadas.length = 0;
    const outro = definirJobs({
      db: b.db,
      push: null,
      log: logMudo,
      agora: () => AGORA,
      radar: {
        buscar: buscarFalso(),
        segredoSessao: 'outro-segredo',
        ambienteIa: { fusaiApiKey: 'chave-do-env' },
        criarExtrator: (cfg) => {
          usadas.push(`${cfg.apiKey}/${cfg.modelo}`);
          return async () => ({ dados: null, tokensEntrada: 0, tokensSaida: 0 });
        },
      },
    });
    const r2 = (await outro.find((j) => j.nome === 'radar')!.executar()) as { origemIa: string };
    expect(r2.origemIa).toBe('ambiente');
    expect(usadas).toEqual(['chave-do-env/fuse/deepseek-chat']);
  });
});
