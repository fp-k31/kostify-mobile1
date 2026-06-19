import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
@Injectable({ providedIn: 'root' })
export class ComplaintService {
  constructor(private http: HttpClient) {}
  getAll() { return this.http.get(`${environment.apiUrl}/complaints`); }
  create(data: any) { return this.http.post(`${environment.apiUrl}/complaints`, data); }
}
