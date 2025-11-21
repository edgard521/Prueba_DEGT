import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';

import { Pantalla1Component } from './pages/pantalla1/pantalla1.component';
import { Pantalla2Component } from './pages/pantalla2/pantalla2.component';
import { Pantalla3Component } from './pages/pantalla3/pantalla3.component';

export const routes: Routes = [
  // LOGIN
  { path: 'login', component: LoginComponent },

  // DASHBOARD
  { path: 'dashboard', component: DashboardComponent },

  // PANTALLAS
  { path: 'pantalla1', component: Pantalla1Component },
  { path: 'pantalla2', component: Pantalla2Component },
  { path: 'pantalla3', component: Pantalla3Component },

  // RUTA POR DEFECTO
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  // CUALQUIER OTRA COSA → LOGIN
  { path: '**', redirectTo: '/login' }
];
