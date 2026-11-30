export interface Produto {
  id?: number;
  codigo: string;
  descricao: string;
  quantidade: number;
  valor: number;
  categoria: string;
  unidade: string;
  estoqueMinimo: number;
  ativo?: boolean;
  estoqueBaixo?: boolean;
  atualizadoEm?: string;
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

export interface ProdutoPage {
  content: Produto[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface ProdutoFiltro {
  termo?: string;
  baixoEstoque?: boolean;
  pagina?: number;
  tamanho?: number;
  ordenarPor?: string;
  direcao?: 'asc' | 'desc';
}