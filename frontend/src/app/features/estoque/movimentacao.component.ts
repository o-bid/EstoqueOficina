import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../../core/services/produto.service';
import { MovimentacaoService } from '../../core/services/movimentacao.service';
import { Produto } from '../../core/models/produto.model';
import { MovimentacaoRequest } from '../../core/models/movimentacao.model';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="mov-page">
      <header class="page-header">
        <a class="btn-voltar" routerLink="/estoque">← Voltar ao estoque</a>
        <div>
          <span class="eyebrow">MOVIMENTAÇÃO DE ESTOQUE</span>
          <h1>Registrar movimentação</h1>
        </div>
      </header>

      <div class="form-card">
        <label class="form-label">Produto</label>
        <select [(ngModel)]="produtoSelecionado" (change)="onProdutoChange()">
          <option value="">Selecione um produto</option>
          @for (p of produtos(); track p.id) {
            <option [value]="p.id">{{ p.codigo }} - {{ p.descricao }} (Saldo: {{ p.quantidade }})</option>
          }
        </select>

        <div class="tipo-group" *ngIf="produtoSelecionado">
          <label class="form-label">Tipo de movimento</label>
          <div class="radio-group">
            <label class="radio-label"><input type="radio" name="tipo" [(ngModel)]="tipo" value="ENTRADA"> Entrada</label>
            <label class="radio-label"><input type="radio" name="tipo" [(ngModel)]="tipo" value="SAIDA"> Saída</label>
            <label class="radio-label"><input type="radio" name="tipo" [(ngModel)]="tipo" value="AJUSTE"> Ajuste</label>
          </div>
        </div>

        <div class="form-row" *ngIf="produtoSelecionado">
          <div class="form-group">
            <label>Quantidade</label>
            <input type="number" [(ngModel)]="quantidade" min="1" />
          </div>
          <div class="form-group">
            <label>Motivo</label>
            <input [(ngModel)]="motivo" placeholder="Ex: Reposição de estoque" />
          </div>
        </div>

        <div class="form-row" *ngIf="produtoSelecionado">
          <div class="form-group">
            <label>Documento (opcional)</label>
            <input [(ngModel)]="documentoReferencia" placeholder="NF, OS, etc." />
          </div>
          <div class="saldo-info">
            <strong>Saldo atual:</strong> {{ produtoAtual()?.quantidade }} {{ produtoAtual()?.unidade }}
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-outline" routerLink="/estoque">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="!valido()" (click)="registrar()">
            {{ carregando() ? 'Processando...' : 'Registrar movimentação' }}
          </button>
        </div>
      </div>

      @if (erro()) { <div class="alert-error">{{ erro() }}</div> }
      @if (sucesso()) { <div class="alert-success">{{ sucesso() }}</div> }
    </div>
  `,
  styles: [`
    .mov-page { padding: 24px; max-width: 600px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .page-header div { display: flex; flex-direction: column; gap: 4px; }
    .eyebrow { font-size: 11px; letter-spacing: 1.4px; font-weight: 700; color: #71819a; text-transform: uppercase; }
    h1 { font-size: 24px; font-weight: 700; color: #17243a; margin: 0; }
    .btn-voltar { color: #2563eb; text-decoration: none; font-size: 13px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; }
    .btn-voltar:hover { text-decoration: underline; }
    .form-card { background: #fff; padding: 32px; border-radius: 12px; border: 1px solid #e7ecf3; }
    .form-label { font-size: 12px; font-weight: 600; color: #4b5a70; display: block; margin-bottom: 6px; }
    select { width: 100%; height: 40px; border: 1px solid #dce3ed; border-radius: 6px; padding: 0 12px; font-size: 13px; font-family: inherit; margin-bottom: 16px; }
    select:focus { outline: none; border-color: #2563eb; }
    .tipo-group { margin-bottom: 20px; }
    .radio-group { display: flex; gap: 16px; }
    .radio-label { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #4b5a70; cursor: pointer; }
    .form-row { display: flex; gap: 16px; margin-bottom: 16px; }
    .form-group { flex: 1; display: flex; flex-direction: column; gap: 6px; }
    .form-group input { height: 40px; border: 1px solid #dce3ed; border-radius: 6px; padding: 0 12px; font-size: 13px; font-family: inherit; }
    .form-group input:focus { outline: none; border-color: #2563eb; }
    .saldo-info { margin-top: 16px; padding: 12px; background: #f8fafc; border-radius: 6px; font-size: 13px; color: #4b5a70; }
    .form-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }
    .btn-outline { background: transparent; color: #2563eb; border: 1px solid #2563eb; padding: 10px 20px; border-radius: 7px; font-weight: 600; font-size: 13px; cursor: pointer; text-decoration: none; display: inline-block; }
    .btn-outline:hover { background: #eff6ff; }
    .btn-primary { background: #2563eb; color: #fff; border: none; padding: 10px 20px; border-radius: 7px; font-weight: 600; font-size: 13px; cursor: pointer; }
    .btn-primary:hover { background: #1d4ed8; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .alert-error { background: #fff0ef; color: #b43b32; border-radius: 6px; padding: 12px; margin-top: 16px; font-size: 13px; }
    .alert-success { background: #dcfce7; color: #166534; border-radius: 6px; padding: 12px; margin-top: 16px; font-size: 13px; }
  `]
})
export class MovimentacaoComponent {
  private readonly produtoService = inject(ProdutoService);
  private readonly movimentacaoService = inject(MovimentacaoService);
  private readonly route = inject(ActivatedRoute);

  produtos = signal<Produto[]>([]);
  produtoSelecionado: number | null = null;
  tipo = 'ENTRADA';
  quantidade = 1;
  motivo = '';
  documentoReferencia = '';
  carregando = signal(false);
  erro = signal<string>('');
  sucesso = signal<string>('');

  constructor() {
    const produtoId = this.route.snapshot.queryParamMap.get('produto');
    if (produtoId) {
      this.produtoSelecionado = Number(produtoId);
    }
    this.produtoService.listarTodos().subscribe({
      next: (p) => this.produtos.set(p),
      error: () => this.erro.set('Erro ao carregar produtos.')
    });
  }

  onProdutoChange(): void {
    this.erro.set('');
    this.sucesso.set('');
  }

  produtoAtual(): Produto | undefined {
    return this.produtos().find(p => p.id === this.produtoSelecionado);
  }

  valido(): boolean {
    return !!this.produtoSelecionado && !!this.tipo && this.quantidade >= 1 && this.motivo.trim().length > 0;
  }

  registrar(): void {
    if (!this.valido()) return;
    this.carregando.set(true);
    this.erro.set('');
    this.sucesso.set('');

    const dados: MovimentacaoRequest = {
      tipo: this.tipo as any,
      quantidade: this.quantidade,
      motivo: this.motivo.trim(),
      documentoReferencia: this.documentoReferencia.trim() || undefined
    };

    this.movimentacaoService.registrar(this.produtoSelecionado!, dados).subscribe({
      next: () => {
        this.sucesso.set('Movimentação registrada com sucesso.');
        this.carregando.set(false);
        this.limpar();
      },
      error: () => {
        this.erro.set('Erro ao registrar movimentação.');
        this.carregando.set(false);
      }
    });
  }

  limpar(): void {
    this.produtoSelecionado = null;
    this.tipo = 'ENTRADA';
    this.quantidade = 1;
    this.motivo = '';
    this.documentoReferencia = '';
    setTimeout(() => this.sucesso.set(''), 3000);
  }
}