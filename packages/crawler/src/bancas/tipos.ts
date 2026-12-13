/**
 * Interface comum dos coletores por banca (plano de expansão, frente 2).
 * O molde é `fau/`, mas aqui não há banco: a saída é o acervo (catalogo/<banca>.json e FILA.json).
 */
import type { ClienteHttp } from '../rede/cliente.js';

export type TipoDocumentoBanca =
  | 'edital'
  | 'caderno'
  | 'gabarito_preliminar'
  | 'gabarito_definitivo'
  | 'recursos'
  | 'outro';

export interface DocumentoBanca {
  tipo: TipoDocumentoBanca;
  titulo: string;
  url: string;
  /** Cargo a que o documento se refere (caderno e gabarito costumam ser por cargo). */
  cargo?: string;
}

export interface CertameBanca {
  /** Chave estável do certame dentro da banca (ex.: o slug da página). */
  id: string;
  nome: string;
  orgao: string;
  uf?: string;
  ano?: number;
  /** Página do certame na banca. */
  urlPagina: string;
  documentos: DocumentoBanca[];
}

export interface AdaptadorBanca {
  /** Mesmo slug de `bancas.json`. */
  slug: string;
  nome: string;
  /**
   * Lista os certames encerrados com seus documentos. Só leitura de páginas públicas, sempre pelo
   * `cliente` (robots.txt, limite de taxa e detecção de captcha/login já tratados nele).
   */
  catalogar(cliente: ClienteHttp, log?: (msg: string) => void): Promise<CertameBanca[]>;
}

export type EstadoFila =
  | 'descoberto'
  | 'baixado'
  | 'extraido'
  | 'resolvido'
  | 'conferido'
  | 'publicado'
  | 'revisao'
  | 'descartado';

/** Um item da `FILA.json`: um caderno com o seu gabarito definitivo. */
export interface ItemFila {
  id: string;
  banca: string;
  certame: string;
  orgao: string;
  cargo: string;
  ano?: number;
  urlCaderno: string;
  urlGabarito: string;
  estado: EstadoFila;
  sha256Caderno?: string;
  sha256Gabarito?: string;
  motivo?: string;
  atualizadoEm: string;
}
