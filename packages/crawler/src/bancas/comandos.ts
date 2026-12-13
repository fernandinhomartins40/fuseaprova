import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { sha256 } from '../arquivos/armazenamento.js';
import { ehPdf } from '../arquivos/armazenamento.js';
import { ErroBloqueio, ErroRobots } from '../rede/bloqueio.js';
import type { ClienteHttp } from '../rede/cliente.js';
import { gravarCatalogo, gravarFila, itensDaFila, lerFila, mesclarFila } from './acervo.js';
import type { AdaptadorBanca } from './tipos.js';

export interface ResumoCatalogo {
  certames: number;
  documentos: number;
  itensNovos: number;
  itensNaFila: number;
}

/** `crawler catalogar <banca>`: grava catalogo/<banca>.json e põe os cadernos novos na FILA.json. */
export async function catalogarBanca(o: {
  adaptador: AdaptadorBanca;
  cliente: ClienteHttp;
  acervo: string;
  agora?: Date;
  log?: (m: string) => void;
}): Promise<ResumoCatalogo> {
  const certames = await o.adaptador.catalogar(o.cliente, o.log);
  await gravarCatalogo(o.acervo, o.adaptador.slug, certames);
  const novos = itensDaFila(o.adaptador.slug, certames, (o.agora ?? new Date()).toISOString());
  const { fila, adicionados } = mesclarFila(await lerFila(o.acervo), novos);
  await gravarFila(o.acervo, fila);
  return {
    certames: certames.length,
    documentos: certames.reduce((s, c) => s + c.documentos.length, 0),
    itensNovos: adicionados,
    itensNaFila: fila.filter((i) => i.banca === o.adaptador.slug).length,
  };
}

export interface ResumoBaixar {
  baixados: number;
  falhas: { id: string; erro: string }[];
  restantes: number;
}

/**
 * `crawler baixar <banca>`: baixa caderno e gabarito definitivo dos itens `descoberto`, grava só o
 * sha256 na fila (PDFs não vão para o acervo: ficam em `pasta`, fora do repositório) e marca `baixado`.
 * Captcha/login ou robots paralisam o item (`descartado` com o motivo) e a coleta segue.
 */
export async function baixarBanca(o: {
  banca: string;
  cliente: ClienteHttp;
  acervo: string;
  pasta: string;
  max?: number;
  agora?: Date;
  log?: (m: string) => void;
}): Promise<ResumoBaixar> {
  const fila = await lerFila(o.acervo);
  const pendentes = fila.filter((i) => i.banca === o.banca && i.estado === 'descoberto');
  const lote = pendentes.slice(0, o.max ?? pendentes.length);
  const falhas: ResumoBaixar['falhas'] = [];
  let baixados = 0;
  const dir = join(o.pasta, o.banca);
  await mkdir(dir, { recursive: true });
  for (const item of lote) {
    const agora = (o.agora ?? new Date()).toISOString();
    try {
      const nome = item.id.replace(/[^a-z0-9]+/g, '_');
      const caderno = await o.cliente.obterBinario(item.urlCaderno);
      const gabarito = await o.cliente.obterBinario(item.urlGabarito);
      if (!ehPdf(caderno.dados) || !ehPdf(gabarito.dados))
        throw new Error('A resposta não é um PDF.');
      await writeFile(join(dir, `${nome}.caderno.pdf`), caderno.dados);
      await writeFile(join(dir, `${nome}.gabarito.pdf`), gabarito.dados);
      Object.assign(item, {
        estado: 'baixado',
        sha256Caderno: sha256(caderno.dados),
        sha256Gabarito: sha256(gabarito.dados),
        atualizadoEm: agora,
      });
      baixados++;
    } catch (e) {
      const erro = (e as Error).message;
      falhas.push({ id: item.id, erro });
      if (e instanceof ErroBloqueio || e instanceof ErroRobots) {
        Object.assign(item, { estado: 'descartado', motivo: erro, atualizadoEm: agora });
      }
    }
    await gravarFila(o.acervo, fila); // grava a cada item: uma queda não perde o que já foi baixado
  }
  return { baixados, falhas, restantes: pendentes.length - lote.length };
}
