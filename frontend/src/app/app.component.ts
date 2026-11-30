import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root', standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shadow-overlay" (click)="fecharSidebar()" [class.visible]="sidebarOpen()"></div>
    <div class="app-shell">
      <aside class="sidebar" [class.open]="sidebarOpen()">
        <button class="mobile-menu-toggle" (click)="fecharSidebar()" aria-label="Fechar menu">✕</button>
        <a class="brand" routerLink="/"><span class="brand-mark">R</span><div class="brand-text"><strong>Real<span class="brand-light">Estoque</span></strong><small>GESTÃO DE OFICINA</small></div></a>
        <div class="nav-label">MENU PRINCIPAL</div>
        <nav>
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="fecharSidebar()"><span>▦</span> Visão geral</a>
          <a routerLink="/estoque" routerLinkActive="active" (click)="fecharSidebar()"><span>▤</span> Estoque</a>
          <a routerLink="/clientes" routerLinkActive="active" (click)="fecharSidebar()"><span>♙</span> Clientes</a>
          <a routerLink="/veiculos" routerLinkActive="active" (click)="fecharSidebar()"><span>🚗</span> Veículos</a>
          <a routerLink="/fornecedores" routerLinkActive="active" (click)="fecharSidebar()"><span>▧</span> Fornecedores</a>
          <a routerLink="/os" routerLinkActive="active" (click)="fecharSidebar()"><span>▣</span> Ordens de serviço</a>
        </nav>
        <div class="sidebar-footer">
          <div class="sidebar-user">
            <span class="avatar">{{ usuarioIniciais() }}</span>
            <div class="user-info">
              <strong>{{ usuarioLogado() }}</strong>
              <small>{{ usuarioRole() }}</small>
            </div>
          </div>
          <button type="button" class="logout-button" (click)="sair()" aria-label="Sair do sistema">Sair</button>
        </div>
      </aside>
      <main class="main-area">
        <header class="topbar">
          <div class="topbar-left">
            <button class="mobile-menu-toggle" (click)="abrirSidebar()" aria-label="Abrir menu">☰</button>
            <div class="topbar-info">
              <span class="eyebrow">OFICINA MECÂNICA</span>
              <strong>Painel de gestão</strong>
            </div>
          </div>
          <div class="topbar-right">
            <div class="status-indicator">
              <span class="status-dot"></span>
              <span>Sistema online</span>
            </div>
          </div>
        </header>
        <section class="page-content"><router-outlet /></section>
      </main>
    </div>
  `,
  styles: [`
    .app-shadow-overlay { position: fixed; inset: 0; z-index: 90; background: rgba(0,0,0,0.3); display: none; backdrop-filter: blur(2px); }
    .app-shadow-overlay.visible { display: block; }
    .mobile-menu-toggle { display: none; background: none; border: none; color: var(--text-secondary); cursor: pointer; font-size: 20px; width: 40px; height: 40px; border-radius: var(--radius); }
    .mobile-menu-toggle:hover { background: #f1f5f9; }
    @media (max-width: 768px) {
      .mobile-menu-toggle { display: block; }
      .sidebar { position: fixed; left: 0; top: 0; bottom: 0; z-index: 200; transform: translateX(-100%); box-shadow: var(--shadow-lg); transition: var(--transition); }
      .sidebar.open { transform: translateX(0); }
      .app-shadow-overlay.visible { display: block; }
    }
  `]
})
export class AppComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  sidebarOpen = signal(false);
  usuarioLogado = signal<string>('Usuário');
  usuarioRole = signal<string>('ACESSO');

  constructor() {
    const user = this.auth.getUsername();
    if (user) {
      this.usuarioLogado.set(user.charAt(0).toUpperCase() + user.slice(1));
    }
    this.usuarioRole.set(this.auth.autenticado() ? 'Usuário autenticado' : 'Não autenticado');
  }

  usuarioIniciais(): string {
    const user = this.auth.getUsername();
    if (!user) return 'AD';
    return user.split(' ').map(p => p.charAt(0).toUpperCase()).slice(0, 2).join('');
  }

  abrirSidebar(): void { this.sidebarOpen.set(true); }
  fecharSidebar(): void { this.sidebarOpen.set(false); }

  sair(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
