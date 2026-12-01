
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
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

        <span class="login-eyebrow">ACESSO AO SISTEMA</span>

        <h1>Bem-vindo de volta</h1>

        <p>
          Entre com suas credenciais para acessar a gestão da oficina.
        </p>

        <form (ngSubmit)="entrar()" #loginForm="ngForm">

          <label for="username">Usuário</label>
          <input
            id="username"
            name="username"
            type="text"
            [(ngModel)]="username"
            autocomplete="username"
            placeholder="Digite seu usuário"
            required
          />

          <label for="password">Senha</label>
          <input
            id="password"
            name="password"
            type="password"
            [(ngModel)]="password"
            autocomplete="current-password"
            placeholder="Digite sua senha"
            required
          />

          <div class="login-error" *ngIf="erro" role="alert">
            {{ erro }}
          </div>

          <button
            type="submit"
            [disabled]="carregando || loginForm.invalid"
          >
            {{ carregando ? 'Entrando...' : 'Entrar no sistema' }}
          </button>

        </form>

        <small class="login-foot">
          Acesso restrito a usuários autorizados.
        </small>

        <p class="login-foot-link">
          Não tem uma conta?
          <a
            href="/cadastro"
            routerLink="/cadastro"
            (click)="irParaCadastro($event)"
          >
            Cadastre-se aqui
          </a>
        </p>

      </section>
    </main>
  `,
  styles: [``]
})
export class LoginComponent {

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  password = '';
  erro = '';
  carregando = false;

  irParaCadastro(event: Event): void {
    event.preventDefault();

    void this.router.navigate(['/cadastro']).then(navegou => {
      if (!navegou) {
        this.erro = 'Não foi possível abrir a página de cadastro.';
      }
    });
  }
  entrar(): void {

    if (this.carregando) return;

    if (!this.username.trim() || !this.password) {
      this.erro = 'Preencha o usuário e a senha.';
      return;
    }

    this.carregando = true;
    this.erro = '';

    this.auth.login(
        this.username.trim(),
        this.password
    ).subscribe({

      next: () => {
        this.carregando = false;

        void this.router.navigateByUrl('/').then(navegou => {
          if (!navegou) {
            this.erro = 'Não foi possível acessar o sistema.';
          }
        });
      },

      error: (err) => {
        console.error('Erro ao realizar login:', err);

        this.erro =
            err?.error?.message ??
            'Usuário ou senha inválidos. Verifique também se a API está disponível.';

        this.carregando = false;
      }

    });
  }
}
