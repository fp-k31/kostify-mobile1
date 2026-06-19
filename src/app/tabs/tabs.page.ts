import { Component, OnDestroy, OnInit } from '@angular/core';
import { NotificationBadgeService } from '../services/notification-badge.service';

@Component({
  standalone: false,
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss']
})
export class TabsPage implements OnInit, OnDestroy {
  notificationCount = 0;
  private refreshTimer?: any;

  constructor(private notificationBadge: NotificationBadgeService) {}

  ngOnInit(): void {
    this.notificationBadge.count$.subscribe((count) => this.notificationCount = count);
    this.notificationBadge.refresh();
    this.refreshTimer = setInterval(() => this.notificationBadge.refresh(), 30000);
  }

  ngOnDestroy(): void {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
    }
  }
}
