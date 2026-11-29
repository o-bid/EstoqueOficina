export interface Produto {
  id: number;
  codigo: string;
  descricao: string;
  quantidade: number;
  valor: number;
  categoria: string | null;
  unidade: string;
  estoqueMinimo: number;
  ativo: boolean;
  estoqueBaixo: boolean;
  atualizadoEm: string | null;
}

export interface ProdutoRequest {
  codigo: string;
  descricao: string;
  quantidade: number;
  valor: number;
  categoria: string;
  unidade: string;
  estoqueMinimo: number;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
}

export type TipoMovimentacao = 'ENTRADA' | 'SAIDA' | 'AJUSTE';
export interface Movimentacao {
  id: number;
  produtoId: number;
  codigoProduto: string;
  descricaoProduto: string;
  tipo: TipoMovimentacao;
  quantidade: number;
  saldoAnterior: number;
  saldoPosterior: number;
  motivo: string;
  documentoReferencia: string | null;
  usuario: string;
  dataHora: string;
}
export interface MovimentacaoRequest {
  tipo: TipoMovimentacao;
  quantidade: number;
  motivo: string;
  documentoReferencia: string;
}
