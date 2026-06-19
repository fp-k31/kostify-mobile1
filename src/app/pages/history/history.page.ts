import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { AppPageHeaderComponent } from '../../components/app-page-header/app-page-header.component';
import { NotificationBadgeService } from '../../services/notification-badge.service';

@Component({
  standalone: false,
  selector: 'app-histori',  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss']
})
export class HistoryPage implements OnInit {
  user: any;
  histories: any[] = [];

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private notificationBadge: NotificationBadgeService
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getUser();
    this.notificationBadge.markSeen();
    this.loadHistories();
  }

  ionViewWillEnter(): void {
    this.user = this.auth.getUser();
    this.notificationBadge.markSeen();
    this.loadHistories();
  }

  get avatarText(): string {
    return (this.user?.name || 'KF').substring(0, 2).toUpperCase();
  }

  get total(): number { return this.histories.length; }
  get bookingTotal(): number { return this.countModule('booking'); }
  get paymentTotal(): number { return this.countModule('payment'); }
  get supportTotal(): number { return this.histories.filter(x => ['complaint', 'maintenance', 'perbaikan'].includes((x.module || '').toLowerCase())).length; }

  loadHistories(): void {
    this.http.get<any>(`${environment.apiUrl}/history`).subscribe({
      next: res => this.histories = res.histories || res.data || [],
      error: () => this.histories = []
    });
  }

  private countModule(module: string): number {
    return this.histories.filter(x => (x.module || '').toLowerCase() === module).length;
  }
}
