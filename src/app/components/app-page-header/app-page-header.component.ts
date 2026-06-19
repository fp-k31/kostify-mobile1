import { Component, Input, OnInit } from '@angular/core';
import { NotificationBadgeService } from '../../services/notification-badge.service';

@Component({
  standalone: false,
  selector: 'app-page-header',
  templateUrl: './app-page-header.component.html',
  styleUrls: ['./app-page-header.component.scss']
})
export class AppPageHeaderComponent implements OnInit {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() avatarText = 'KF';
  @Input() profileLink = '/tabs/profile';

  notificationCount = 0;

  constructor(private notificationBadge: NotificationBadgeService) {}

  ngOnInit(): void {
    this.notificationBadge.count$.subscribe((count) => this.notificationCount = count);
    this.notificationBadge.refresh();
  }
}
