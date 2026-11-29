import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { EstoqueComponent } from './features/estoque/estoque.component';
import { LoginComponent } from './features/auth/login.component';
import { authGuard } from './core/services/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Entrar | RealEstoque' },
  { path: '', component: DashboardComponent, canActivate: [authGuard], title: 'Visão geral | RealEstoque' },
  { path: 'estoque', component: EstoqueComponent, canActivate: [authGuard], title: 'Estoque | RealEstoque' },
  { path: '**', redirectTo: '' }
];
