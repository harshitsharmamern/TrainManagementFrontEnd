import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn:'root' })
export class StaffService {
  private api = '/api/staff';

  constructor(private http: HttpClient) {}

  getComplaints(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/complaints`);
  }

  getComplaint(id: number) {
    return this.http.get<any>(`${this.api}/complaints/${id}`);
  }

  addAction(id: number, text: string) {
    return this.http.post<any>(`${this.api}/complaints/${id}/actions`, { text });
  }

  updateStatus(id: number, status: string) {
    return this.http.put<any>(`${this.api}/complaints/${id}/status?status=${encodeURIComponent(status)}`, {});
  }
}