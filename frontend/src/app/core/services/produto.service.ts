import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto, ProdutoPage, ProdutoFiltro, ProdutoRequest } from '../models/produto.model';

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/produtos';

  listarTodos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl);
  }

  pesquisar(filtro: ProdutoFiltro = {}): Observable<ProdutoPage> {
    let params = new HttpParams()
      .set('pagina', String(filtro.pagina ?? 0))
      .set('tamanho', String(filtro.tamanho ?? 10))
      .set('ordenarPor', filtro.ordenarPor ?? 'descricao')
      .set('direcao', filtro.direcao ?? 'asc')
      .set('baixoEstoque', String(filtro.baixoEstoque ?? false));

    if (filtro.termo) {
      params = params.set('termo', filtro.termo);
    }

    return this.http.get<ProdutoPage>(`${this.apiUrl}/pesquisa`, { params });
  }

  buscarPorId(id: number): Observable<Produto> {
    return this.http.get<Produto>(`${this.apiUrl}/${id}`);
  }

  criar(produto: ProdutoRequest): Observable<Produto> {
    return this.http.post<Produto>(this.apiUrl, produto);
  }

  atualizar(id: number, produto: ProdutoRequest): Observable<Produto> {
    return this.http.put<Produto>(`${this.apiUrl}/${id}`, produto);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}