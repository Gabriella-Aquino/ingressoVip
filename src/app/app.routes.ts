import { Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';
import { TarefasComponent } from './components/tarefas-component/tarefas-component';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'tarefas', component: TarefasComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
