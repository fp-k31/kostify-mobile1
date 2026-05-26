import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tabs',
    loadComponent: () => import('./tabs.page').then(m => m.TabsPage),
    children: [
      { path: 'dashboard', loadComponent: () => import('../pages/admin-dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage) },
      { path: 'bookings', loadComponent: () => import('../pages/admin-bookings/admin-bookings.page').then(m => m.AdminBookingsPage) },
      { path: 'complaints', loadComponent: () => import('../pages/admin-complaints/admin-complaints.page').then(m => m.AdminComplaintsPage) },
      { path: 'billing', loadComponent: () => import('../pages/admin-billing/admin-billing.page').then(m => m.AdminBillingPage) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: 'tabs/dashboard', pathMatch: 'full' }
];