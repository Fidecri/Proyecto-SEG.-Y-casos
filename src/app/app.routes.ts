import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'hojas-viaje',
    canActivate: [authGuard],
    loadComponent: () => import('./components/hoja-viaje-list/hoja-viaje-list.component').then(m => m.HojaViajeListComponent)
  },
  {
    path: 'hojas-viaje/nueva',
    canActivate: [authGuard],
    loadComponent: () => import('./components/hoja-viaje-form/hoja-viaje-form.component').then(m => m.HojaViajeFormComponent)
  },
  {
    path: 'hojas-viaje/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./components/hoja-viaje-detail/hoja-viaje-detail.component').then(m => m.HojaViajeDetailComponent)
  },
  {
    path: 'preliquidaciones',
    canActivate: [authGuard],
    loadComponent: () => import('./components/preliquidacion-list/preliquidacion-list.component').then(m => m.PreliquidacionListComponent)
  },
  {
    path: 'preliquidaciones/nueva',
    canActivate: [authGuard],
    loadComponent: () => import('./components/preliquidacion-form/preliquidacion-form.component').then(m => m.PreliquidacionFormComponent)
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
