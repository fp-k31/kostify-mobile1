import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule, RouterLink, RouterLinkActive, RouterOutlet, CommonModule]
})
export class AppComponent {
  public appPages = [
    { title: 'Dashboard Utama',        url: '/admin/dashboard', icon: 'home-outline' },
    { title: 'Manajemen Pembayaran',   url: '/admin/billing',   icon: 'card-outline' },
    { title: 'Data Booking Ruko',      url: '/admin/bookings',  icon: 'calendar-outline' },
    { title: 'Komplain & Maintenance', url: '/admin/complaints', icon: 'construct-outline' },
  ];
  constructor() {}
}