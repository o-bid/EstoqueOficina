
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  template: `
    <main class="login-shell">
      <section class="login-card">

        <div class="login-brand">
          <span class="login-mark">R</span>
          <div>
            <strong>RealEstoque</strong>
            <small>GESTÃO DE OFICINA</small>
          </div>
        </div>

        <span class="login-eyebrow">CADASTRO DE USUÁRIO</span>

        <h1>Criar sua conta</h1>

        <p>
          Preencha os dados abaixo para criar seu usuário no sistema.
        </p>

        <form (ngSubmit)="cadastrar()" #registerForm="ngForm">

          <label for="username">Usuário</label>
          <input
            id="username"
            type="text"
            name="username"
            [(ngModel)]="username"
            autocomplete="username"
            placeholder="Digite seu usuário"
            required
          />

          <label for="password">Senha</label>
          <input
            id="password"
            type="password"
            name="password"
            [(ngModel)]="password"
            autocomplete="new-password"
            placeholder="Mínimo de 8 caracteres"
            minlength="8"
            required
          />

          <label for="confirmPassword">Confirmar senha</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            [(ngModel)]="confirmPassword"
            autocomplete="new-password"
            placeholder="Repita sua senha"
            required
          />

          <div class="login-error" *ngIf="erro" role="alert">
            {{ erro }}
          </div>

          <button
            type="submit"
            [disabled]="carregando || registerForm.invalid"
          >
            {{ carregando ? 'Criando...' : 'Criar conta' }}
          </button>

        </form>

        <p class="login-foot-link">
          Já tem uma conta?
          <a
            href="/login"
            routerLink="/login"
          >
            Faça login aqui
          </a>
        </p>

        <small class="login-foot">
          O cadastro cria usuário com perfil
          <strong>USER</strong>
          (sem privilégios de administrador).
        </small>

      </section>
    </main>
  `,
  styles: [``]
})
export class RegisterComponent {

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  password = '';
  confirmPassword = '';
  erro = '';
  carregando = false;

  cadastrar(): void {

    if (this.carregando) return;

    if (
        !this.username.trim() ||
        !this.password ||
        !this.confirmPassword
    ) {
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

    this.carregando = true;
    this.erro = '';

    this.auth.registro(
        this.username.trim(),
        this.password
    ).subscribe({

      next: () => {
        this.carregando = false;

        void this.router.navigateByUrl('/login').then(navegou => {
          if (!navegou) {
            this.erro = 'Cadastro realizado, mas não foi possível abrir a tela de login.';
          }
        });
      },

      error: (err) => {
        console.error('Erro ao cadastrar usuário:', err);

        this.erro =
            err?.error?.message ??
            'Erro ao cadastrar. Verifique se a API está disponível e tente novamente.';

        this.carregando = false;
      }

    });
  }
}
