import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificationBadgeService {
  private readonly countSubject = new BehaviorSubject<number>(0);
  readonly count$ = this.countSubject.asObservable();

  constructor(private http: HttpClient) {}

  refresh(): void {
    this.http.get<any>(`${environment.apiUrl}/notifications/count?_=${Date.now()}`).subscribe({
      next: (res) => this.countSubject.next(Number(res?.count || 0)),
      error: () => this.countSubject.next(0),
    });
  }

  markRead(): void {
    this.http.post<any>(`${environment.apiUrl}/notifications/mark-read`, {}).subscribe({
      next: () => this.countSubject.next(0),
      error: () => this.countSubject.next(0),
    });
  }

  markSeen(): void {
    this.markRead();
  }
}
