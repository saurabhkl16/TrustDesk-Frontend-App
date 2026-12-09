import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { KnowledgeApi } from './knowledge-api';
import { KnowledgeDocument, KnowledgeRequest } from './knowledge.model';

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

  showCreateForm = false;
  isSaving = false;
  createErrorMessage = '';

  isEditMode = false;
  editingDocumentId: string | null = null;

  newDocument: KnowledgeRequest = this.createEmptyDocument();

  constructor(
    private knowledgeApi: KnowledgeApi,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadKnowledge();
  }

  private createEmptyDocument(): KnowledgeRequest {
    return {
      docId: '',
      title: '',
      content: '',
      sourcePath: '',
      version: '',
      audience: '',
    };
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

  // CREATE KNOWLEDGE DOCUMENT
  createKnowledge(): void {
    if (this.isSaving) return;

    const request: KnowledgeRequest = this.getFormRequest();

    if (!request.docId || !request.title || !request.content) {
      this.createErrorMessage = 'Document ID, title, and content are required.';
      return;
    }

    this.isSaving = true;
    this.createErrorMessage = '';

    this.knowledgeApi.createKnowledge(request).subscribe({
      next: (createdDocument) => {
        this.knowledgeDocuments = [
          createdDocument,
          ...this.knowledgeDocuments.filter((document) => document.docId !== createdDocument.docId),
        ];

        this.resetForm();
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Failed to create knowledge document:', error);
        this.createErrorMessage =
          error?.error?.message ||
          'Unable to save the document. Please check the details and try again.';

        this.isSaving = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  // EDIT DOCUMENT
  editDocument(knowledgeDocument: KnowledgeDocument): void {
    this.isEditMode = true;
    this.editingDocumentId = knowledgeDocument.docId;
    this.showCreateForm = true;
    this.createErrorMessage = '';

    this.newDocument = {
      docId: knowledgeDocument.docId,
      title: knowledgeDocument.title,
      content: knowledgeDocument.content,
      sourcePath: knowledgeDocument.sourcePath || '',
      version: knowledgeDocument.version || '',
      audience: knowledgeDocument.audience || '',
    };

    this.changeDetector.detectChanges();

    const formElement = window.document.querySelector('.create-document-card');

    formElement?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  // UPDATE DOCUMENT
  updateKnowledge(): void {
    if (this.isSaving || !this.editingDocumentId) return;

    const request = this.getFormRequest();

    if (!request.docId || !request.title || !request.content) {
      this.createErrorMessage = 'Document ID, title, and content are required.';
      return;
    }

    this.isSaving = true;
    this.createErrorMessage = '';

    this.knowledgeApi.updateKnowledge(this.editingDocumentId, request).subscribe({
      next: (updatedDocument) => {
        this.knowledgeDocuments = this.knowledgeDocuments.map((document) =>
          document.docId === this.editingDocumentId ? updatedDocument : document,
        );

        this.resetForm();
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Failed to update knowledge document:', error);
        this.createErrorMessage =
          error?.error?.message || 'Unable to update the document. Please try again.';

        this.isSaving = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  // FORM SUBMISSION
  submitKnowledge(): void {
    if (this.isEditMode) {
      this.updateKnowledge();
    } else {
      this.createKnowledge();
    }
  }

  private getFormRequest(): KnowledgeRequest {
    return {
      docId: this.newDocument.docId.trim(),
      title: this.newDocument.title.trim(),
      content: this.newDocument.content.trim(),
      sourcePath: this.newDocument.sourcePath.trim(),
      version: this.newDocument.version.trim(),
      audience: this.newDocument.audience.trim(),
    };
  }

  // RESET FORM
  private resetForm(): void {
    this.newDocument = this.createEmptyDocument();
    this.showCreateForm = false;
    this.isEditMode = false;
    this.editingDocumentId = null;
    this.createErrorMessage = '';
    this.isSaving = false;
  }

  cancelCreate(): void {
    if (this.isSaving) return;
    this.resetForm();
  }

  // SEARCH KNOWLEDGE DOCUMENTS
  get filteredDocuments(): KnowledgeDocument[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) return this.knowledgeDocuments;

    return this.knowledgeDocuments.filter(
      (document) =>
        document.title.toLowerCase().includes(term) ||
        document.docId.toLowerCase().includes(term) ||
        document.content.toLowerCase().includes(term),
    );
  }

  // DELETE KNOWLEDGE DOCUMENT
  deleteDocument(document: KnowledgeDocument): void {
    const confirmed = window.confirm(`Are you sure you want to delete "${document.title}"?`);

    if (!confirmed) return;

    this.knowledgeApi.deleteKnowledge(document.docId).subscribe({
      next: () => {
        this.knowledgeDocuments = this.knowledgeDocuments.filter(
          (item) => item.docId !== document.docId,
        );

        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Failed to delete knowledge document:', error);

        this.errorMessage =
          error?.error?.message || 'Unable to delete the document. Please try again.';

        this.changeDetector.markForCheck();
      },
    });
  }
}
