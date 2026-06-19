import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BillingService {
  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(`${environment.apiUrl}/billings`);
  }

  getManualPaymentInfo() {
    return this.http.get(`${environment.apiUrl}/payments/manual-info`);
  }

  pay(id: number, data: FormData) {
    return this.http.post(`${environment.apiUrl}/billings/${id}/pay`, data);
  }
}
