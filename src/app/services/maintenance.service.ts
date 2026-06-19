import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MaintenanceService {
  constructor(private http: HttpClient) {}
  getAll() { return this.http.get(`${environment.apiUrl}/maintenances`); }
  create(data: FormData) { return this.http.post(`${environment.apiUrl}/maintenances`, data); }
}
