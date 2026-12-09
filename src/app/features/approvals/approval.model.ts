
export interface Approval {
  id: number;
  ticketId: string;
  actionType: string;
  reason: string;
  status: string;
  requestedBy: string;
  reviewedBy: string | null;
  createdAt: string;
  reviewedAt: string | null;
}

export interface ApprovalRequest {
  ticketId: string;
  actionType: string;
  reason: string;
  requestedBy: string;
}

export interface ApprovalReviewRequest {
  reviewedBy: string;
}
