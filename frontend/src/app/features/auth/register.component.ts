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
      <span class="login-eyebrow">CADASTRO DE USUÁRIO</span><h1>Criar sua conta</h1><p>Preencha os dados abaixo para criar seu usuário no sistema.</p>
      <form (ngSubmit)= "cadastrar()">
        <label>Usuário<input name="username" [(ngModel)]="username" autocomplete="username" required></label>
        <label>Senha<input name="password" type="password" [(ngModel)]="password" autocomplete="new-password" required></label>
        <label>Confirmar senha<input name="confirmPassword" type="password" [(ngModel)]="confirmPassword" autocomplete="new-password" required></label>
        <div class="login-error" *ngIf="erro">{{ erro }}</div>
        <button type="submit" [disabled]="carregando">{{ carregando ? 'Criando...' : 'Criar conta' }}</button>
      </form>
      <p class="login-foot-link">Já tem uma conta? <a routerLink="/login">Faça login aqui</a></p>
      <small class="login-foot">O cadastro cria usuário com perfil <strong>USER</strong> (sem privilégios de administrador).</small>
    </section></main>
  `,
  styles: [``]
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  username = ''; password = ''; confirmPassword = ''; erro = ''; carregando = false;

  cadastrar(): void {
    if (!this.username.trim() || !this.password || !this.confirmPassword) {
      this.erro = 'Preencha todos os campos.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.erro = 'As senhas não coincidem.';
      return;
    }
    if (this.password.length < 8) {
      this.erro = 'A senha deve ter pelo menos 8 caracteres.';
      return;
    }
    this.carregando = true; this.erro = '';
    this.auth.registro(this.username.trim(), this.password).subscribe({
      next: () => { this.carregando = false; void this.router.navigateByUrl('/login'); },
      error: err => { this.erro = err?.error?.message ?? 'Erro ao cadastrar. Tente novamente.'; this.carregando = false; }
    });
  }
}