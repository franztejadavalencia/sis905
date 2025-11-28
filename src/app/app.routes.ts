import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth-guard';
import { SqlLoginComponent } from './features/auth/sql-login/sql-login.component';
import { CorrelativosComponent } from './features/correlativos/correlativos.component';

export const routes: Routes = [
  {
    path: 'login',
    component: SqlLoginComponent,
  },
  {
    path: 'correlativos',
    component: CorrelativosComponent,
    canActivate: [AuthGuard],
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'correlativos', // inicio “normal” → si no hay sesión, el guard te manda a /login
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];

