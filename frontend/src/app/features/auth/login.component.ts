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
    </section></main>
  `,
  styles: [`:host{display:block}.login-shell{position:fixed;inset:0;z-index:1000;min-height:100vh;background:#f3f6fb;display:grid;place-items:center;padding:24px;font-family:'DM Sans',sans-serif}.login-card{background:#fff;border:1px solid #e7ecf3;border-radius:15px;padding:36px;width:min(420px,100%);box-shadow:0 15px 50px #20314c12}.login-brand{display:flex;align-items:center;gap:12px;margin-bottom:42px;color:#17243a}.login-mark{width:42px;height:42px;border-radius:12px;background:#2563eb;color:#fff;display:grid;place-items:center;font:800 22px Manrope}.login-brand strong{font:800 19px Manrope;display:block}.login-brand small{font-size:9px;letter-spacing:1.5px;color:#8492a7}.login-eyebrow{font-size:10px;letter-spacing:1.4px;font-weight:700;color:#71819a}.login-card h1{font:800 25px Manrope;color:#17243a;margin:8px 0}.login-card p{font-size:12px;color:#7b879a;line-height:1.6;margin:0 0 25px}.login-card form{display:grid;gap:15px}.login-card label{display:grid;gap:7px;font-size:11px;font-weight:700;color:#4b5a70}.login-card input{height:43px;border:1px solid #dce3ed;border-radius:7px;padding:0 12px;font:13px 'DM Sans'}.login-card button{height:44px;background:#2563eb;border:0;border-radius:7px;color:#fff;font:700 12px 'DM Sans';cursor:pointer}.login-card button:disabled{opacity:.6}.login-error{background:#fff0ef;color:#b43b32;border-radius:6px;padding:10px;font-size:11px}.login-foot{display:block;text-align:center;color:#9aa4b3;font-size:10px;margin-top:24px}`]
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
