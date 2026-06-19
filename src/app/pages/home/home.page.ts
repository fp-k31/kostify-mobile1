import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';

import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { NotificationBadgeService } from '../../services/notification-badge.service';

@Component({
  standalone: false,
  selector: 'app-home',  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {
  user: any = null;
  units: any[] = [];
  bookings: any[] = [];
  billings: any[] = [];
  histories: any[] = [];
  notificationCount = 0;

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private notificationBadge: NotificationBadgeService
  ) {}

  ngOnInit(): void {
    this.notificationBadge.count$.subscribe((count) => this.notificationCount = count);
    this.notificationBadge.refresh();
    this.refreshUserAndData();
  }
  ionViewWillEnter(): void {
    this.notificationBadge.refresh();
    this.refreshUserAndData();
  }

  refreshUserAndData(): void {
    this.user = this.auth.getUser();
    this.loadData();
  }

  load(ev?: any): void {
    this.loadData();
    setTimeout(() => ev?.target?.complete(), 500);
  }

  loadData(): void {
    const t = Date.now();
    this.http.get<any>(`${environment.apiUrl}/units?_=${t}`).subscribe({ next: (res) => this.units = res.units || res.data || [], error: () => this.units = [] });
    this.http.get<any>(`${environment.apiUrl}/bookings?_=${t}`).subscribe({ next: (res) => this.bookings = res.bookings || res.data || [], error: () => this.bookings = [] });
    this.http.get<any>(`${environment.apiUrl}/billings?_=${t}`).subscribe({ next: (res) => this.billings = res.billings || res.data || [], error: () => this.billings = [] });
    this.http.get<any>(`${environment.apiUrl}/history?_=${t}`).subscribe({ next: (res) => this.histories = res.histories || res.data || [], error: () => this.histories = [] });
  }

  get avatarText(): string { return (this.user?.name || 'KF').substring(0, 2).toUpperCase(); }
  get greeting(): string {
    const hour = new Date().getHours();
    if (hour < 11) return 'Selamat Pagi,';
    if (hour < 15) return 'Selamat Siang,';
    if (hour < 18) return 'Selamat Sore,';
    return 'Selamat Malam,';
  }
  available(): number { return this.units.filter((item) => (item.display_status || item.status) === 'available').length; }
  bookingTotal(): number { return this.bookings.length; }
  activeBillings(): number { return this.billings.filter((item) => item.status !== 'paid').length; }
  unpaidTotal(): number { return this.billings.filter((item) => item.status !== 'paid').reduce((total, item) => total + Number(item.total_amount || item.amount || 0), 0); }
  formatRupiah(value: number): string { return this.rupiah(value); }
  rupiah(value: number): string { return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value || 0); }
}
