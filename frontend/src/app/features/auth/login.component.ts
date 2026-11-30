import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true, imports: [CommonModule, FormsModule],
  template: `
    <main class="login-shell"><section class="login-card">
      <div class="login-brand"><span class="login-mark">R</span><div><strong>RealEstoque</strong><small>GESTÃO DE OFICINA</small></div></div>
      <span class="login-eyebrow">ACESSO AO SISTEMA</span><h1>Bem-vindo de volta</h1><p>Entre com suas credenciais para acessar a gestão da oficina.</p>
      <form (ngSubmit)="entrar()"><label>Usuário<input name="username" [(ngModel)]="username" autocomplete="username" required></label><label>Senha<input name="password" type="password" [(ngModel)]="password" autocomplete="current-password" required></label>
      <div class="login-error" *ngIf="erro">{{ erro }}</div><button type="submit" [disabled]="carregando">{{ carregando ? 'Entrando...' : 'Entrar no sistema' }}</button></form>
      <small class="login-foot">Acesso restrito a usuários autorizados.</small>
      <p class="login-foot-link">Não tem uma conta? <a routerLink="/cadastro">Cadastre-se aqui</a></p>
    </section></main>
  `,
  styles: [``]
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  username = ''; password = ''; erro = ''; carregando = false;
  entrar(): void {
    if (!this.username.trim() || !this.password) return;
    this.carregando = true; this.erro = '';
    this.auth.login(this.username.trim(), this.password).subscribe({
      next: () => { this.carregando = false; void this.router.navigateByUrl('/'); },
      error: err => { this.erro = err?.error?.message ?? 'Usuário ou senha inválidos. Verifique também se a API está disponível.'; this.carregando = false; }
    });
  }
}
