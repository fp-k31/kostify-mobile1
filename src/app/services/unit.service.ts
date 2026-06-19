import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UnitService {
  constructor(private http: HttpClient) {}

  getProperties(params: any = {}) {
    return this.http.get(`${environment.apiUrl}/properties`, { params });
  }

  getAll(params: any = {}) {
    return this.http.get(`${environment.apiUrl}/units`, { params });
  }

  getMyUnits() {
    return this.getAll({ mine: true });
  }

  getById(id: number) {
    return this.http.get(`${environment.apiUrl}/units/${id}`);
  }
}
