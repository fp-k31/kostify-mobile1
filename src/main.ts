import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter, Routes } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';

// Rute lengkap DWELLFLOW Admin Dashboard
const routes: Routes = [
  { path: '', redirectTo: 'admin/dashboard', pathMatch: 'full' },
  {
    path: 'admin/dashboard',
    loadComponent: () => import('./app/pages/admin-dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage)
  },
  {
    path: 'admin/units',
    loadComponent: () => import('./app/pages/admin-units/admin-units.page').then(m => m.AdminUnitsPage)
  },
  {
    path: 'admin/tenants',
    loadComponent: () => import('./app/pages/admin-tenants/admin-tenants.page').then(m => m.AdminTenantsPage)
  },
  {
    path: 'admin/bookings',
    loadComponent: () => import('./app/pages/admin-bookings/admin-bookings.page').then(m => m.AdminBookingsPage)
  },
  {
    path: 'admin/billing',
    loadComponent: () => import('./app/pages/admin-billing/admin-billing.page').then(m => m.AdminBillingPage)
  },
  {
    path: 'admin/complaints',
    loadComponent: () => import('./app/pages/admin-complaints/admin-complaints.page').then(m => m.AdminComplaintsPage)
  },
  // Wildcard: redirect semua rute tidak dikenal ke dashboard
  { path: '**', redirectTo: 'admin/dashboard' }
];

// Bootstrap aplikasi standalone
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideIonicAngular(),
  ],
}).catch((err) => console.error(err));