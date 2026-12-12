
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Ticket } from './ticket.model';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class TicketApi {

  private readonly apiUrl = `${environment.apiUrl}/api/tickets`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getAllTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(
      this.apiUrl,
      { headers: this.getAuthHeaders() }
    );
  }

  getTicketById(ticketId: string): Observable<Ticket> {
    return this.http.get<Ticket>(
      `${this.apiUrl}/${ticketId}`,
      { headers: this.getAuthHeaders() }
    );
  }
}
