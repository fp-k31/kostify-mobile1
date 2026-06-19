import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private router: Router) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const token = localStorage.getItem('kostify_token');

    const headers: Record<string, string> = {
      Accept: 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const authReq = req.clone({ setHeaders: headers });

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        const errorCode = error.error?.code;

        const shouldForceLogout =
          error.status === 401 ||
          errorCode === 'ACCOUNT_INACTIVE' ||
          errorCode === 'MOBILE_TENANT_ONLY';

        if (shouldForceLogout) {
          this.clearSession();

          if (!this.router.url.includes('/login')) {
            this.router.navigateByUrl('/login', { replaceUrl: true });
          }
        }

        return throwError(() => error);
      })
    );
  }

  private clearSession(): void {
    localStorage.removeItem('kostify_token');
    localStorage.removeItem('kostify_user');

    // Sisa data lama dari project sebelumnya, boleh tetap dibersihkan.
    localStorage.removeItem('rukohub_token');
    localStorage.removeItem('rukohub_user');
  }
}