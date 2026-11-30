import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovimentacaoEstoque, MovimentacaoRequest, MovimentacaoPage } from '../models/movimentacao.model';

@Injectable({ providedIn: 'root' })
export class MovimentacaoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/estoque/movimentacoes';

  registrar(produtoId: number, dados: MovimentacaoRequest): Observable<MovimentacaoEstoque> {
    return this.http.post<MovimentacaoEstoque>(
      `${this.apiUrl}/produto/${produtoId}`,
      dados
    );
  }

  listarPorProduto(produtoId: number, pagina = 0, tamanho = 20): Observable<MovimentacaoPage> {
    const params = new HttpParams()
      .set('pagina', String(pagina))
      .set('tamanho', String(tamanho));
    return this.http.get<MovimentacaoPage>(`${this.apiUrl}/produto/${produtoId}`, { params });
  }

  listarTodas(pagina = 0, tamanho = 20): Observable<MovimentacaoPage> {
    const params = new HttpParams()
      .set('pagina', String(pagina))
      .set('tamanho', String(tamanho));
    return this.http.get<MovimentacaoPage>(this.apiUrl, { params });
  }
}