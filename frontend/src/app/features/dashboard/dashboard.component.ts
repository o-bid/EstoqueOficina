import { Component, inject, OnInit } from '@angular/core';
import { DashboardService, DashboardStats } from '../../core/services/dashboard.service';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true, imports: [RouterLink],
  template: `
    <header class="page-header">
      <div class="header-content">
        <span class="eyebrow">RESUMO OPERACIONAL</span>
        <h1>Visão geral</h1>
        <p>Acompanhe os principais indicadores da sua oficina em tempo real.</p>
      </div>
      <a class="btn btn-primary" routerLink="/estoque">Acessar estoque <span>→</span></a>
    </header>
    <div class="stats-grid">
      <article class="stat-card primary">
        <div class="stat-icon">📦</div>
        <div class="stat-info">
          <span class="stat-label">Produtos cadastrados</span>
          <strong class="stat-value">{{ stats?.produtos ?? 0 }}</strong>
          <small class="stat-sub">{{ stats?.produtos === 0 ? 'Sem produtos cadastrados' : 'Produtos no sistema' }}</small>
        </div>
        <div class="stat-trend neutral">Sem dados</div>
      </article>
      <article class="stat-card warning">
        <div class="stat-icon">⚠️</div>
        <div class="stat-info">
          <span class="stat-label">Estoque baixo</span>
          <strong class="stat-value">{{ stats?.estoqueBaixo ?? 0 }}</strong>
          <small class="stat-sub">Itens abaixo do mínimo</small>
        </div>
        <div class="stat-trend danger">{{ stats?.estoqueBaixo! > 0 ? 'Atenção necessária' : 'Tudo ok' }}</div>
      </article>
      <article class="stat-card info">
        <div class="stat-icon">🔧</div>
        <div class="stat-info">
          <span class="stat-label">Ordens ativas</span>
          <strong class="stat-value">{{ stats?.ordensAtivas ?? 0 }}</strong>
          <small class="stat-sub">Em andamento</small>
        </div>
        <div class="stat-trend neutral">{{ stats?.ordensAtivas === 0 ? 'Sem dados' : 'Atualizado' }}</div>
      </article>
      <article class="stat-card success">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <span class="stat-label">Serviços concluídos</span>
          <strong class="stat-value">{{ stats?.servicosConcluidos ?? 0 }}</strong>
          <small class="stat-sub">Este mês</small>
        </div>
        <div class="stat-trend neutral">{{ stats?.servicosConcluidos === 0 ? 'Sem dados' : 'Atualizado' }}</div>
      </article>
    </div>
`,
  styles: [`
    :host { display: block; }
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 1px solid #e2e8f0;
    }
    .header-content .eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.2px;
      color: #64748b;
      text-transform: uppercase;
      display: block;
      margin-bottom: 6px;
    }
    .header-content h1 {
      font-size: 28px;
      font-weight: 800;
      color: #0f172a;
      margin: 0 0 8px 0;
      letter-spacing: -0.5px;
    }
    .header-content p {
      font-size: 14px;
      color: #64748b;
      margin: 0;
      line-height: 1.5;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }
    .stat-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      transition: all 0.2s;
    }
    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px -12px rgba(0, 0, 0, 0.1);
      border-color: #cbd5e1;
    }
    .stat-card.primary { border-top: 4px solid #2563eb; }
    .stat-card.warning { border-top: 4px solid #f59e0b; }
    .stat-card.info { border-top: 4px solid #0ea5e9; }
    .stat-card.success { border-top: 4px solid #10b981; }
    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: grid;
      place-items: center;
      font-size: 24px;
      flex-shrink: 0;
    }
    .stat-card.primary .stat-icon { background: #dbeafe; color: #2563eb; }
    .stat-card.warning .stat-icon { background: #fef3c7; color: #f59e0b; }
    .stat-card.info .stat-icon { background: #e0f2fe; color: #0ea5e9; }
    .stat-card.success .stat-icon { background: #d1fae5; color: #10b981; }
    .stat-info { flex: 1; }
    .stat-label {
      font-size: 12px;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      display: block;
      margin-bottom: 6px;
    }
    .stat-value {
      font-size: 32px;
      font-weight: 800;
      color: #0f172a;
      display: block;
      line-height: 1;
      margin-bottom: 4px;
    }
    .stat-sub {
      font-size: 13px;
      color: #64748b;
      display: block;
    }
    .stat-trend {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 20px;
      background: #f1f5f9;
      color: #64748b;
      white-space: nowrap;
    }
    .stat-trend.danger { background: #fef2f2; color: #dc2626; }
    .stat-trend.neutral { background: #f1f5f9; color: #64748b; }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px 20px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.15s;
    }
    .btn-primary {
      background: #2563eb;
      color: #ffffff;
    }
    .btn-primary:hover {
      background: #1d4ed8;
    }
  `]
})
export class DashboardComponent implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  stats?: DashboardStats;

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (data) => { this.stats = data; },
      error: () => { this.stats = { produtos: 0, estoqueBaixo: 0, ordensAtivas: 0, servicosConcluidos: 0 }; }
    });
  }
}
