import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EstoqueService } from '../../core/services/estoque.service';
import { Movimentacao, Produto, ProdutoRequest, TipoMovimentacao } from '../../core/models/estoque.models';

@Component({
  selector: 'app-estoque', standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, DatePipe],
  templateUrl: './estoque.component.html', styleUrl: './estoque.component.css'
})
export class EstoqueComponent implements OnInit {
  private readonly service = inject(EstoqueService);
  produtos: Produto[] = [];
  historico: Movimentacao[] = [];
  termo = '';
  baixoEstoque = false;
  pagina = 0;
  tamanho = 10;
  total = 0;
  totalPaginas = 0;
  carregando = false;
  salvando = false;
  erro = '';
  sucesso = '';
  modal: 'produto' | 'movimento' | 'historico' | null = null;
  produtoSelecionado: Produto | null = null;
  editando = false;
  form: ProdutoRequest = this.novoProduto();
  movimento = { tipo: 'ENTRADA' as TipoMovimentacao, quantidade: 1, motivo: '', documentoReferencia: '' };

  ngOnInit(): void { this.carregar(); }
  get totalItens(): number { return this.produtos.length; }
  get quantidadeBaixa(): number { return this.produtos.filter(p => p.estoqueBaixo).length; }
  get valorEstoque(): number { return this.produtos.reduce((soma, p) => soma + p.quantidade * p.valor, 0); }

  carregar(): void {
    this.carregando = true; this.erro = '';
    this.service.listar(this.termo, this.baixoEstoque, this.pagina, this.tamanho).subscribe({
      next: page => { this.produtos = page.content; this.total = page.totalElements; this.totalPaginas = page.totalPages; this.carregando = false; },
      error: err => { this.erro = err?.error?.message ?? 'Não foi possível carregar o estoque. Verifique a API e sua autenticação.'; this.carregando = false; }
    });
  }
  pesquisar(): void { this.pagina = 0; this.carregar(); }
  mudarPagina(delta: number): void { this.pagina = Math.max(0, Math.min(this.totalPaginas - 1, this.pagina + delta)); this.carregar(); }
  novo(): void { this.editando = false; this.produtoSelecionado = null; this.form = this.novoProduto(); this.modal = 'produto'; this.limparMensagens(); }
  editar(produto: Produto): void {
    this.editando = true; this.produtoSelecionado = produto;
    this.form = { codigo: produto.codigo, descricao: produto.descricao, quantidade: produto.quantidade, valor: produto.valor, categoria: produto.categoria ?? '', unidade: produto.unidade, estoqueMinimo: produto.estoqueMinimo };
    this.modal = 'produto'; this.limparMensagens();
  }
  salvarProduto(): void {
    if (!this.form.codigo.trim() || !this.form.descricao.trim() || this.form.valor < 0 || this.form.estoqueMinimo < 0 || (!this.editando && this.form.quantidade < 0)) return;
    this.salvando = true; this.erro = '';
    const request = this.editando && this.produtoSelecionado ? { ...this.form, quantidade: this.produtoSelecionado.quantidade } : this.form;
    const action = this.editando && this.produtoSelecionado ? this.service.atualizar(this.produtoSelecionado.id, request) : this.service.salvar(request);
    action.subscribe({ next: () => { this.modal = null; this.salvando = false; this.sucesso = this.editando ? 'Produto atualizado.' : 'Produto cadastrado. Saldo inicial registrado no histórico.'; this.carregar(); }, error: err => { this.erro = err?.error?.message ?? 'Não foi possível salvar o produto.'; this.salvando = false; } });
  }
  abrirMovimento(produto: Produto): void { this.produtoSelecionado = produto; this.movimento = { tipo: 'ENTRADA', quantidade: 1, motivo: '', documentoReferencia: '' }; this.modal = 'movimento'; this.limparMensagens(); }
  registrarMovimento(): void {
    if (!this.produtoSelecionado || this.movimento.quantidade < 1 || !this.movimento.motivo.trim()) return;
    this.salvando = true; this.erro = '';
    this.service.movimentar(this.produtoSelecionado.id, this.movimento).subscribe({
      next: () => { this.modal = null; this.salvando = false; this.sucesso = 'Movimentação registrada e saldo atualizado.'; this.carregar(); },
      error: err => { this.erro = err?.error?.message ?? 'Não foi possível registrar a movimentação.'; this.salvando = false; }
    });
  }
  abrirHistorico(produto: Produto): void {
    this.produtoSelecionado = produto; this.historico = []; this.modal = 'historico';
    this.service.historico(produto.id).subscribe({ next: page => this.historico = page.content, error: err => this.erro = err?.error?.message ?? 'Falha ao carregar histórico.' });
  }
  desativar(produto: Produto): void {
    if (!confirm(`Deseja desativar o produto ${produto.descricao}? O histórico será preservado.`)) return;
    this.service.desativar(produto.id).subscribe({ next: () => { this.sucesso = 'Produto desativado.'; this.carregar(); }, error: err => this.erro = err?.error?.message ?? 'Não foi possível desativar o produto.' });
  }
  fecharModal(): void { this.modal = null; this.erro = ''; }
  limparMensagens(): void { this.erro = ''; this.sucesso = ''; }
  private novoProduto(): ProdutoRequest { return { codigo: '', descricao: '', quantidade: 0, valor: 0, categoria: '', unidade: 'UN', estoqueMinimo: 0 }; }
}
