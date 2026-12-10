import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdminUser, Venue } from '../models/api.models';

/** Админка: пользователи и удаление. Вызывать только под администратором. */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/admin`;

  getVenues(): Observable<Venue[]> {
    return this.http.get<Venue[]>(`${environment.apiUrl}/venues`);
  }

  searchUsers(query: string): Observable<AdminUser[]> {
    return this.http.get<AdminUser[]>(`${this.api}/users`, { params: new HttpParams().set('query', query) });
  }

  deleteVenue(venueId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/venues/${venueId}`);
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/users/${userId}`);
  }
}
