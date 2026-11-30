import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LoginComponent } from './features/auth/login.component';
import { RegisterComponent } from './features/auth/register.component';
import { authGuard } from './core/services/auth.guard';
import { ProdutoListComponent } from './features/estoque/produto-list.component';
import { ProdutoFormComponent } from './features/estoque/produto-form.component';
import { MovimentacaoComponent } from './features/estoque/movimentacao.component';
import { ClientesComponent } from './features/clientes/clientes.component';
import { VeiculosComponent } from './features/veiculos/veiculos.component';
import { FornecedoresComponent } from './features/fornecedores/fornecedores.component';
import { OrdensServicoComponent } from './features/ordens-servico/ordens-servico.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Entrar | RealEstoque' },
  { path: 'cadastro', component: RegisterComponent, title: 'Cadastro | RealEstoque' },
  { path: '', component: DashboardComponent, canActivate: [authGuard], title: 'Visão geral | RealEstoque' },
  { path: 'estoque', component: ProdutoListComponent, canActivate: [authGuard], title: 'Estoque | RealEstoque' },
  { path: 'estoque/novo', component: ProdutoFormComponent, canActivate: [authGuard], title: 'Novo produto | RealEstoque' },
  { path: 'estoque/editar/:id', component: ProdutoFormComponent, canActivate: [authGuard], title: 'Editar produto | RealEstoque' },
  { path: 'estoque/movimentacao', component: MovimentacaoComponent, canActivate: [authGuard], title: 'Movimentar estoque | RealEstoque' },
  { path: 'clientes', component: ClientesComponent, canActivate: [authGuard], title: 'Clientes | RealEstoque' },
  { path: 'clientes/novo', component: ProdutoFormComponent, canActivate: [authGuard], title: 'Novo cliente | RealEstoque' },
  { path: 'veiculos', component: VeiculosComponent, canActivate: [authGuard], title: 'Veículos | RealEstoque' },
  { path: 'veiculos/novo', component: ProdutoFormComponent, canActivate: [authGuard], title: 'Novo veículo | RealEstoque' },
  { path: 'fornecedores', component: FornecedoresComponent, canActivate: [authGuard], title: 'Fornecedores | RealEstoque' },
  { path: 'fornecedores/novo', component: ProdutoFormComponent, canActivate: [authGuard], title: 'Novo fornecedor | RealEstoque' },
  { path: 'os', component: OrdensServicoComponent, canActivate: [authGuard], title: 'Ordens de Serviço | RealEstoque' },
  { path: 'os/novo', component: OrdensServicoComponent, canActivate: [authGuard], title: 'Nova OS | RealEstoque' },
  { path: '**', redirectTo: '' }
];
