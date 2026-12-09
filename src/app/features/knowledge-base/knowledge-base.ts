import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { KnowledgeApi } from './knowledge-api';
import { KnowledgeDocument } from './knowledge.model';

@Component({
  selector: 'app-knowledge-base',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './knowledge-base.html',
  styleUrl: './knowledge-base.scss',
})
export class KnowledgeBase implements OnInit {
  searchTerm = '';

  knowledgeDocuments: KnowledgeDocument[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private knowledgeApi: KnowledgeApi,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadKnowledge();
  }

  // LOAD ALL KNOWLEDGE DOCUMENTS
  loadKnowledge(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.knowledgeApi.getAllKnowledge().subscribe({
      next: (response) => {
        this.knowledgeDocuments = response;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Failed to load knowledge documents:', error);

        this.errorMessage = 'Unable to load knowledge documents. Please try again.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  // SEARCH KNOWLEDGE DOCUMENTS
  get filteredDocuments(): KnowledgeDocument[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.knowledgeDocuments;
    }

    return this.knowledgeDocuments.filter(
      (document) =>
        document.title.toLowerCase().includes(term) ||
        document.docId.toLowerCase().includes(term) ||
        document.content.toLowerCase().includes(term),
    );
  }
}
