
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface RAGQuestionRequest {
  question: string;
  topK: number;
}

export interface RAGAnswerResponse {
  status: string;
  answer: string;
  citations: string[];
  retrievedDocuments: number;
  escalationRequired: boolean;
  escalationReason: string;
}

@Injectable({
  providedIn: 'root',
})
export class AiApi {
  private readonly apiUrl = `${environment.apiUrl}/api/ai`;

  constructor(private http: HttpClient) {}

  generateAnswer(
    request: RAGQuestionRequest
  ): Observable<RAGAnswerResponse> {
    return this.http.post<RAGAnswerResponse>(
      `${this.apiUrl}/answer`,
      request
    );
  }
}
