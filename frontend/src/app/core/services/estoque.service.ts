import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movimentacao, MovimentacaoRequest, PageResponse, Produto, ProdutoRequest } from '../models/estoque.models';

@Injectable({ providedIn: 'root' })
export class EstoqueService {
  private readonly http = inject(HttpClient);
  private readonly api = '';

  listar(termo: string, baixoEstoque: boolean, pagina: number, tamanho = 10): Observable<PageResponse<Produto>> {
    const params = new HttpParams()
      .set('termo', termo).set('baixoEstoque', baixoEstoque)
      .set('pagina', pagina).set('tamanho', tamanho)
      .set('ordenarPor', 'descricao').set('direcao', 'asc');
    return this.http.get<PageResponse<Produto>>(`${this.api}/produtos/pesquisa`, { params });
  }
  salvar(payload: ProdutoRequest): Observable<Produto> {
    return this.http.post<Produto>(`${this.api}/produtos`, payload);
  }
  atualizar(id: number, payload: ProdutoRequest): Observable<Produto> {
    return this.http.put<Produto>(`${this.api}/produtos/${id}`, payload);
  }
  desativar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/produtos/${id}`);
  }
  movimentar(id: number, payload: MovimentacaoRequest): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(`${this.api}/api/estoque/movimentacoes/produto/${id}`, payload);
  }
  historico(id: number, pagina = 0): Observable<PageResponse<Movimentacao>> {
    const params = new HttpParams().set('pagina', pagina).set('tamanho', 10);
    return this.http.get<PageResponse<Movimentacao>>(`${this.api}/api/estoque/movimentacoes/produto/${id}`, { params });
  }
}
