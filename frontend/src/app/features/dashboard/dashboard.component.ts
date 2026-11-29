import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true, imports: [RouterLink],
  template: `
    <div class="page-heading"><div><span class="eyebrow">RESUMO OPERACIONAL</span><h1>Visão geral</h1><p>Acompanhe os principais indicadores da sua oficina.</p></div><a class="primary-button" routerLink="/estoque">Acessar estoque <span>→</span></a></div>
    <div class="notice"><span class="notice-icon">i</span><div><strong>Primeira etapa de implantação</strong><p>Esta interface é a base visual do novo frontend Angular. Os indicadores serão conectados às APIs reais nas próximas entregas.</p></div></div>
    <div class="metric-grid"><article class="metric-card"><span>Produtos cadastrados</span><strong>—</strong><small>Integração pendente</small></article><article class="metric-card"><span>Itens com estoque baixo</span><strong>—</strong><small>Integração pendente</small></article><article class="metric-card"><span>Ordens em andamento</span><strong>—</strong><small>Módulo em planejamento</small></article><article class="metric-card"><span>Serviços concluídos</span><strong>—</strong><small>Módulo em planejamento</small></article></div>
    <div class="content-card"><div class="card-heading"><div><h2>Comece pelo estoque</h2><p>Organize peças, insumos e movimentações da oficina.</p></div><span class="tag">MÓDULO PRIORITÁRIO</span></div><a class="text-link" routerLink="/estoque">Abrir módulo de estoque <span>→</span></a></div>
  `
})
export class DashboardComponent {}
