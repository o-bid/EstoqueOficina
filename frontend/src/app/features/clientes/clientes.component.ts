import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../core/services/cliente.service';
import { Cliente } from '../../core/services/cliente.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="module-page">
      <header class="page-header">
        <a class="btn-voltar" routerLink="/">← Voltar</a>
        <div>
          <span class="eyebrow">CADASTRO DE CLIENTES</span>
          <h1>Clientes</h1>
        </div>
      </header>

      <div class="toolbar">
        <input type="text" placeholder="Buscar cliente..." />
        <button class="btn-primary" routerLink="/clientes/novo">+ Novo cliente</button>
      </div>

      @if (carregando()) {
        <div class="loading">Carregando clientes...</div>
      } @else if (erro()) {
        <div class="alert-error">{{ erro() }}</div>
      } @else {
        <table class="data-table">
          <thead>
            <tr>
              <th>CNPJ/CPF</th>
              <th>Razão Social</th>
              <th>Endereço</th>
              <th>Cidade/UF</th>
              <th>Telefone</th>
              <th class="actions">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (c of clientes(); track c.id) {
              <tr>
                <td>{{ c.cnpjCpf }}</td>
                <td>{{ c.razaoSocial }}</td>
                <td>{{ c.endereco || '-' }}</td>
                <td>{{ c.municipio || '-' }}/{{ c.uf || '-' }}</td>
                <td>{{ c.fone || '-' }}</td>
                <td class="actions">
                  <button class="btn-icon" title="Editar">✏️</button>
                  <button class="btn-icon btn-delete" (click)="excluir(c.id!)" title="Excluir">🗑️</button>
                </td>
              </tr>
            }
            @if (clientes().length === 0) {
              <tr><td colspan="6" class="empty">Nenhum cliente cadastrado.</td></tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
  styles: [`
    .module-page { padding: 24px; max-width: 1000px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    .page-header div { display: flex; flex-direction: column; gap: 4px; }
    .eyebrow { font-size: 11px; letter-spacing: 1.4px; font-weight: 700; color: #71819a; text-transform: uppercase; }
    h1 { font-size: 24px; font-weight: 700; color: #17243a; margin: 0; }
    .btn-voltar { color: #2563eb; text-decoration: none; font-size: 13px; font-weight: 500; }
    .btn-voltar:hover { text-decoration: underline; }
    .toolbar { display: flex; gap: 12px; margin-bottom: 20px; align-items: center; flex-wrap: wrap; }
    .toolbar input { flex: 1; min-width: 250px; height: 40px; border: 1px solid #dce3ed; border-radius: 6px; padding: 0 12px; font-size: 13px; }
    .data-table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e7ecf3; border-radius: 10px; overflow: hidden; }
    .data-table th { background: #f8fafc; font-size: 11px; font-weight: 700; color: #7b879a; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 16px; text-align: left; border-bottom: 1px solid #f1f5f9; }
    .data-table td { padding: 12px 16px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #17243a; }
    .data-table tbody tr:hover { background: #f8fafc; }
    .actions { text-align: center; white-space: nowrap; }
    .btn-icon { background: none; border: 1px solid #dce3ed; border-radius: 6px; width: 34px; height: 34px; cursor: pointer; font-size: 16px; display: inline-flex; align-items: center; justify-content: center; margin: 0 2px; }
    .btn-icon:hover { background: #f1f5f9; }
    .btn-icon.btn-delete { color: #b43b32; border-color: #fecaca; }
    .btn-primary { background: #2563eb; color: #fff; border: none; padding: 10px 20px; border-radius: 7px; font-weight: 600; font-size: 13px; cursor: pointer; text-decoration: none; display: inline-block; }
    .btn-primary:hover { background: #1d4ed8; }
    .empty { text-align: center; padding: 40px; color: #7b879a; }
    .loading { color: #7b879a; font-style: italic; }
    .alert-error { background: #fff0ef; color: #b43b32; border-radius: 6px; padding: 12px; margin-top: 16px; font-size: 13px; }
  `]
})
export class ClientesComponent {
  private readonly clienteService = inject(ClienteService);

  clientes = signal<Cliente[]>([]);
  carregando = signal(false);
  erro = signal<string>('');

  constructor() {
    this.carregar();
  }

  carregar(): void {
    this.carregando.set(true);
    this.erro.set('');
    this.clienteService.listar().subscribe({
      next: (data) => { this.clientes.set(data); this.carregando.set(false); },
      error: () => { this.erro.set('Erro ao carregar clientes.'); this.carregando.set(false); }
    });
  }

  excluir(id: number): void {
    if (confirm('Excluir este cliente?')) {
      this.clienteService.deletar(id).subscribe({
        next: () => this.carregar(),
        error: () => this.erro.set('Erro ao excluir cliente.')
      });
    }
  }
}