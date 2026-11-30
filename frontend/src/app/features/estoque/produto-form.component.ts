import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../../core/services/produto.service';
import { Produto, ProdutoRequest } from '../../core/models/produto.model';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="form-page">
      <header class="page-header">
        <a class="btn-voltar" routerLink="/estoque">← Voltar ao estoque</a>
        <div>
          <span class="eyebrow">{{ modoEdicao() ? 'EDIÇÃO' : 'CADASTRO' }} DE PRODUTO</span>
          <h1>{{ modoEdicao() ? 'Editar produto' : 'Novo produto' }}</h1>
        </div>
      </header>

      <form [formGroup]="form" (ngSubmit)="salvar()">
        <div class="form-grid">
          <div class="form-group">
            <label>Código <span class="obrigatorio">*</span></label>
            <input formControlName="codigo" placeholder="Ex: PEC-001" />
            @if (form.get('codigo')?.errors?.['required'] && form.get('codigo')?.touched) { <span class="erro">Código é obrigatório.</span> }
          </div>
          <div class="form-group">
            <label>Descrição <span class="obrigatorio">*</span></label>
            <input formControlName="descricao" placeholder="Ex: Filtro de óleo motor" />
            @if (form.get('descricao')?.errors?.['required'] && form.get('descricao')?.touched) { <span class="erro">Descrição é obrigatória.</span> }
          </div>
          <div class="form-group">
            <label>Categoria</label>
            <input formControlName="categoria" placeholder="Ex: Motor, Filtros, Elétrica" />
          </div>
          <div class="form-group">
            <label>Unidade</label>
            <input formControlName="unidade" placeholder="UN" maxlength="12" />
          </div>
          <div class="form-group">
            <label>Quantidade inicial <span class="obrigatorio">*</span></label>
            <input type="number" formControlName="quantidade" min="0" />
            @if (form.get('quantidade')?.errors?.['required'] && form.get('quantidade')?.touched) { <span class="erro">Quantidade é obrigatória.</span> }
          </div>
          <div class="form-group">
            <label>Estoque mínimo</label>
            <input type="number" formControlName="estoqueMinimo" min="0" />
          </div>
          <div class="form-group">
            <label>Preço de custo (R$) <span class="obrigatorio">*</span></label>
            <input type="number" formControlName="valor" min="0" step="0.01" />
            @if (form.get('valor')?.errors?.['required'] && form.get('valor')?.touched) { <span class="erro">Valor é obrigatório.</span> }
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-outline" routerLink="/estoque">Cancelar</button>
          <button type="submit" class="btn-primary" [disabled]="carregando() || form.invalid">
            {{ carregando() ? 'Salvando...' : modoEdicao() ? 'Atualizar' : 'Cadastrar produto' }}
          </button>
        </div>
      </form>

      @if (erro()) { <div class="alert-error">{{ erro() }}</div> }
      @if (sucesso()) { <div class="alert-success">{{ sucesso() }}</div> }
    </div>
  `,
  styles: [`
    .form-page { padding: 24px; max-width: 700px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .page-header div { display: flex; flex-direction: column; gap: 4px; }
    .eyebrow { font-size: 11px; letter-spacing: 1.4px; font-weight: 700; color: #71819a; text-transform: uppercase; }
    h1 { font-size: 24px; font-weight: 700; color: #17243a; margin: 0; }
    .btn-voltar { color: #2563eb; text-decoration: none; font-size: 13px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; }
    .btn-voltar:hover { text-decoration: underline; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; background: #fff; padding: 32px; border-radius: 12px; border: 1px solid #e7ecf3; }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    .form-group label { font-size: 12px; font-weight: 600; color: #4b5a70; }
    .obrigatorio { color: #b43b32; }
    .form-group input { height: 40px; border: 1px solid #dce3ed; border-radius: 6px; padding: 0 12px; font-size: 13px; font-family: inherit; }
    .form-group input:focus { outline: none; border-color: #2563eb; }
    .erro { color: #b43b32; font-size: 11px; margin-top: 4px; }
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
export class ProdutoFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly produtoService = inject(ProdutoService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  modoEdicao = signal(false);
  carregando = signal(false);
  erro = signal<string>('');
  sucesso = signal<string>('');

  form = this.fb.group({
    codigo: ['', Validators.required],
    descricao: ['', Validators.required],
    categoria: [''],
    unidade: ['UN'],
    quantidade: [0, [Validators.required, Validators.min(0)]],
    estoqueMinimo: [0, Validators.min(0)],
    valor: [0, [Validators.required, Validators.min(0)]]
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicao.set(true);
      this.carregarProduto(Number(id));
    }
  }

  carregarProduto(id: number): void {
    this.produtoService.buscarPorId(id).subscribe({
      next: (p) => {
        this.form.patchValue({
          codigo: p.codigo,
          descricao: p.descricao,
          categoria: p.categoria || '',
          unidade: p.unidade || 'UN',
          quantidade: p.quantidade,
          estoqueMinimo: p.estoqueMinimo,
          valor: p.valor
        });
      },
      error: () => this.erro.set('Erro ao carregar produto.')
    });
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.carregando.set(true);
    this.erro.set('');
    this.sucesso.set('');

    const dto: ProdutoRequest = this.form.value as ProdutoRequest;

    const obs = this.modoEdicao()
      ? this.produtoService.atualizar(Number(this.route.snapshot.paramMap.get('id')), dto)
      : this.produtoService.criar(dto);

    obs.subscribe({
      next: () => {
        this.sucesso.set(this.modoEdicao() ? 'Produto atualizado com sucesso.' : 'Produto cadastrado com sucesso.');
        this.carregando.set(false);
        setTimeout(() => this.router.navigateByUrl('/estoque'), 1500);
      },
      error: () => {
        this.erro.set('Erro ao salvar produto.');
        this.carregando.set(false);
      }
    });
  }
}