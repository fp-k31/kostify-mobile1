import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter, Routes } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';

// 1. Definisikan rute pemetaan URL ke komponen halaman kamu
const routes: Routes = [
  {
    path: '',
    redirectTo: 'admin/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'admin/dashboard',
    loadComponent: () => import('./app/pages/admin-dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage)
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
  }
];

// 2. Bootstrap aplikasi dengan memasukkan routing yang sudah kita buat
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes), // 👈 Kita masukkan array routes ke sini
    provideIonicAngular(),
  ],
}).catch((err) => console.error(err));