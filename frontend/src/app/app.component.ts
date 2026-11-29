import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root', standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" routerLink="/"><span class="brand-mark">R</span><span>Real<span class="brand-light">Estoque</span><small>GESTÃO DE OFICINA</small></span></a>
        <div class="nav-label">MENU PRINCIPAL</div>
        <nav>
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}"><span>▦</span> Visão geral</a>
          <a routerLink="/estoque" routerLinkActive="active"><span>▤</span> Estoque</a>
          <a class="disabled-link" aria-disabled="true"><span>▣</span> Ordens de serviço <em>Em breve</em></a>
          <a class="disabled-link" aria-disabled="true"><span>♙</span> Clientes e veículos <em>Em breve</em></a>
          <a class="disabled-link" aria-disabled="true"><span>▧</span> Fornecedores <em>Em breve</em></a>
        </nav>
        <div class="sidebar-footer"><span class="avatar">AD</span><span><strong>Usuário autenticado</strong><small>Acesso seguro</small></span><button type="button" class="logout-button" (click)="sair()" aria-label="Sair do sistema">Sair ↗</button></div>
      </aside>
      <main class="main-area"><header class="topbar"><div><span class="eyebrow">OFICINA MECÂNICA</span><strong>Painel de gestão</strong></div><div class="topbar-right"><span class="status-dot"></span><span>Ambiente de desenvolvimento</span></div></header><section class="page-content"><router-outlet /></section></main>
    </div>
  `
})
export class AppComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  sair(): void { this.auth.logout(); void this.router.navigateByUrl('/login'); }
}
