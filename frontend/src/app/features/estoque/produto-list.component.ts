import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ProdutoService } from '../../core/services/produto.service';
import { Produto, ProdutoPage, ProdutoFiltro } from '../../core/models/produto.model';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="estoque-page">
      <header class="page-header">
        <div>
          <span class="eyebrow">ESTOQUE DE PEÇAS</span>
          <h1>Produtos cadastrados</h1>
        </div>
        <a class="btn-primary" routerLink="/estoque/novo">+ Novo produto</a>
      </header>

      <div class="search-bar">
        <input type="text" placeholder="Buscar por código, descrição ou categoria..." [(ngModel)]="filtro.termo" (input)="onFiltroChange()" />
        <label class="checkbox-label"><input type="checkbox" [(ngModel)]="filtro.baixoEstoque" (change)="onFiltroChange()" /> Apenas estoque baixo</label>
      </div>

      @if (produtos().length === 0 && !carregando()) {
        <div class="empty-state"><span class="empty-icon">📦</span><p>Nenhum produto encontrado.</p><a class="btn-primary" routerLink="/estoque/novo">Cadastrar primeiro produto</a></div>
      } @else {
        <table class="data-table">
          <thead>
            <tr><th>Código</th><th>Descrição</th><th>Categoria</th><th>Unidade</th><th class="numeric">Quantidade</th><th class="numeric">Mínimo</th><th class="numeric">Valor (R$)</th><th class="status">Status</th><th class="actions">Ações</th></tr>
          </thead>
          <tbody>
            @for (p of produtos(); track p.id) {
              <tr [class.baixo-estoque]="p.estoqueBaixo">
                <td><code>{{ p.codigo }}</code></td><td>{{ p.descricao }}</td><td>{{ p.categoria || '-' }}</td><td>{{ p.unidade }}</td><td class="numeric">{{ p.quantidade }}</td><td class="numeric">{{ p.estoqueMinimo }}</td><td class="numeric">{{ p.valor | number:'1.2-2' }}</td>
                <td class="status"><span class="badge" [class]="'badge-' + (p.estoqueBaixo ? 'danger' : p.ativo ? 'success' : 'warning')">{{ p.estoqueBaixo ? 'Estoque baixo' : p.ativo ? 'Ativo' : 'Inativo' }}</span></td>
                <td class="actions"><button class="btn-icon" (click)="editar(p)" title="Editar">✏️</button><button class="btn-icon" (click)="movimentar(p)" title="Movimentar estoque">📦</button><button class="btn-icon btn-delete" (click)="excluir(p)" title="Excluir">🗑️</button></td>
              </tr>
            }
          </tbody>
        </table>
        <div class="pagination"><button class="btn-page" [disabled]="pageInfo().number === 0" (click)="mudarPagina(pageInfo().number - 1)">Anterior</button><span class="page-info">Página {{ pageInfo().number + 1 }} de {{ pageInfo().totalPages }}</span><button class="btn-page" [disabled]="pageInfo().number === pageInfo().totalPages - 1" (click)="mudarPagina(pageInfo().number + 1)">Próxima</button></div>
      }
      @if (erro()) { <div class="alert-error">{{ erro() }}</div> }
    </div>
  `,
  styles: [`
    .estoque-page { padding: 24px; max-width: 1200px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    .page-header div { display: flex; flex-direction: column; gap: 4px; }
    .eyebrow { font-size: 11px; letter-spacing: 1.4px; font-weight: 700; color: #71819a; text-transform: uppercase; }
    h1 { font-size: 24px; font-weight: 700; color: #17243a; margin: 0; }
    .search-bar { display: flex; gap: 12px; margin-bottom: 20px; align-items: center; flex-wrap: wrap; }
    .search-bar input { flex: 1; min-width: 250px; height: 40px; border: 1px solid #dce3ed; border-radius: 6px; padding: 0 12px; font-size: 13px; }
    .checkbox-label { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #4b5a70; cursor: pointer; }
    .data-table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e7ecf3; border-radius: 10px; overflow: hidden; }
    .data-table th { background: #f8fafc; font-size: 11px; font-weight: 700; color: #7b879a; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 16px; text-align: left; border-bottom: 1px solid #f1f5f9; }
    .data-table td { padding: 12px 16px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #17243a; }
    .data-table tbody tr:hover { background: #f8fafc; }
    .data-table tbody tr.baixo-estoque { background: #fffef0; }
    .numeric { text-align: right; }
    .status { text-align: center; }
    .actions { text-align: center; white-space: nowrap; }
    .badge { display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    .badge-success { background: #dcfce7; color: #166534; }
    .badge-danger { background: #fee2e2; color: #991b1b; }
    .badge-warning { background: #fef3c7; color: #92400e; }
    .btn-primary { background: #2563eb; color: #fff; border: none; padding: 10px 20px; border-radius: 7px; font-weight: 600; font-size: 13px; cursor: pointer; text-decoration: none; display: inline-block; }
    .btn-primary:hover { background: #1d4ed8; }
    .btn-icon { background: none; border: 1px solid #dce3ed; border-radius: 6px; width: 34px; height: 34px; cursor: pointer; font-size: 16px; display: inline-flex; align-items: center; justify-content: center; margin: 0 2px; }
    .btn-icon:hover { background: #f1f5f9; }
    .btn-icon.btn-delete { color: #b43b32; border-color: #fecaca; }
    .btn-icon.btn-delete:hover { background: #fef2f2; }
    .pagination { display: flex; justify-content: space-between; align-items: center; margin-top: 20px; }
    .btn-page { background: #fff; border: 1px solid #dce3ed; border-radius: 6px; padding: 8px 16px; font-size: 13px; color: #4b5a70; cursor: pointer; }
    .btn-page:disabled { opacity: 0.5; cursor: not-allowed; }
    .page-info { font-size: 13px; color: #7b879a; }
    .empty-state { text-align: center; padding: 60px 20px; color: #7b879a; }
    .empty-icon { font-size: 48px; display: block; margin-bottom: 16px; }
    .alert-error { background: #fff0ef; color: #b43b32; border-radius: 6px; padding: 12px; margin-top: 16px; font-size: 13px; }
    code { font-family: monospace; font-size: 12px; background: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #4b5a70; }
  `]
})
export class ProdutoListComponent {
  private readonly produtoService = inject(ProdutoService);
  private readonly router = inject(Router);
  produtos = signal<Produto[]>([]);
  carregando = signal(false);
  erro = signal<string>('');
  filtro: ProdutoFiltro = { pagina: 0, tamanho: 10 };
  pageInfo = signal<{ number: number; totalPages: number }>({ number: 0, totalPages: 0 });

  constructor() { this.carregar(); }

  carregar(): void {
    this.carregando.set(true);
    this.erro.set('');

    this.produtoService.pesquisar(this.filtro).subscribe({
      next: (page: ProdutoPage) => {
        this.produtos.set(page.content);
        this.pageInfo.set({
          number: page.number,
          totalPages: page.totalPages
        });
        this.carregando.set(false);
      },
      error: (error) => {
        console.error('Erro ao carregar estoque:', error);

        this.erro.set(
            error.status === 401
                ? 'Sessão expirada. Faça login novamente.'
                : error.status === 403
                    ? 'Você não tem permissão para acessar o estoque.'
                    : 'Erro ao carregar produtos. Verifique a conexão com o servidor.'
        );

        this.carregando.set(false);
      }
    });
  }
  onFiltroChange(): void { this.filtro.pagina = 0; this.carregar(); }
  mudarPagina(pagina: number): void { this.filtro.pagina = pagina; this.carregar(); }

  editar(p: Produto): void { alert('Edição: ' + p.descricao); }
  movimentar(p: Produto): void {
    void this.router.navigate(['/estoque/movimentacao'], { queryParams: { produto: p.id } });
  }
  excluir(p: Produto): void {
    if (confirm('Excluir ' + p.descricao + '?')) {
      this.produtoService.deletar(p.id!).subscribe({ next: () => this.carregar(), error: () => this.erro.set('Erro ao excluir.') });
    }
  }
}