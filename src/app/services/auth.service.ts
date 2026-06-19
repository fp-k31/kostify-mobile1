import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'kostify_token';
  private readonly userKey = 'kostify_user';

  private userSubject = new BehaviorSubject<any>(this.readUser());
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http
      .post<any>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(tap((res) => this.saveSession(res)));
  }

  loginWithGoogle(accessToken: string, gender?: string): Observable<any> {
    const payload: any = { access_token: accessToken };
    if (gender) payload.gender = gender;

    return this.http
      .post<any>(`${environment.apiUrl}/auth/google`, payload)
      .pipe(tap((res) => this.saveSession(res)));
  }

  register(data: any): Observable<any> {
    return this.http
      .post<any>(`${environment.apiUrl}/auth/register`, data)
      .pipe(tap((res) => this.saveSession(res)));
  }

  sendResetCode(email: string): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/password/send-code`, { email });
  }

  verifyResetCode(email: string, code: string): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/password/verify-code`, { email, code });
  }

  resetPassword(data: any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/password/reset`, data);
  }

  forgotPassword(data: any): Observable<any> {
    return this.sendResetCode(data.email);
  }

  logout(): Promise<void> {
    return new Promise((resolve) => {
      const token = this.getToken();
      const cleanup = () => {
        this.clearSession();
        resolve();
      };

      if (!token) {
        cleanup();
        return;
      }

      this.http.post(`${environment.apiUrl}/auth/logout`, {}).subscribe({
        next: cleanup,
        error: cleanup
      });
    });
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUser(): any {
    return this.userSubject.value || this.readUser();
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/auth/profile`, data).pipe(
      tap((res) => {
        localStorage.setItem(this.userKey, JSON.stringify(res.user));
        this.userSubject.next(res.user);
      })
    );
  }

  changePassword(data: any): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/auth/password`, data);
  }

  requestAccountDeletion(): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/account-deletion`, {});
  }

  private saveSession(res: any): void {
    if (!res?.token || !res?.user) {
      return;
    }

    localStorage.setItem(this.tokenKey, res.token);
    localStorage.setItem(this.userKey, JSON.stringify(res.user));
    localStorage.removeItem('rukohub_token');
    localStorage.removeItem('rukohub_user');
    this.userSubject.next(res.user);
  }

  private clearSession(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    localStorage.removeItem('rukohub_token');
    localStorage.removeItem('rukohub_user');
    this.userSubject.next(null);
  }

  private readUser(): any {
    try {
      return JSON.parse(localStorage.getItem(this.userKey) || 'null');
    } catch {
      return null;
    }
  }
}
