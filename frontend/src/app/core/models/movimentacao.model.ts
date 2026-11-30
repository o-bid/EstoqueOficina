export interface MovimentacaoEstoque {
  id?: number;
  produtoId: number;
  produtoCodigo: string;
  produtoDescricao: string;
  tipo: 'ENTRADA' | 'SAIDA' | 'AJUSTE';
  quantidade: number;
  saldoAnterior: number;
  saldoPosterior: number;
  motivo: string;
  documentoReferencia?: string;
  usuario: string;
  dataHora?: string;
}

export interface MovimentacaoRequest {
  tipo: 'ENTRADA' | 'SAIDA' | 'AJUSTE';
  quantidade: number;
  motivo: string;
  documentoReferencia?: string;
}

export interface MovimentacaoPage {
  content: MovimentacaoEstoque[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}