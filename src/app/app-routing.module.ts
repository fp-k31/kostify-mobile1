import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'admin-dashboard',
    pathMatch: 'full'
  },
  {
    path: 'admin-dashboard',
    loadComponent: () => import('./pages/admin-dashboard/admin-dashboard.page').then( m => m.AdminDashboardPage)
  },
  {
    path: 'admin-units',
    loadComponent: () => import('./pages/admin-units/admin-units.page').then( m => m.AdminUnitsPage)
  },
  {
    path: 'admin-bookings',
    loadComponent: () => import('./pages/admin-bookings/admin-bookings.page').then( m => m.AdminBookingsPage)
  },
  {
    path: 'admin-billing',
    loadComponent: () => import('./pages/admin-billing/admin-billing.page').then( m => m.AdminBillingPage)
  },
  {
    path: 'admin-complaints',
    loadComponent: () => import('./pages/admin-complaints/admin-complaints.page').then( m => m.AdminComplaintsPage)
  },
  {
    path: 'admin-maintenances',
    loadComponent: () => import('./pages/admin-maintenances/admin-maintenances.page').then( m => m.AdminMaintenancesPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }