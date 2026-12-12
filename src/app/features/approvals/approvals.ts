import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ApprovalApi } from './approval-api';
import { Approval } from './approval.model';

@Component({
  selector: 'app-approvals',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './approvals.html',
  styleUrl: './approvals.scss',
})
export class Approvals implements OnInit {
  approvals: Approval[] = [];

  isLoading = false;
  errorMessage = '';
  selectedStatus = 'ALL';

  reviewerName = '';
  processingApprovalId: number | null = null;
  actionError = '';

  constructor(
    private approvalApi: ApprovalApi,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadApprovals();
  }

  loadApprovals(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.approvalApi.getAllApprovals().subscribe({
      next: (response) => {
        this.approvals = response;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Failed to load approvals:', error);
        this.errorMessage = 'Unable to load approvals. Please try again.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  get pendingCount(): number {
    return this.approvals.filter((approval) => approval.status === 'PENDING').length;
  }

  get approvedCount(): number {
    return this.approvals.filter((approval) => approval.status === 'APPROVED').length;
  }

  get rejectedCount(): number {
    return this.approvals.filter((approval) => approval.status === 'REJECTED').length;
  }

  get filteredApprovals(): Approval[] {
    if (this.selectedStatus === 'ALL') {
      return this.approvals;
    }

    return this.approvals.filter((approval) => approval.status === this.selectedStatus);
  }

  filterApprovals(status: string): void {
    this.selectedStatus = status;
  }

  approveApproval(id: number): void {
    this.reviewApproval(id, 'APPROVE');
  }

  rejectApproval(id: number): void {
    this.reviewApproval(id, 'REJECT');
  }

  private reviewApproval(id: number, action: 'APPROVE' | 'REJECT'): void {
    const reviewer = this.reviewerName.trim();

    if (!reviewer) {
      this.actionError = 'Please enter reviewer name.';
      return;
    }

    if (this.processingApprovalId !== null) {
      return;
    }

    this.actionError = '';
    this.processingApprovalId = id;

    const request = { reviewedBy: reviewer };

    const apiCall =
      action === 'APPROVE'
        ? this.approvalApi.approveApproval(id, request)
        : this.approvalApi.rejectApproval(id, request);

    apiCall.subscribe({
      next: () => {
        this.processingApprovalId = null;
        this.loadApprovals();
      },
      error: (error) => {
        console.error(`Failed to ${action.toLowerCase()} approval:`, error);
        this.actionError = `Unable to ${action.toLowerCase()} this approval. Please try again.`;
        this.processingApprovalId = null;
      },
    });
  }
}
