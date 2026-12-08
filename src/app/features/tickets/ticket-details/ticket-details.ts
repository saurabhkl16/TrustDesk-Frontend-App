import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.scss',
})
export class TicketDetails {

  ticketId = '';

  ticket = {
    subject: 'Damaged product received',
    customer: 'John Smith',
    email: 'john.smith@example.com',
    priority: 'High',
    status: 'Open',
    category: 'Refund',
    createdAt: new Date(),
    description: 'I received my BlueBuds Air product in damaged condition. I would like a replacement or refund.',
    orderId: 'ORD-1001'
  };

  constructor(private route: ActivatedRoute) {
    this.ticketId = this.route.snapshot.paramMap.get('id') || 'TKT-1001';
  }
}