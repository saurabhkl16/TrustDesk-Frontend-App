
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { KnowledgeDocument, KnowledgeRequest } from './knowledge.model';

@Injectable({
  providedIn: 'root'
})
export class KnowledgeApi {

  private readonly apiUrl = `${environment.apiUrl}/api/knowledge`;

  constructor(private http: HttpClient) {}

  // GET ALL KNOWLEDGE DOCUMENTS
  getAllKnowledge(): Observable<KnowledgeDocument[]> {
    return this.http.get<KnowledgeDocument[]>(this.apiUrl);
  }

  // GET KNOWLEDGE BY DOCUMENT ID
  getKnowledgeById(docId: string): Observable<KnowledgeDocument> {
    return this.http.get<KnowledgeDocument>(`${this.apiUrl}/${docId}`);
  }

  // CREATE KNOWLEDGE DOCUMENT
  createKnowledge(request: KnowledgeRequest): Observable<KnowledgeDocument> {
    return this.http.post<KnowledgeDocument>(this.apiUrl, request);
  }

  // UPDATE KNOWLEDGE DOCUMENT
  updateKnowledge(
    docId: string,
    request: KnowledgeRequest
  ): Observable<KnowledgeDocument> {
    return this.http.put<KnowledgeDocument>(`${this.apiUrl}/${docId}`, request);
  }

  // DELETE KNOWLEDGE DOCUMENT
  deleteKnowledge(docId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${docId}`);
  }
}
