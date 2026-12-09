
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  Approval,
  ApprovalRequest,
  ApprovalReviewRequest
} from './approval.model';

@Injectable({
  providedIn: 'root'
})
export class ApprovalApi {

  private readonly apiUrl = `${environment.apiUrl}/api/approvals`;

  constructor(private http: HttpClient) {}

  getAllApprovals(): Observable<Approval[]> {
    return this.http.get<Approval[]>(this.apiUrl);
  }

  getApprovalById(id: number): Observable<Approval> {
    return this.http.get<Approval>(`${this.apiUrl}/${id}`);
  }

  getApprovalsByStatus(status: string): Observable<Approval[]> {
    return this.http.get<Approval[]>(`${this.apiUrl}/status/${status}`);
  }

  createApproval(request: ApprovalRequest): Observable<Approval> {
    return this.http.post<Approval>(this.apiUrl, request);
  }

  approveApproval(
    id: number,
    request: ApprovalReviewRequest
  ): Observable<Approval> {
    return this.http.put<Approval>(`${this.apiUrl}/${id}/approve`, request);
  }

  rejectApproval(
    id: number,
    request: ApprovalReviewRequest
  ): Observable<Approval> {
    return this.http.put<Approval>(`${this.apiUrl}/${id}/reject`, request);
  }
}
